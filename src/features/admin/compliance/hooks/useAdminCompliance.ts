import { useMemo } from 'react';

import {
  DUMMY_COMPLIANCE_EXPORTERS,
  getDummyExporterCompliance,
} from '../data/complianceDummy';
import type {
  ComplianceExporter,
  ExporterComplianceDetails,
} from '../types/compliance';

const noop = () => {};

/** Lists dummy exporters with their compliance summary. */
export const useGetAdminComplianceExporters = () => {
  const data = useMemo<ComplianceExporter[]>(
    () => DUMMY_COMPLIANCE_EXPORTERS,
    [],
  );

  return {
    data,
    isPending: false,
    isError: false,
    isFetching: false,
    refetch: noop,
  };
};

/** Loads dummy compliance details for a single exporter only. */
export const useGetAdminExporterCompliance = (exporterId?: string | null) => {
  const data = useMemo<ExporterComplianceDetails | undefined>(
    () => getDummyExporterCompliance(exporterId),
    [exporterId],
  );

  return {
    data,
    isPending: false,
    isError: false,
    refetch: noop,
  };
};
