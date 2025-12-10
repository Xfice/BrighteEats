import { FormEvent, useMemo, useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { LEAD, LEADS, REGISTER } from "./graphql";

type ServiceInterest = "DELIVERY" | "PICK_UP" | "PAYMENT";

export default function App() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [mobile, setMobile] = useState("");
	const [postcode, setPostcode] = useState("");
	const [services, setServices] = useState<ServiceInterest[]>([]);
	const [selectedLeadId, setSelectedLeadId] = useState<string>("");

	const { data, loading, refetch } = useQuery(LEADS);
	const [register, { loading: registering, error: registerError }] = useMutation(REGISTER, {
		onCompleted: () => {
			void refetch();
			setName("");
			setEmail("");
			setMobile("");
			setPostcode("");
			setServices([]);
		}
	});
	const { data: leadData, refetch: refetchLead } = useQuery(LEAD, {
		variables: { id: selectedLeadId },
		skip: !selectedLeadId
	});

	const allServices: ServiceInterest[] = useMemo(() => ["DELIVERY", "PICK_UP", "PAYMENT"], []);

	function toggleService(s: ServiceInterest) {
		setServices((prev) =>
			prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
		);
	}

	async function onSubmit(e: FormEvent) {
		e.preventDefault();
		if (!name || !email || !mobile || !postcode || services.length === 0) {
			alert("Please fill all fields and choose at least one service.");
			return;
		}
		await register({
			variables: {
				input: {
					name,
					email,
					mobile,
					postcode,
					services
				}
			}
		});
	}

	return (
		<div className="container">
			<h1>Brighte Eats Leads</h1>

			<div className="grid">
				<section className="card">
					<h2>Register Interest</h2>
					<form onSubmit={onSubmit} className="form">
						<label>
							Name
							<input value={name} onChange={(e) => setName(e.target.value)} />
						</label>
						<label>
							Email
							<input value={email} onChange={(e) => setEmail(e.target.value)} />
						</label>
						<label>
							Mobile
							<input value={mobile} onChange={(e) => setMobile(e.target.value)} />
						</label>
						<label>
							Postcode
							<input value={postcode} onChange={(e) => setPostcode(e.target.value)} />
						</label>

						<fieldset className="services">
							<legend>Services</legend>
							{allServices.map((s) => (
								<label key={s} className="checkbox">
									<input
										type="checkbox"
										checked={services.includes(s)}
										onChange={() => toggleService(s)}
									/>
									{s}
								</label>
							))}
						</fieldset>

						<button type="submit" disabled={registering}>
							{registering ? "Submitting..." : "Submit"}
						</button>
						{registerError && <p className="error">{registerError.message}</p>}
					</form>
				</section>

				<section className="card">
					<h2>Leads</h2>
					{loading ? (
						<p>Loading...</p>
					) : (
						<table>
							<thead>
								<tr>
									<th>ID</th>
									<th>Name</th>
									<th>Email</th>
									<th>Mobile</th>
									<th>Postcode</th>
									<th>Services</th>
									<th>Actions</th>
								</tr>
							</thead>
							<tbody>
								{data?.leads?.map((l: any) => (
									<tr key={l.id}>
										<td>{l.id}</td>
										<td>{l.name}</td>
										<td>{l.email}</td>
										<td>{l.mobile}</td>
										<td>{l.postcode}</td>
										<td>{(l.services || []).join(", ")}</td>
										<td>
											<button
												type="button"
												onClick={async () => {
													setSelectedLeadId(String(l.id));
													await refetchLead({ id: String(l.id) });
												}}
											>
												View
											</button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					)}

					{leadData?.lead && (
						<div className="details">
							<h3>Lead Details</h3>
							<pre>{JSON.stringify(leadData.lead, null, 2)}</pre>
						</div>
					)}
				</section>
			</div>

			<footer>
				<p>
					API: <code>{import.meta.env.VITE_API_URL || "http://localhost:4000/"}</code>
				</p>
			</footer>
		</div>
	);
}


