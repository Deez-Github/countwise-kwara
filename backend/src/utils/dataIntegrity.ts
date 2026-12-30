export const DATASET_CLASS_LABELS: Record<string, string> = {
  historical_census_count: 'Historical census count',
  modelled_estimate: 'Modelled estimate',
  population_projection: 'Population projection',
  demonstration_data: 'DEMONSTRATION DATA — NOT OFFICIAL STATISTICS'
};

export type DatasetClass =
  | 'historical_census_count'
  | 'modelled_estimate'
  | 'population_projection'
  | 'demonstration_data';

export const isDatasetClass = (value: unknown): value is DatasetClass =>
  typeof value === 'string' && Object.prototype.hasOwnProperty.call(DATASET_CLASS_LABELS, value);

export const getDatasetClassLabel = (value: unknown): string =>
  typeof value === 'string' && isDatasetClass(value)
    ? DATASET_CLASS_LABELS[value]
    : 'Classification unavailable — not verified';

export const calculateRecordCompleteness = (record: {
  population: number | null;
  datasetClass?: string | null;
  dataSource?: { name?: string | null; referencePeriod?: string | null; methodology?: string | null } | null;
  referencePeriod?: string | null;
  methodology?: string | null;
  ward?: { id?: number | null } | null;
}): number => {
  const fields = [
    record.population !== null,
    Boolean(record.dataSource?.name),
    Boolean(record.referencePeriod || record.dataSource?.referencePeriod),
    Boolean(record.methodology || record.dataSource?.methodology),
    Boolean(record.ward?.id),
    isDatasetClass(record.datasetClass)
  ];
  return Math.round((fields.filter(Boolean).length / fields.length) * 100);
};
