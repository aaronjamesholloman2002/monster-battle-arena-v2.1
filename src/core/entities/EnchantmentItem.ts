import type { Rarity } from "../enums/Rarity";

export type EnchantmentItem = {
	id: string;
	name: string;
	description: string;
	category: "Enchantment Item";
	rarity: Rarity;
};
