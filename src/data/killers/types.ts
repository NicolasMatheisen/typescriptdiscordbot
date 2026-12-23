export type Rarity = "Common" | "Uncommon" | "Rare" | "Very Rare" | "Ultra Rare";

export interface Perk {
  name: string;
  tags?: string[];
}

export interface Addon {
  name: string;
  rarity: Rarity;
}

export interface KillerOffering {
  name: string;
  rarity: Rarity;
}

export interface Killer {
  name: string;
  power: string;
  unique_perks: Perk[];
  addons: Addon[];
}

export type KillerDatabase = Record<string, Killer>;