import { ItemType, type HealingItem } from "../entities/Item";
import { Rarity } from "../enums/Rarity";
import type { HealItem } from "../entities/HealItem";
import healing_potion from "../../assets/icons/healing_potion.png";
import super_healing_potion from "../../assets/icons/super_healing_potion.png";
import ultra_healing_potion from "../../assets/icons/ultra_healing_potion.png";

// Templates omit runtime-generated fields like 'id' and 'quantity'
// type HealItemTemplate = Omit<HealItem, "id" | "quantity">;

// export const healingItemsDatabase = {
// 	healingPotion: {
// 		category: "Healing",
// 		name: "Healing Potion",
// 		description: "",
// 		rarity: Rarity.COMMON,
// 		healAmount: 25,
// 	},
// 	superHealingPotion: {
// 		category: "Healing",
// 		name: "Super Healing Potion",
// 		description: "",
// 		rarity: Rarity.UNCOMMON,
// 		healAmount: 50,
// 	},
// 	ultraHealingPotion: {
// 		category: "Healing",
// 		name: "Ultra Healing Potion",
// 		description: "",
// 		rarity: Rarity.RARE,
// 		healAmount: 80,
// 	},
// } satisfies Record<string, HealItemTemplate>;

// Automatically creates the union: "healingPotion" | "superHealingPotion" | "ultraHealingPotion"

export const itemsDatabase: Record<string, HealingItem> = {
	healingPotion: {
		id: "healingPotion",
		name: "Healing Potion",
		description: "Hp +25",
		itemIcon: healing_potion,
		itemType: ItemType.HEALING_ITEM,
		rarity: Rarity.COMMON,
		quantity: 0,
		stackable: true,
		healAmount: 25,
	},
	superHealingPotion: {
		id: "superHealingPotion",
		name: "Super Healing Potion",
		description: "Hp +50",
		itemIcon: super_healing_potion,
		itemType: ItemType.HEALING_ITEM,
		rarity: Rarity.COMMON,
		quantity: 0,
		stackable: true,
		healAmount: 50,
	},
	ultraHealingPotion: {
		id: "ultraHealingPotion",
		name: "Ultra Healing Potion",
		description: "Hp +70",
		itemIcon: ultra_healing_potion,
		itemType: ItemType.HEALING_ITEM,
		rarity: Rarity.COMMON,
		quantity: 0,
		stackable: true,
		healAmount: 70,
	},
};

// export type HealingItemId = keyof typeof healingItemsDatabase;

// export const enchantmentItemDatabase: Record<string, EnchantmentItem> = {
// 	lapisAzule: {
// 		id: "lapisAzule",
// 		name: "Lapiz Azule",
// 		description: "",
// 		itemType: ItemType.HEALING_ITEM,
// 		buffAmount: 0,
// 		modifyerType: ModifierType.ADD,
// 		buffType: BuffType.ACCURACY,
// 	},
// };
