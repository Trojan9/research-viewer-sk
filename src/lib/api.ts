import type { Study } from './types';

export async function fetchStudies(): Promise<Study[]> {
  const response = await fetch('/api/studies');
  if (!response.ok) {
    throw new Error(`Failed to fetch studies: ${response.statusText}`);
  }
  return response.json();
}

export function getTotalParticipants(studies: Study[]): number {
  return studies.reduce((sum, study) => sum + (study as any).participants, 0);
}
