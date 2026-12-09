import React from 'react';
import { CheckerCard } from '../../components/CheckerCard';
import { CheckerToolsDetail } from '../../components/CheckerToolsDetail';

export const AudioCheckerPage = () => {
  return (
    <div className="w-full px-4 sm:px-8 lg:px-12 py-10 space-y-12">
      <CheckerCard
        mode="audio"
        title="AI Voice & Audio Analyzer. Spectral Speech Forensics"
        description="Inspect viral voice notes and audio clips for synthetic voice cloning (ElevenLabs, TTS) and transcribe spoken claims."
        placeholder="Select or upload audio file (MP3, WAV, M4A up to 25MB)..."
        sampleText=""
      />

      <CheckerToolsDetail mode="audio" />
    </div>
  );
};
