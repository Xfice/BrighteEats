import "reflect-metadata";
import { ApolloServer } from "apollo-server";
import { DataSource } from "typeorm";
import { typeDefs } from "./graphql/schema";
import { resolvers } from "./graphql/resolvers";

export function createApolloServer(): ApolloServer {
	// In this simple setup, resolvers read the AppDataSource singleton directly
	return new ApolloServer({
		typeDefs,
		resolvers
	});
}

export async function startApolloServer(ds: DataSource, port = 4000): Promise<{ url: string }> {
	if (!ds.isInitialized) {
		await ds.initialize();
	}
	const server = createApolloServer();
	const { url } = await server.listen({ port });
	return { url };
}


