'use client';

import { useState } from 'react';
import { IndustryProject } from '@/lib/industries';
import IndustrySelect from '@/components/IndustrySelect';
import Simulation from '@/components/Simulation';

export default function Home() {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryProject | null>(null);

  if (selectedIndustry) {
    return (
      <Simulation
        industry={selectedIndustry}
        onBack={() => setSelectedIndustry(null)}
      />
    );
  }

  return <IndustrySelect onSelectIndustry={setSelectedIndustry} />;
}
