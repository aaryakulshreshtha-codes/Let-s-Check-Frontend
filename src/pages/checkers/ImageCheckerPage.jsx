import React from 'react';
import { CheckerCard } from '../../components/CheckerCard';
import { CheckerToolsDetail } from '../../components/CheckerToolsDetail';

export const ImageCheckerPage = () => {
  return (
    <div className="w-full px-4 sm:px-8 lg:px-12 py-10 space-y-12">
      <CheckerCard
        mode="image"
        title="AI Image Detector & Provenance Inspector. Free Online Check"
        description="Inspect photos, memes, and receipts for AI generation (Midjourney, DALL-E, Flux) and camera EXIF tampering."
        placeholder="Select or drag an image (JPG, PNG, WebP) to inspect provenance..."
        sampleText=""
      />

      <CheckerToolsDetail mode="image" />
    </div>
  );
};
