import type { Rarity } from "../enums/Rarity";
import type { BuffType, ModifierType } from "./PassiveSkill";
import type { Weapon } from "./Weapon";
import type { Armor } from "./Armor";



export enum ItemType{
  HEALING_ITEM,
  STATS_ITEM,
  ENCHANTMENT_ITEM
}

export interface Item {
    name: string;
    description: string;
    rarity?: Rarity;
    quantity?: number;
  }

export interface HealingItem extends Item{
  healAmount: number;
}

export interface StatsItem extends Item{
  buffAmount: number;
  modifyerType: ModifierType;
  buffType: BuffType;
}

export interface EnchantmentItem extends Item{
  
}

export type GameItem = Weapon | Armor | HealingItem | StatsItem | EnchantmentItem;

