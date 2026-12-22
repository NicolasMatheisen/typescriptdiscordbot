import { describe, it, expect, beforeEach } from '@jest/globals';
import { BuildService } from '../../src/services/buildService';

describe('BuildService', () => {
    let buildService: BuildService;

    beforeEach(() => {
        buildService = new BuildService();
    });

    it('Should throw an error when buildName is empty', () => {
        expect(() => {
            buildService.createBuild({
                authorId: '123456789012345678',
                role: 'killer',
                buildName: '',
                perks: ['perk1', 'perk2'],
                killerName: 'killer1',
            });
        }).toThrow('Build name cannot be empty');
    });
});
