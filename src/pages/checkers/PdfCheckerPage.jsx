import React from 'react';
import { CheckerCard } from '../../components/CheckerCard';
import { CheckerToolsDetail } from '../../components/CheckerToolsDetail';

export const PdfCheckerPage = () => {
  return (
    <div className="w-full px-4 sm:px-8 lg:px-12 py-10 space-y-12">
      <CheckerCard
        mode="pdf"
        title="PDF & Circular Inspector. Document Stream & Metadata Forensics"
        description="Verify official government circulars, notices, and certificates against public gazettes, checking creation timestamps and fonts."
        placeholder="Upload document or circular (PDF up to 20MB)..."
        sampleText=""
      />

      <CheckerToolsDetail mode="pdf" />
    </div>
  );
};
