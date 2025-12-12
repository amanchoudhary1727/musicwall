export interface Submission {
  id: string;
  url: string;
  title: string;
  thumbnail: string;
  note?: string;
  createdAt: Date;
  likes: number;
  approved: boolean;
}

export type SubmissionType = 'spotify' | 'youtube';

export type SortOption = 'recent' | 'random';

export interface SubmissionFormData {
  type: SubmissionType;
  url: string;
  note: string;
}
