import { Rarity } from "../enums/Rarity";
import type { BuffType, ModifierType } from "./PassiveSkill";
import type { Weapon } from "./Weapon";
import type { Armor } from "./Armor";
import type { EnchantmentItem } from "./EnchantmentItem";
import type { HealItem } from "./HealItem";
import { v4 as uuidv4 } from "uuid";

export enum ItemType {
	HEALING_ITEM = "Healing Item",
	STATS_ITEM = "Stats Item",
	ENCHANTMENT_ITEM = "Enhancement Item",
	WEAPON = "Weapon",
	ARMOR = "Armor",
}

export interface Item {
	id: string;
	name: string;
	itemIcon?: string;
	description: string;
	itemType: ItemType;
	rarity?: Rarity;
	quantity: number;
	stackable: boolean;
	maxStack?: number;
}

export interface HealingItem extends Item {
	itemType: ItemType;
	healAmount: number;
}

export interface StatsItem extends Item {
	buffAmount: number;
	modifyerType: ModifierType;
	buffType: BuffType;
}

// export interface EnchantmentItem extends Item {
// 	buffAmount: number;
// 	modifyerType: ModifierType;
// 	buffType: BuffType;
// 	usageDurations?: number;
// }

// export type GameItem = Weapon | Armor | HealingItem | StatsItem | EnchantmentItem;

export type InventoryItem = Weapon | Armor | HealItem | EnchantmentItem;

export function createHealItem(
	name: string,
	healAmount: number,
	quantity = 1
): HealItem {
	return {
		category: "Healing",
		id: uuidv4(),
		name,
		description: "",
		rarity: Rarity.COMMON,
		healAmount,
		quantity,
	};
}

export class GameItem {}
