import type { HealingItem } from "../entities/Item";
import { Rarity } from "../enums/Rarity";
import type { Item } from "./WeaponDatabase";

// export const potion: Item = {
//     name: "Potion",
//     description: "Heals 20% hp",
//     rarity: Rarity.COMMON,
//     quantity: 0,
//     healAmount: 0
// }

export const itemsDatabase: Record<string, HealingItem> = {

    "healingPotion": {
        name: "Healing Potion",
        description: "",
        rarity: Rarity.COMMON,
        quantity: 0,
        healAmount: 0
    },
    "superHealingPotion": {
        name: "Super Healing Potion",
        description: "",
        rarity: Rarity.COMMON,
        quantity: 0,
        healAmount: 0
    },
    "ultraHealingPotion": {
        name: "Super Healing Potion",
        description: "",
        rarity: Rarity.COMMON,
        quantity: 0,
        healAmount: 0
    },
}