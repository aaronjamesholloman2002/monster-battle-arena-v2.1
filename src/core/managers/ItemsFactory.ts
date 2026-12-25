import { itemsDatabase } from "../databases/ItemDatabase";
import type { HealItem } from "../entities/HealItem";

import { ItemType, type InventoryItem, type Item } from "../entities/Item";
import { v4 as uuidv4 } from "uuid";

export class ItemsFactory {
	// static createHealItem(itemKey: HealingItemId, quantity = 1): HealItem {
	// 	const template = healingItemsDatabase[itemKey];

	// 	return {
	// 		...template,
	// 		id,
	// 		quantity,
	// 	};
	// }

	// static createInventoryItem(inventoryItem: InventoryItem) {
	// 	return {
	// 		id: "",
	// 		name: inventoryItem.name,
	// 		rarity: inventoryItem.description,
	// 		category: inventoryItem.category,
	// 	};
	// }

	static createItem(
		itemID: keyof typeof itemsDatabase,
		quantity?: number
	): Item {
		const template = itemsDatabase[itemID];

		console.log("ITEMS DATABASE TEMPLATE:", template);

		if (!template) {
			throw new Error(`Item with ID "${String(itemID)}" not found.`);
		}

		// switch (template.itemType) {
		// 	case ItemType.HEALING_ITEM:
		// 		break;
		// 	case ItemType.STATS_ITEM:
		// 		console.error(`Function for ${template.itemType} not implemented yet!`);
		// 		break;
		// 	case ItemType.WEAPON:
		// 		console.error(`Function for ${template.itemType} not implemented yet!`);
		// 		break;
		// 	case ItemType.ARMOR:
		// 		console.error(`Function for ${template.itemType} not implemented yet!`);
		// 		break;
		// }

		const templateQty =
			typeof template.quantity === "number" ? template.quantity : undefined;
		const templateMax =
			typeof template.maxStack === "number" ? template.maxStack : undefined;

		const requestedQuantity = quantity ?? templateQty ?? 1;

		const maxAllowed = template.stackable ? (templateMax ?? Infinity) : 1;

		const finalQuantity = Math.max(1, Math.min(requestedQuantity, maxAllowed));

		return {
			...template,
			id: uuidv4(),
			itemIcon: template.itemIcon,
			quantity: finalQuantity,
		};
	}
}

// export function createHealItem(itemKey: HealingItemId, quantity = 1): HealItem {
// 	const template = healingItemsDatabase[itemKey];

// 	return {
// 		...template,
// 		id: crypto.randomUUID(),
// 		quantity,
// 	};
// }
