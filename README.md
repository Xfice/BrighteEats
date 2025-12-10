# Brighte Eats Leads (GraphQL + TypeScript + SQLite)

Simple GraphQL API to capture and view expressions of interest (leads) for the Brighte Eats product.

Tech: Node.js, TypeScript, Apollo Server, TypeORM, SQLite, Jest.

## Requirements Implemented
- Relational DB: SQLite via TypeORM
- GraphQL API (TypeScript, Node.js)
- Mutation `register` to create a new lead
- Queries `leads` and `lead` to list and fetch leads
- Unit tests (Jest)

## Getting Started

1) Install dependencies:
```
npm install
```

2) Run in dev mode (auto-restart):
```
npm run dev
```
The API will start on `http://localhost:4000/`.

3) Build and start:
```
npm run build
npm start
```

4) Run tests:
```
npm test
```

The SQLite file will be created at `data/database.sqlite` when running normally. Tests use an in-memory database.

## Frontend (Optional)

A simple React app is available under `client/` to register and view leads.

1) In a separate terminal, start the API (from repo root):
```
npm run dev
```

2) In another terminal, start the client:
```
cd client
npm install
npm run dev:client
```
The client runs at `http://localhost:5173/` and expects the API at `http://localhost:4000/`.
You can change the API URL by setting `VITE_API_URL` environment variable when running Vite.

Build client:
```
npm run build:client
```
Preview built client:
```
npm run preview:client
```

## GraphQL Schema

- Enum `ServiceInterest`: `DELIVERY`, `PICK_UP`, `PAYMENT`
- Type `Lead`: `id`, `name`, `email`, `mobile`, `postcode`, `services`, `createdAt`
- Query:
  - `leads: [Lead!]!`
  - `lead(id: ID!): Lead`
- Mutation:
  - `register(input: RegisterInput!): Lead!`

### Example Operations

Register a lead:
```graphql
mutation Register {
  register(input: {
    name: "Alice"
    email: "alice@example.com"
    mobile: "0400123456"
    postcode: "2000"
    services: [DELIVERY, PAYMENT]
  }) {
    id
    name
    services
    createdAt
  }
}
```

List leads:
```graphql
query {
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
```

Get a lead by id:
```graphql
query {
  lead(id: 1) {
    id
    name
    services
  }
}
```

## Notes and Trade-offs
- TypeORM `synchronize: true` for simplicity; use migrations for production.
- Services stored as a simple array (comma-separated) which is fine for demo scale.
- Minimal validation (non-empty fields, enum validation for `services`).
- Easy to swap SQLite for Postgres by changing the TypeORM DataSource config.

## Repo / Commits
Initialize a new repo and push:
```
git init
git add .
git commit -m "feat: initial GraphQL API for Brighte Eats leads"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```


