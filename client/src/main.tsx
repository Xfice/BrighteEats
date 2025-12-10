import React from "react";
import ReactDOM from "react-dom/client";
import { ApolloClient, InMemoryCache, ApolloProvider } from "@apollo/client";
import App from "./App";
import "./styles.css";

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:4000/";

const client = new ApolloClient({
	uri: apiUrl,
	cache: new InMemoryCache()
});

ReactDOM.createRoot(document.getElementById("root")!).render(
	<React.StrictMode>
		<ApolloProvider client={client}>
			<App />
		</ApolloProvider>
	</React.StrictMode>
);


