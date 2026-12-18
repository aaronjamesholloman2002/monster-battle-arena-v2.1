import type { Armor } from "../entities/Armor";
import type { EnchantmentItem, HealingItem } from "../entities/Item";
import { BuffType, ModifierType } from "../entities/PassiveSkill";
import type { Weapon } from "../entities/Weapon";
import { ArmorClass } from "../enums/ArmorClass";
import { Rarity } from "../enums/Rarity";
import { Type } from "../enums/Type";
import { WeaponType } from "../enums/WeaponType";
import healing_potion from "../../assets/icons/healing_potion.png";
import super_healing_potion from "../../assets/icons/super_healing_potion.png"
import ultra_healing_potion from "../../assets/icons/ultra_healing_potion.png"

// export const potion: Item = {
//     name: "Potion",
//     description: "Heals 20% hp",
//     rarity: Rarity.COMMON,
//     quantity: 0,
//     healAmount: 0
// }

export const itemsDatabase: Record<string, HealingItem> = {

    "healingPotion": {
        id: "healingPotion",
        name: "Healing Potion",
        description: "",
        itemIcon: healing_potion,
        rarity: Rarity.COMMON,
        quantity: 0,
        healAmount: 25
    },
    "superHealingPotion": {
        id: "superHealingPotion",
        name: "Super Healing Potion",
        description: "",
        itemIcon: super_healing_potion,
        rarity: Rarity.COMMON,
        quantity: 0,
        healAmount: 50
    },
    "ultraHealingPotion": {
        id: "ultraHealingPotion",
        name: "Ultra Healing Potion",
        description: "",
        itemIcon: ultra_healing_potion,
        rarity: Rarity.COMMON,
        quantity: 0,
        healAmount: 80
    },
}
export const weaponsDatabase: Record<string, Weapon> = {
    "regularSword": {
        id: "regularSword",
        name: "",
        description: "",
        weaponType: WeaponType.SWORD,
        type: Type.NORMAL,
        rarity: Rarity.COMMON,
        attack: 10,
        durability: 0,
        speed: 0,
    }
}
export const armorDatabase: Record<string, Armor> = {
    "stoneArmor": {
        id: "stoneArmor",
        name: "Stone Sword",
        description: "",
        ArmorClass: ArmorClass.MEDIUM,
        type: Type.NORMAL,
        rarity: Rarity.COMMON,
        attack: 0,
        durability: 0,
        speed: 0,
    }
}
export const enchantmentItemDatabase: Record<string, EnchantmentItem> = {
    "lapisAzule": {
        id: "lapisAzule",
        name: "Lapiz Azule",
        description: "",
        buffAmount: 0,
        modifyerType: ModifierType.ADD,
        buffType: BuffType.ACCURACY,
    }
}