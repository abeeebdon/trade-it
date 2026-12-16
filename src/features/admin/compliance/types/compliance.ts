export type ComplianceDocumentStatus =
  | 'active'
  | 'expired'
  | 'expiring_soon'
  | 'pending'
  | 'approved'
  | 'rejected';

export interface ComplianceDocument {
  id: number | string;
  documentType: string;
  fileName: string;
  issuingAuthority: string;
  issuedDate: string;
  expiryDate: string;
  documentPath: string;
  status: ComplianceDocumentStatus;
}

export interface ComplianceSectorScore {
  sector: string;
  score: number;
  maxScore: number;
}

export interface ExporterComplianceVault {
  complianceScore: number;
  maxScore: number;
  sectorScores: ComplianceSectorScore[];
  missingDocuments: string[];
  documentCount: number;
  documents: ComplianceDocument[];
}

/** A row in the admin compliance table. */
export interface ComplianceExporter {
  id: string | number;
  businessName: string;
  email: string;
  documentsSubmitted: number;
  complianceScore: number;
  maxScore: number;
}

/** Compliance payload for a single exporter. */
export interface ExporterComplianceDetails {
  exporter?: {
    id?: string | number;
    businessName?: string;
    email?: string;
  };
  compliance: ExporterComplianceVault;
}
