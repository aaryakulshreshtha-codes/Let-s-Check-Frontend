import React from 'react';
import { CheckerCard } from '../../components/CheckerCard';
import { CheckerToolsDetail } from '../../components/CheckerToolsDetail';

export const TextCheckerPage = () => {
  return (
    <div className="w-full px-4 sm:px-8 lg:px-12 py-10 space-y-12">
      <CheckerCard
        mode="text"
        title="Text & Message Checker. Free Fact Check with Sentence-Level Analysis"
        description="Verify suspicious WhatsApp forwards, viral news headlines, or political quotes. Estimates factual validity and AI probability with primary source citations."
        placeholder="Paste text, viral news, or forward here (e.g. Free scheme notices, monetary updates, health claims)..."
        sampleText="Government is giving free laptops and ₹25,000 grant to all students who fill this online form before Sunday under PM Digital Scheme."
      />

      <CheckerToolsDetail mode="text" />
    </div>
  );
};
