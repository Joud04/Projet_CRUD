import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",     
    password: "pass123",  
    database: "kbo_database",
    synchronize: true,       
    logging: false,
    entities: [
        "src/entity/**/*.ts"  
    ],
    subscribers: [],
    migrations: [],
});