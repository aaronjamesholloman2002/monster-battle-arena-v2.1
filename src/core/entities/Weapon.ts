import type { Rarity } from "../enums/Rarity";
import type { Type } from "../enums/Type";
import type { WeaponType } from "../enums/WeaponType";
import type { Item } from "./Item";

export interface Weapon extends Item {
    weaponType: WeaponType;
    type: Type;
    rarity: Rarity;
    attack: number;
    durability: number;
    speed: number;
  }