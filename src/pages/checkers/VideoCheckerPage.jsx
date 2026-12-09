import React from 'react';
import { CheckerCard } from '../../components/CheckerCard';
import { CheckerToolsDetail } from '../../components/CheckerToolsDetail';

export const VideoCheckerPage = () => {
  return (
    <div className="w-full px-4 sm:px-8 lg:px-12 py-10 space-y-12">
      <CheckerCard
        mode="video"
        title="Video Forensics & Deepfake Inspector. Keyframe Extraction"
        description="Decompose video into temporal keyframes to detect face warping, lip-sync inconsistencies, and recycled crisis footage."
        placeholder="Upload video clip (MP4, WebM up to 50MB)..."
        sampleText=""
      />

      <CheckerToolsDetail mode="video" />
    </div>
  );
};
