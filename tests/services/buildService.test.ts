import { describe, it, expect, beforeEach } from '@jest/globals';
import { BuildService } from '../../src/services/buildService';

describe('BuildService', () => {
    let buildService: BuildService;

    beforeEach(() => {
        buildService = new BuildService();
    });

    it('should throw an error when buildName is empty or whitespace', () => {
        expect(() =>
            buildService.createBuild({
                authorId: '123456789012345678',
                role: 'killer',
                buildName: '',
                perks: ['perk1', 'perk2'],
                killerName: 'killer1',
            })
        ).toThrow('Build name cannot be empty');
    });

    it('should throw an error when perks are duplicated', () => {
        expect(() =>
            buildService.createBuild({
                authorId: '123456789012345678',
                role: 'killer',
                buildName: 'Killer Build',
                perks: ['perk1', 'perk1'],
                killerName: 'killer1',
            })
        ).toThrow('Perks cannot be duplicated');
    });

    it('should throw an error when addons are duplicated', () => {
        expect(() =>
            buildService.createBuild({
                authorId: '123456789012345678',
                role: 'survivor',
                buildName: 'Survivor Build',
                item: 'medkit',
                perks: ['perk1'],
                addons: ['addon1', 'addon1'],
            })
        ).toThrow('Addons cannot be duplicated');
    });

    it('should throw an error when addons are set without an item in survivor build', () => {
        expect(() =>
            buildService.createBuild({
                authorId: '123456789012345678',
                role: 'survivor',
                buildName: 'Survivor Build',
                perks: ['perk1', 'perk2'],
                addons: ['addon1', 'addon2'],
            })
        ).toThrow('Survivor builds cannot have addons without an item');
    });

    it('should throw an error when buildName is only whitespace', () => {
        expect(() =>
            buildService.createBuild({
                authorId: '123456789012345678',
                role: 'killer',
                buildName: '    ',
                perks: ['perk1'],
                killerName: 'killer1',
            })
        ).toThrow('Build name cannot be empty');
    });

    it("rejects add-ons belonging to another killer", async () => {
        await expect(
            buildService.createBuild({
                authorId: '123456789012345678',
                role: "killer",
                killerName: "trapper",
                buildName: "Invalid Cross-Killer Build",
                perks: ["perk-1"],
                addons: ["wraith-addon-1"],
            })
        ).rejects.toThrow(/addon|killer/i);
    });
});