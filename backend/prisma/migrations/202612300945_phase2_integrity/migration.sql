ALTER TABLE "DataSource"
  ADD COLUMN "referencePeriod" TEXT,
  ADD COLUMN "methodology" TEXT,
  ADD COLUMN "geographicResolution" TEXT,
  ADD COLUMN "datasetVersion" TEXT,
  ADD COLUMN "importedAt" TIMESTAMP(3),
  ADD COLUMN "verificationStatus" TEXT NOT NULL DEFAULT 'unverified';

ALTER TABLE "PopulationRecord"
  ADD COLUMN "referencePeriod" TEXT,
  ADD COLUMN "datasetClass" TEXT,
  ADD COLUMN "methodology" TEXT;
