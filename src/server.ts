import express from "express";
import cors from "cors";
import path from "path";
import { AppDataSource } from "./data-source";
import { Enterprise } from "./entity/Entreprise";

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "../public")));

app.get("/api/enterprise/:id", async (req, res) => {
    console.log(`Reçu demande de recherche pour : ${req.params.id}`); 
    try {
        const repo = AppDataSource.getRepository(Enterprise);
        console.log("Interrogation de la base de données..."); 

        const ent = await repo.findOne({
            where: { enterpriseNumber: req.params.id },
            relations: { denominations: true, establishments: true, activities: true }
        });
        
        console.log(ent ? "Trouvé !" : "Pas trouvé."); 
        
        if (ent) res.json(ent);
        else res.status(404).json({ message: "Entreprise introuvable" });
    } catch (err) {
        console.error("Erreur :", err);
        res.status(500).json({ error: "Erreur serveur" });
    }
});

AppDataSource.initialize().then(() => {
    app.listen(3000, () => {
        console.log("Serveur Web lancé sur http://localhost:3000");
    });
}).catch(error => console.log(error));