import { KillerBuild, SurvivorBuild } from '../types/build.types';

export type CreateBuildInput =

    | Omit<KillerBuild, 'id' | 'createdAt' | 'updatedAt'>
    | Omit<SurvivorBuild, 'id' | 'createdAt' | 'updatedAt'>;

export type AnyBuild = KillerBuild | SurvivorBuild;

export class BuildService {
    public createBuild(input: CreateBuildInput): AnyBuild {
        if (!input.buildName.trim()) {
            throw new Error('Build name cannot be empty');
        }

        throw new Error('Not implemented yet');
    }
}
