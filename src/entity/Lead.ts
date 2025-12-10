import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

export type ServiceInterest = "DELIVERY" | "PICK_UP" | "PAYMENT";

@Entity()
export class Lead {
	@PrimaryGeneratedColumn()
	id!: number;

	@Column()
	name!: string;

	@Column()
	email!: string;

	@Column()
	mobile!: string;

	@Column()
	postcode!: string;

	// Stored as comma-separated values in SQLite using simple-array
	@Column("simple-array")
	services!: ServiceInterest[];

	@CreateDateColumn({ type: "datetime" })
	createdAt!: Date;
}


