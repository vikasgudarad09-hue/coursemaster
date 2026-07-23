export interface Lesson {
  id: string;
  title: string;
  videoUrl: string;
  duration: string;
  completed?: boolean;
}

export interface Comment {
  id: string;
  authorName: string;
  authorAvatar: string;
  text: string;
  timestamp: string;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  title: string;
  description: string;
  headline: string;
  bulletPoints: string[];
  salesVideoUrl: string;
  modules: Module[];
  price: number;
}

export interface UserState {
  hasPurchased: boolean;
  progress: Record<string, boolean>;
  isLoggedIn?: boolean;
  name?: string;
  profilePicture?: string;
}
