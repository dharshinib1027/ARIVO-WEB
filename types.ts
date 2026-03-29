
export type UserType = 'school' | 'college' | 'self-learner' | null;

export interface UserProfile {
  userType: UserType;
  fullName: string;
  email?: string;
  class?: string;
  board?: string;
  degree?: string;
  department?: string;
  yearOfStudy?: string;
  learningGoal?: string;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  selectedSubjects: string[];
  preferences: {
    notifications: boolean;
    darkMode: boolean;
    weeklyDigest: boolean;
    examAlerts: boolean;
    fontSize: number;
  };
}

export interface Lecture {
  id: string;
  title: string;
  description: string;
  subject: string;
  youtubeId: string;
  duration: string;
  date: string;
}

export enum OnboardingStep {
  USER_TYPE = 0,
  ABOUT_YOU = 1,
  SUBJECTS = 2,
  PREFERENCES = 3,
  COMPLETE = 4
}
