export interface ValidationError {
  field: string;
  message: string;
  severity: 'error' | 'warning' | 'info';
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  warnings: ValidationError[];
  info: ValidationError[];
}

/**
 * Validate population data record
 */
export const validatePopulationRecord = (record: any): ValidationResult => {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];
  const info: ValidationError[] = [];

  // Required field validations
  if (!record.lga_id) {
    errors.push({
      field: 'lga_id',
      message: 'LGA is required',
      severity: 'error'
    });
  }

  if (!record.ward_id) {
    errors.push({
      field: 'ward_id',
      message: 'Ward is required',
      severity: 'error'
    });
  }

  if (record.population_value === undefined || record.population_value === null) {
    errors.push({
      field: 'population_value',
      message: 'Population value is required',
      severity: 'error'
    });
  } else if (typeof record.population_value !== 'number' || record.population_value < 0) {
    errors.push({
      field: 'population_value',
      message: 'Population value must be a non-negative number',
      severity: 'error'
    });
  }

  if (!record.reference_period) {
    errors.push({
      field: 'reference_period',
      message: 'Reference period is required',
      severity: 'error'
    });
  }

  if (!record.source_id) {
    errors.push({
      field: 'source_id',
      message: 'Data source is required',
      severity: 'error'
    });
  }

  // Warning validations
  if (record.population_value && record.population_value > 1000000) {
    warnings.push({
      field: 'population_value',
      message: 'Population value seems unusually high',
      severity: 'warning'
    });
  }

  if (!record.dataset_name) {
    warnings.push({
      field: 'dataset_name',
      message: 'Dataset name not provided',
      severity: 'warning'
    });
  }

  if (!record.methodology) {
    warnings.push({
      field: 'methodology',
      message: 'Methodology not provided',
      severity: 'warning'
    });
  }

  // Info validations
  if (!record.description) {
    info.push({
      field: 'description',
      message: 'Description not provided',
      severity: 'info'
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    info
  };
};

/**
 * Validate geographic reference
 */
export const validateGeographicReference = (geoRef: any): ValidationResult => {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];
  const info: ValidationError[] = [];

  // Required field validations
  if (!geoRef.name) {
    errors.push({
      field: 'name',
      message: 'Name is required',
      severity: 'error'
    });
  }

  if (!geoRef.type) {
    errors.push({
      field: 'type',
      message: 'Type is required',
      severity: 'error'
    });
  }

  if (!geoRef.lga_id && geoRef.type !== 'state') {
    errors.push({
      field: 'lga_id',
      message: 'LGA is required for wards and communities',
      severity: 'error'
    });
  }

  // Warning validations
  if (!geoRef.boundary_available) {
    warnings.push({
      field: 'boundary_available',
      message: 'Boundary data not available',
      severity: 'warning'
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    info
  };
};

/**
 * Validate data source
 */
export const validateDataSource = (source: any): ValidationResult => {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];
  const info: ValidationError[] = [];

  // Required field validations
  if (!source.name) {
    errors.push({
      field: 'name',
      message: 'Source name is required',
      severity: 'error'
    });
  }

  if (!source.publisher) {
    errors.push({
      field: 'publisher',
      message: 'Publisher is required',
      severity: 'error'
    });
  }

  if (!source.dataset_type) {
    errors.push({
      field: 'dataset_type',
      message: 'Dataset type is required',
      severity: 'error'
    });
  }

  // Warning validations
  if (!source.url) {
    warnings.push({
      field: 'url',
      message: 'Source URL not provided',
      severity: 'warning'
    });
  }

  if (!source.methodology) {
    warnings.push({
      field: 'methodology',
      message: 'Methodology not provided',
      severity: 'warning'
    });
  }

  if (!source.reference_period) {
    warnings.push({
      field: 'reference_period',
      message: 'Reference period not provided',
      severity: 'warning'
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    info
  };
};
/**
 * Validate submission
 */
export const validateSubmission = (submission: any): ValidationResult => {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];
  const info: ValidationError[] = [];

  // Required field validations
  if (!submission.organisation_name) {
    errors.push({
      field: 'organisation_name',
      message: 'Organisation name is required',
      severity: 'error'
    });
  }

  if (!submission.lga_id) {
    errors.push({
      field: 'lga_id',
      message: 'LGA is required',
      severity: 'error'
    });
  }

  if (!submission.ward_id) {
    errors.push({
      field: 'ward_id',
      message: 'Ward is required',
      severity: 'error'
    });
  }

  if (!submission.dataset_type) {
    errors.push({
      field: 'dataset_type',
      message: 'Dataset type is required',
      severity: 'error'
    });
  }

  if (!submission.reference_period) {
    errors.push({
      field: 'reference_period',
      message: 'Reference period is required',
      severity: 'error'
    });
  }

  // Warning validations
  if (!submission.methodology) {
    warnings.push({
      field: 'methodology',
      message: 'Methodology not provided',
      severity: 'warning'
    });
  }

  if (!submission.data_source) {
    warnings.push({
      field: 'data_source',
      message: 'Data source not provided',
      severity: 'warning'
    });
  }

  if (!submission.description) {
    warnings.push({
      field: 'description',
      message: 'Description not provided',
      severity: 'warning'
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    info
  };
};

/**
 * Detect duplicate records
 */
export const detectDuplicates = (records: any[]): any[] => {
  const duplicates: any[] = [];
  const seen: Map<string, any> = new Map();

  records.forEach(record => {
    // Create a unique key based on key fields
    const key = `${record.lga_id}-${record.ward_id}-${record.reference_period}-${record.population_value}`;
    
    if (seen.has(key)) {
      duplicates.push({
        record1: seen.get(key),
        record2: record,
        reason: 'Matching key fields'
      });
    } else {
      seen.set(key, record);
    }
  });

  return duplicates;
};

/**
 * Validate geographic hierarchy
 */
export const validateGeographicHierarchy = (lgaId: number, wardId: number, wardLgaId: number): boolean => {
  // Check if ward belongs to the specified LGA
  return wardLgaId === lgaId;
};

/**
 * Validate statistical consistency
 */
export const validateStatisticalConsistency = (record: any): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Check if household totals and population totals are consistent
  if (record.household_count && record.average_household_size) {
    const calculatedPopulation = record.household_count * record.average_household_size;
    const difference = Math.abs(calculatedPopulation - (record.population_value || 0));
    
    if (difference > 0.1 * (record.population_value || 1)) {
      errors.push({
        field: 'household_count',
        message: 'Household count and population value appear inconsistent',
        severity: 'warning'
      });
    }
  }

  // Check for negative values
  if (record.population_value < 0) {
    errors.push({
      field: 'population_value',
      message: 'Population value cannot be negative',
      severity: 'error'
    });
  }

  if (record.household_count < 0) {
    errors.push({
      field: 'household_count',
      message: 'Household count cannot be negative',
      severity: 'error'
    });
  }

  return errors;
};