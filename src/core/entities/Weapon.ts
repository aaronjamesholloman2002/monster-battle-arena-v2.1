import type { Rarity } from "../enums/Rarity";
import type { Type } from "../enums/Type";
import type { WeaponType } from "../enums/WeaponType";
import type { Item } from "./Item";

export type Weapon = {
	id: string;
	name: string;
	description: string;
	category: "Healing";
	type: Type;
	rarity: Rarity;
	attack: number;
	durability: number;
	speed: number;
};
