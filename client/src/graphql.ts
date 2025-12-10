import { gql } from "@apollo/client";

export const REGISTER = gql`
	mutation Register($input: RegisterInput!) {
		register(input: $input) {
			id
			name
			email
			mobile
			postcode
			services
			createdAt
		}
	}
`;

export const LEADS = gql`
	query Leads {
		leads {
			id
			name
			email
			mobile
			postcode
			services
			createdAt
		}
	}
`;

export const LEAD = gql`
	query Lead($id: ID!) {
		lead(id: $id) {
			id
			name
			email
			mobile
			postcode
			services
			createdAt
		}
	}
`;


