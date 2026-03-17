import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

const studies = [
  { id: 1, title: 'Cognitive Load Study',   participant_count: 24, status: 'complete' },
  { id: 2, title: 'Response Time Analysis', participant_count: 18, status: 'ongoing'  },
  { id: 3, title: 'Memory Recall Test',     participant_count: 31, status: 'complete' },
  { id: 4, title: 'Visual Attention Task',  participant_count: 22, status: 'ongoing'  },
];

export const GET: RequestHandler = () => {
  return json(studies);
};
