import fs from 'fs';
import csv from 'csv-parser';
import { AppDataSource } from './data-source';
import { Enterprise } from './entity/Entreprise';
import { Denomination } from './entity/Denomination';
import { Establishment } from './entity/Establishment';
import { Activity } from './entity/Activity';

const BATCH_SIZE = 2000; // On insère 2000 lignes à la fois pour économiser le CPU/RAM

async function processFile(filePath: string, onData: (row: any, batch: any[]) => void, entityClass: any) {
    if (!fs.existsSync(filePath)) {
        console.error(`Fichier introuvable : ${filePath}`);
        return;
    }
    console.log(`\n Démarrage de l'import : ${filePath}`);
    
    const repo = AppDataSource.getRepository(entityClass);
    let batch: any[] = [];
    let count = 0;

    const stream = fs.createReadStream(filePath).pipe(csv());

    for await (const row of stream) {
        onData(row, batch);

        if (batch.length >= BATCH_SIZE) {
            await repo.save(batch).catch(e => console.log(`Erreur batch (doublon possible): ${e.message}`));
            count += batch.length;
            process.stdout.write(`\rLignes traitées : ${count}`); 
            batch = []; 
        }
    }

    if (batch.length > 0) {
        await repo.save(batch).catch(e => console.log(`Erreur fin: ${e.message}`));
    }
    console.log(`\nTerminé pour ${filePath} !`);
}

async function startImport() {
    try {
        await AppDataSource.initialize();
        console.log("Base de données connectée.");
    } catch (error) {
        console.error("Erreur connexion DB:", error);
        return;
    }

    await processFile('data/enterprise.csv', (row, batch) => {
        const ent = new Enterprise();
        ent.enterpriseNumber = row['EnterpriseNumber'];
        ent.status = row['Status'];
        ent.juridicalForm = row['JuridicalForm'];
        ent.startDate = row['StartDate'];
        batch.push(ent);
    }, Enterprise);

    await processFile('data/denomination.csv', (row, batch) => {
        if (row['EntityNumber']) {
            const d = new Denomination();
            d.name = row['Denomination'];
            d.language = row['Language'];
            d.enterprise = { enterpriseNumber: row['EntityNumber'] } as Enterprise;
            batch.push(d);
        }
    }, Denomination);

    await processFile('data/establishment.csv', (row, batch) => {
        const est = new Establishment();
        est.establishmentNumber = row['EstablishmentNumber'];
        est.startDate = row['StartDate'];
        est.enterprise = { enterpriseNumber: row['EnterpriseNumber'] } as Enterprise;
        batch.push(est);
    }, Establishment);

    await processFile('data/activity.csv', (row, batch) => {
        const act = new Activity();
        act.naceCode = row['NaceCode'];
        act.classification = row['Classification'];
        act.enterprise = { enterpriseNumber: row['EntityNumber'] } as Enterprise;
        batch.push(act);
    }, Activity);

    console.log("\nIMPORTATION TOTALE TERMINÉE !");
}

startImport();