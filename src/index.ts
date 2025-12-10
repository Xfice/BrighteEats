import "reflect-metadata";
import { AppDataSource } from "./data-source";
import { startApolloServer } from "./server";

const PORT = Number(process.env.PORT || 4000);

async function main() {
	try {
		const { url } = await startApolloServer(AppDataSource, PORT);
		// eslint-disable-next-line no-console
		console.log(`🚀 Server ready at ${url}`);
	} catch (err) {
		// eslint-disable-next-line no-console
		console.error("Failed to start server:", err);
		process.exit(1);
	}
}

void main();


