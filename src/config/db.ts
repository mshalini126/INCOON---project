import "reflect-metadata";
import { DataSource } from "typeorm";

console.log("DB file loaded");

export const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "Admin!1",
    database: "inconn_db",
    entities: ["src/entity/*.ts"],
    synchronize: true
});