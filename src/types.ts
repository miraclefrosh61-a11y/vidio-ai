export type VideoProject = {
  id: string;
  title: string;
  prompt: string;
  status: 'draft' | 'generating' | 'ready';
  style: string;
  duration: number;
  aspectRatio: '16:9' | '9:16' | '1:1';
  thumbnail: string;
  createdAt: string;
};
