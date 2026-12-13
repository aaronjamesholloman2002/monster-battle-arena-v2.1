import type { ArmorClass } from "../enums/ArmorClass";
import type { Rarity } from "../enums/Rarity";
import type { Type } from "../enums/Type";
import type { Item } from "./Item";

export interface Armor extends Item {
    name: string;
    ArmorClass: ArmorClass;
    type: Type;
    rarity: Rarity;
    attack: number;
    durability: number;
    speed: number;
  }