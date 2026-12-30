import { describe, expect, it } from 'vitest';
import {
  calculateRecordCompleteness,
  getDatasetClassLabel,
  isDatasetClass
} from './dataIntegrity';

describe('data integrity helpers', () => {
  it('recognises only supported dataset classifications', () => {
    expect(isDatasetClass('historical_census_count')).toBe(true);
    expect(isDatasetClass('modelled_estimate')).toBe(true);
    expect(isDatasetClass('population_projection')).toBe(true);
    expect(isDatasetClass('demonstration_data')).toBe(true);
    expect(isDatasetClass('invented_value')).toBe(false);
  });

  it('always labels demonstration records explicitly', () => {
    expect(getDatasetClassLabel('demonstration_data'))
      .toBe('DEMONSTRATION DATA — NOT OFFICIAL STATISTICS');
    expect(getDatasetClassLabel(null)).toBe('Classification unavailable — not verified');
  });

  it('calculates completeness only from available record fields', () => {
    expect(calculateRecordCompleteness({
      population: 100,
      ward: { id: 1 },
      dataSource: { name: 'Source', referencePeriod: '2020', methodology: 'Method' },
      referencePeriod: '2020',
      methodology: 'Method',
      datasetClass: 'historical_census_count'
    })).toBe(100);

    expect(calculateRecordCompleteness({
      population: null,
      ward: null,
      dataSource: null
    })).toBe(0);
  });
});
