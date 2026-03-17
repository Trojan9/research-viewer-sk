export interface Study {
  id: number;
  title: string;
  participant_count: number;
  status: 'complete' | 'ongoing';
}
