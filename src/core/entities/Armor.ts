import type { ArmorClass } from "../enums/ArmorClass";
import type { Rarity } from "../enums/Rarity";
import type { Type } from "../enums/Type";
import { ItemType, type Item } from "./Item";

export type Armor = {
	id: string;
	name: string;
	description: string;
	category: "Armor";
	ArmorClass: ArmorClass;
	type: Type;
	rarity: Rarity;
	durability: number;
};
