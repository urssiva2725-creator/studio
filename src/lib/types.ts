export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  location: string;
  distance: number;
  rating: number;
  reviews: number;
  offeredSkills: string[];
  neededSkills: string[];
}

export interface Swap {
  id: string;
  skill: string;
  provider: User;
  requester: User;
  status: "completed" | "pending" | "in-progress";
  date: string;
  rating?: number;
  comment?: string;
}
