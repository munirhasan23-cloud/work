export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary?: string;
};

export type UserProfile = {
  id: string;
  name: string;
  role: 'employer' | 'seeker';
  company?: string;
  cvUrl?: string;
};
