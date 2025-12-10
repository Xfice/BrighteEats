import "reflect-metadata";
import { DataSource } from "typeorm";
import { Lead } from "./entity/Lead";
import * as path from "path";
import * as fs from "fs";

const isTest = process.env.NODE_ENV === "test";

const databasePath = isTest
	? ":memory:"
	: path.join(process.cwd(), "data", "database.sqlite");

if (!isTest) {
	const dir = path.dirname(databasePath);
	if (!fs.existsSync(dir)) {
		fs.mkdirSync(dir, { recursive: true });
	}
}

export const AppDataSource = new DataSource({
	type: "sqlite",
	database: databasePath,
	entities: [Lead],
	synchronize: true, // OK for this small demo; do not use in production
	logging: false
});


