import { describe, it, expect } from 'vitest';
import { IMPACT_AREAS, isValidImpactArea, getImpactAreaLabel } from '../impact-areas';

describe('Impact Areas Constants', () => {
  describe('IMPACT_AREAS array', () => {
    it('should contain all expected impact areas', () => {
      const expectedValues = [
        'education',
        'health',
        'environment',
        'social_inclusion',
        'entrepreneurship',
        'culture',
        'sports',
        'technology',
        'human_rights',
        'gender_equality',
        'poverty_reduction',
        'rural_development',
        'urban_development',
        'disaster_relief',
        'food_security',
        'water_sanitation',
        'renewable_energy',
        'economic_development',
        'infrastructure',
        'capacity_building'
      ];

      const actualValues = IMPACT_AREAS.map(area => area.value);
      
      expect(actualValues).toEqual(expect.arrayContaining(expectedValues));
      expect(expectedValues).toEqual(expect.arrayContaining(actualValues));
    });

    it('should have valid structure for each impact area', () => {
      IMPACT_AREAS.forEach(area => {
        expect(area).toHaveProperty('value');
        expect(area).toHaveProperty('label');
        expect(typeof area.value).toBe('string');
        expect(typeof area.label).toBe('string');
        expect(area.value.length).toBeGreaterThan(0);
        expect(area.label.length).toBeGreaterThan(0);
      });
    });

    it('should not contain deprecated values', () => {
      const deprecatedValues = ['social', 'economic', 'other'];
      
      IMPACT_AREAS.forEach(area => {
        expect(deprecatedValues).not.toContain(area.value);
      });
    });
  });

  describe('isValidImpactArea', () => {
    it('should return true for valid impact areas', () => {
      expect(isValidImpactArea('education')).toBe(true);
      expect(isValidImpactArea('health')).toBe(true);
      expect(isValidImpactArea('social_inclusion')).toBe(true);
    });

    it('should return false for invalid impact areas', () => {
      expect(isValidImpactArea('social')).toBe(false);
      expect(isValidImpactArea('economic')).toBe(false);
      expect(isValidImpactArea('invalid')).toBe(false);
      expect(isValidImpactArea('')).toBe(false);
    });
  });

  describe('getImpactAreaLabel', () => {
    it('should return correct label for valid impact areas', () => {
      expect(getImpactAreaLabel('education')).toBe('Educação');
      expect(getImpactAreaLabel('health')).toBe('Saúde');
      expect(getImpactAreaLabel('social_inclusion')).toBe('Inclusão Social');
    });

    it('should return undefined for invalid impact areas', () => {
      expect(getImpactAreaLabel('social')).toBeUndefined();
      expect(getImpactAreaLabel('economic')).toBeUndefined();
      expect(getImpactAreaLabel('invalid')).toBeUndefined();
    });
  });
});

