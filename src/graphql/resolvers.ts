import { AppDataSource } from "../data-source";
import { Lead, ServiceInterest } from "../entity/Lead";

const VALID_SERVICES: ServiceInterest[] = ["DELIVERY", "PICK_UP", "PAYMENT"];

function validateServices(services: string[]): asserts services is ServiceInterest[] {
	if (!Array.isArray(services) || services.length === 0) {
		throw new Error("services must be a non-empty array");
	}
	for (const s of services) {
		if (!VALID_SERVICES.includes(s as ServiceInterest)) {
			throw new Error(`Invalid service: ${s}`);
		}
	}
}

export const resolvers = {
	Query: {
		leads: async () => {
			const repo = AppDataSource.getRepository(Lead);
			return repo.find({ order: { id: "ASC" } });
		},
		lead: async (_: unknown, args: { id: string }) => {
			const repo = AppDataSource.getRepository(Lead);
			const idNum = Number(args.id);
			if (Number.isNaN(idNum)) return null;
			return repo.findOne({ where: { id: idNum } });
		}
	},
	Mutation: {
		register: async (_: unknown, args: { input: Omit<Lead, "id" | "createdAt"> }) => {
			const repo = AppDataSource.getRepository(Lead);
			const { name, email, mobile, postcode, services } = args.input as unknown as {
				name: string;
				email: string;
				mobile: string;
				postcode: string;
				services: string[];
			};

			if (!name?.trim()) throw new Error("name is required");
			if (!email?.trim()) throw new Error("email is required");
			if (!mobile?.trim()) throw new Error("mobile is required");
			if (!postcode?.trim()) throw new Error("postcode is required");
			validateServices(services);

			const lead = repo.create({
				name: name.trim(),
				email: email.trim(),
				mobile: mobile.trim(),
				postcode: postcode.trim(),
				services: services as ServiceInterest[]
			});
			return repo.save(lead);
		}
	}
};


