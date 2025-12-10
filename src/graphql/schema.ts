import { gql } from "apollo-server";

export const typeDefs = gql`
	enum ServiceInterest {
		DELIVERY
		PICK_UP
		PAYMENT
	}

	type Lead {
		id: ID!
		name: String!
		email: String!
		mobile: String!
		postcode: String!
		services: [ServiceInterest!]!
		createdAt: String!
	}

	input RegisterInput {
		name: String!
		email: String!
		mobile: String!
		postcode: String!
		services: [ServiceInterest!]!
	}

	type Query {
		leads: [Lead!]!
		lead(id: ID!): Lead
	}

	type Mutation {
		register(input: RegisterInput!): Lead!
	}
`;


