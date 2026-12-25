import type { Rarity } from "../enums/Rarity";

export type HealItem = {
	id: string;
	name: string;
	description: string;
	category: string;
	rarity: Rarity;
	quantity: number;
	healAmount: number;
};
