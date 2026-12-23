export type Role = 'killer' | 'survivor';
export type BuildPerks = [string, string?, string?, string?];
export type BuildAddons = [string?, string?];

export interface BaseBuild {
    id: string;
    authorId: string;
    role: Role;
    buildName: string;
    description?: string;
    perks: BuildPerks;
    offering?: string;
    createdAt: Date;
    updatedAt?: Date;
}

export interface KillerBuild extends BaseBuild {
    role: 'killer';
    killerName: string;
    addons?: BuildAddons;
}

export interface SurvivorBuild extends BaseBuild {
    role: 'survivor';
    item?: string;
    addons?: BuildAddons;
}