import type {
  ComplianceDocument,
  ComplianceSectorScore,
  ComplianceExporter,
  ExporterComplianceDetails,
  ExporterComplianceVault,
} from '../types/compliance';

/**
 * Dummy admin compliance data until the admin compliance endpoints are ready.
 * The shapes mirror what the real endpoints are expected to return.
 */
export const DUMMY_COMPLIANCE_EXPORTERS: ComplianceExporter[] = [
  {
    id: 1024,
    businessName: 'Adeola Farms Export Ltd',
    email: 'compliance@adeolafarms.com',
    documentsSubmitted: 6,
    complianceScore: 86,
    maxScore: 100,
  },
  {
    id: 1025,
    businessName: 'Sahel Agro Traders',
    email: 'ops@sahelagro.com',
    documentsSubmitted: 4,
    complianceScore: 72,
    maxScore: 100,
  },
  {
    id: 1026,
    businessName: 'Kigali Coffee Collective',
    email: 'trade@kigalicoffee.rw',
    documentsSubmitted: 5,
    complianceScore: 91,
    maxScore: 100,
  },
  {
    id: 1027,
    businessName: 'Delta Shea Works',
    email: 'exports@deltashea.com',
    documentsSubmitted: 2,
    complianceScore: 45,
    maxScore: 100,
  },
  {
    id: 1028,
    businessName: 'Accra Spice House',
    email: 'compliance@accraspice.gh',
    documentsSubmitted: 3,
    complianceScore: 58,
    maxScore: 100,
  },
];

const DOCUMENT_TEMPLATES = [
  {
    documentType: 'Certificate of Origin',
    issuingAuthority: 'Nigerian Export Promotion Council',
  },
  {
    documentType: 'Phytosanitary Certificate',
    issuingAuthority: 'NAQS',
  },
  {
    documentType: 'SONCAP Certificate',
    issuingAuthority: 'Standards Organisation of Nigeria',
  },
  {
    documentType: 'NAFDAC Registration',
    issuingAuthority: 'NAFDAC',
  },
  {
    documentType: 'FDA Prior Notice',
    issuingAuthority: 'US FDA',
  },
  {
    documentType: 'Export License',
    issuingAuthority: 'Ministry of Trade',
  },
  {
    documentType: 'Fumigation Certificate',
    issuingAuthority: 'NAQS',
  },
];

const buildDocuments = (exporter: ComplianceExporter): ComplianceDocument[] => {
  const count = Math.max(
    0,
    Math.min(exporter.documentsSubmitted, DOCUMENT_TEMPLATES.length),
  );

  return DOCUMENT_TEMPLATES.slice(0, count).map((template, index) => {
    const issueMonth = String((index % 9) + 1).padStart(2, '0');
    const status =
      exporter.complianceScore < 50 && index === 0
        ? 'expired'
        : exporter.complianceScore < 80 && index === count - 1
          ? 'expiring_soon'
          : 'active';

    return {
      id: Number(exporter.id) * 100 + index + 1,
      documentType: template.documentType,
      fileName: `${template.documentType.toLowerCase().replace(/\s+/g, '-')}.pdf`,
      issuingAuthority: template.issuingAuthority,
      issuedDate: `2026-${issueMonth}-15`,
      expiryDate: status === 'expired' ? '2026-11-01' : '2027-06-30',
      documentPath: '',
      status,
    };
  });
};

const buildSectorScores = (score: number): ComplianceSectorScore[] => [
  {
    sector: 'Export documentation',
    score: Math.min(100, Math.round(score * 1.05)),
    maxScore: 100,
  },
  {
    sector: 'Product certification',
    score: Math.max(0, score - 8),
    maxScore: 100,
  },
  {
    sector: 'Regulatory permits',
    score: Math.max(0, score - 14),
    maxScore: 100,
  },
];

const MISSING_DOCUMENT_OPTIONS = [
  'Fumigation Certificate',
  'Halal Certification',
  'FSSAI / FDA Equivalence',
  'Phytosanitary Certificate',
  'SON Certification',
  'Country of Origin Label',
  'FCC Certification',
  'CPSC Compliance',
  'FDA Import Compliance',
  'Fibre Content Label',
  'Care Instruction Label',
];

const buildMissingDocuments = (exporter: ComplianceExporter): string[] => {
  if (exporter.complianceScore >= 100) return [];

  const count = Math.min(
    MISSING_DOCUMENT_OPTIONS.length,
    Math.max(1, Math.ceil((100 - exporter.complianceScore) / 10)),
  );
  const start = Number(exporter.id || 0) % MISSING_DOCUMENT_OPTIONS.length;

  return Array.from(
    { length: count },
    (_, index) =>
      MISSING_DOCUMENT_OPTIONS[
        (start + index) % MISSING_DOCUMENT_OPTIONS.length
      ],
  );
};

const buildDummyVault = (
  exporter: ComplianceExporter,
): ExporterComplianceVault => {
  const documents = buildDocuments(exporter);

  return {
    complianceScore: exporter.complianceScore,
    maxScore: exporter.maxScore || 100,
    sectorScores: buildSectorScores(exporter.complianceScore),
    missingDocuments: buildMissingDocuments(exporter),
    documentCount: documents.length,
    documents,
  };
};

const getDummyComplianceExporter = (exporterId?: string | number | null) =>
  DUMMY_COMPLIANCE_EXPORTERS.find(
    (exporter) => String(exporter.id) === String(exporterId),
  );

/** Returns compliance details for a single exporter only. */
export const getDummyExporterCompliance = (
  exporterId?: string | number | null,
): ExporterComplianceDetails | undefined => {
  const exporter = getDummyComplianceExporter(exporterId);
  if (!exporter) return undefined;

  return {
    exporter: {
      id: exporter.id,
      businessName: exporter.businessName,
      email: exporter.email,
    },
    compliance: buildDummyVault(exporter),
  };
};
