import { AppDataSource } from "./data-source";
import { Enterprise } from "./entity/Entreprise";
import { Establishment } from "./entity/Establishment";
import { Activity } from "./entity/Activity";
import { Denomination } from "./entity/Denomination";

AppDataSource.initialize().then(async () => {
    console.log("API Démarrée");

    const myEntNumber = "0999.888.777";

    console.log("\n--- CRÉATION (CREATE) ---");
    await createCompleteEnterprise(
        myEntNumber, 
        "Invenxa", 
        "6201", 
        "2.123.456.789" 
    );

    console.log("\n--- LECTURE (READ) ---");
    await readEnterprise(myEntNumber);

    console.log("\n--- MISE À JOUR (UPDATE) ---");
    await updateEnterpriseName(myEntNumber, "Technol");

    /* console.log("\n--- SUPPRESSION (DELETE) ---");
    await deleteEnterprise(myEntNumber); */

}).catch(error => console.log(error));


async function createCompleteEnterprise(entNum: string, name: string, naceCode: string, branchNum: string) {
    if (!naceCode || naceCode.length < 4) {
        console.error("Erreur : Code activité invalide !");
        return;
    }

    const enterprise = new Enterprise();
    enterprise.enterpriseNumber = entNum;
    enterprise.status = "Active";
    enterprise.startDate = "01-01-2024";

    const denomination = new Denomination();
    denomination.name = name;
    denomination.language = "FR";
    enterprise.denominations = [denomination]; 

    const activity = new Activity();
    activity.naceCode = naceCode;
    activity.classification = "NACEbel 2008";
    enterprise.activities = [activity];

    const branch = new Establishment();
    branch.establishmentNumber = branchNum;
    branch.startDate = "01-01-2024";
    enterprise.establishments = [branch];

    await AppDataSource.manager.save(enterprise);
    console.log(`✅ Entreprise créée : ${name} (${entNum})`);
}

async function readEnterprise(entNum: string) {
    const entRepo = AppDataSource.getRepository(Enterprise);
    
    const ent = await entRepo.findOne({
        where: { enterpriseNumber: entNum },
        relations: {
            denominations: true,
            establishments: true,
            activities: true
        }
    });

    if (ent) {
        console.log(`DÉTAILS DE L'ENTREPRISE ${ent.enterpriseNumber}:`);
        const nom = ent.denominations.length > 0 ? ent.denominations[0].name : "Sans nom";
        console.log(`Nom : ${nom}`);
        
        ent.activities.forEach(a => console.log(`   🛠  Activité : ${a.naceCode}`));
        
        console.log(`Succursales (${ent.establishments.length}) :`);
        ent.establishments.forEach(e => console.log(`      -> ${e.establishmentNumber}`));
    } else {
        console.log("Entreprise introuvable.");
    }
}


async function updateEnterpriseName(entNum: string, newName: string) {
    const ent = await AppDataSource.getRepository(Enterprise).findOne({
        where: { enterpriseNumber: entNum },
        relations: { denominations: true }
    });

    if (ent && ent.denominations.length > 0) {
        ent.denominations[0].name = newName;
        await AppDataSource.manager.save(ent.denominations[0]);
        console.log(`Nom modifié avec succès vers : "${newName}"`);
    } else {
        console.log("Impossible de mettre à jour (Entreprise ou nom introuvable).");
    }
}

async function deleteEnterprise(entNum: string) {
    const entRepo = AppDataSource.getRepository(Enterprise);
    
    const ent = await entRepo.findOneBy({ enterpriseNumber: entNum });
    
    if (ent) {
        await entRepo.remove(ent);
        console.log(`Entreprise ${entNum} supprimée.`);
        
        const count = await AppDataSource.getRepository(Establishment).count({ 
            where: { enterprise: { enterpriseNumber: entNum } } 
        });
        if (count === 0) {
            console.log("Vérification Cascade : Succursales bien effacées !");
        } else {
            console.error("Erreur : Les succursales sont toujours là !");
        }
    }
}