import { itemsDatabase } from "../databases/ItemDatabase";
import type { Item } from "../entities/Item";
import { v4 as uuidv4 } from "uuid";

export class ItemsFactory {
    
    static createItem(itemID: keyof typeof itemsDatabase, quantity?: number): Item {
        const template = itemsDatabase[itemID];

        console.log("ITEMS DATABASE TEMPLATE:", template);

        if (!template) {
            throw new Error(`Item with ID "${String(itemID)}" not found.`);
        }
        
        const templateQty = typeof template.quantity === "number" ? template.quantity : undefined;
        const templateMax = typeof template.maxStack === "number" ? template.maxStack : undefined;

        const requestedQuantity = quantity ?? templateQty ?? 1;


        const maxAllowed = template.stackable ?
        (templateMax ?? Infinity)
        :1;

        const finalQuantity = Math.max(0, Math.min(requestedQuantity, maxAllowed));

        return {
            ...template,
            id: uuidv4(),
            itemIcon: template.itemIcon,
            quantity: finalQuantity,
        };
    }
}
