/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */

describe("GraphQL API", () => {
	let server: import("apollo-server").ApolloServer;
	let AppDataSource: typeof import("../src/data-source").AppDataSource;

	beforeAll(async () => {
		process.env.NODE_ENV = "test";
		jest.resetModules();
		const modDS = await import("../src/data-source");
		AppDataSource = modDS.AppDataSource;
		const { createApolloServer } = await import("../src/server");
		await AppDataSource.initialize();
		server = createApolloServer();
	});

	afterAll(async () => {
		if (server) {
			await server.stop();
		}
		if (AppDataSource && AppDataSource.isInitialized) {
			await AppDataSource.destroy();
		}
	});

	test("register mutation creates a lead", async () => {
		const res = await server.executeOperation({
			query: `
        mutation Register($input: RegisterInput!) {
          register(input: $input) { id name email mobile postcode services createdAt }
        }
      `,
			variables: {
				input: {
					name: "Alice",
					email: "alice@example.com",
					mobile: "0400123456",
					postcode: "2000",
					services: ["DELIVERY", "PAYMENT"]
				}
			}
		});

		expect(res.errors).toBeUndefined();
		expect(res.data?.register.id).toBeDefined();
		expect(res.data?.register.name).toBe("Alice");
		expect(res.data?.register.services).toEqual(["DELIVERY", "PAYMENT"]);
	});

	test("leads query returns the created lead", async () => {
		const res = await server.executeOperation({
			query: `
        query {
          leads { id name email mobile postcode services createdAt }
        }
      `
		});
		expect(res.errors).toBeUndefined();
		expect(Array.isArray(res.data?.leads)).toBe(true);
		expect(res.data?.leads.length).toBeGreaterThanOrEqual(1);
	});

	test("lead query returns a single lead by id", async () => {
		// First create another lead
		const register = await server.executeOperation({
			query: `
        mutation Register($input: RegisterInput!) {
          register(input: $input) { id }
        }
      `,
			variables: {
				input: {
					name: "Bob",
					email: "bob@example.com",
					mobile: "0400765432",
					postcode: "3000",
					services: ["PICK_UP"]
				}
			}
		});
		const id = register.data?.register.id;
		const res = await server.executeOperation({
			query: `
        query Lead($id: ID!) {
          lead(id: $id) { id name email mobile postcode services createdAt }
        }
      `,
			variables: { id }
		});
		expect(res.errors).toBeUndefined();
		expect(res.data?.lead.id).toBe(id);
		expect(res.data?.lead.name).toBe("Bob");
		expect(res.data?.lead.services).toEqual(["PICK_UP"]);
	});

	test("register mutation validates invalid services", async () => {
		const res = await server.executeOperation({
			query: `
        mutation Register($input: RegisterInput!) {
          register(input: $input) { id }
        }
      `,
			variables: {
				input: {
					name: "Eve",
					email: "eve@example.com",
					mobile: "0400000000",
					postcode: "4000",
					services: ["DELIVERY", "INVALID"]
				}
			}
		});
		// GraphQL enum validation occurs before our resolver; expect enum error
		expect(res.errors?.[0].message).toMatch(/does not exist/i);
	});
});


