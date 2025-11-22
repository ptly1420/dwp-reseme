export interface PersonalInfo {
  name: string;
  gender: string;
  age: number;
  origin: string;
  currentCity: string;
  experience: string;
  phone: string;
  email: string;
  targetRole: string;
  workType: string;
  salaryExpectation: string;
  targetLocations: string[];
}

export interface Education {
  school: string;
  major: string;
  courses: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface WorkExperience {
  company: string;
  period: string;
  department: string;
  role: string;
  responsibilities: string[];
}

export interface Project {
  name: string;
  description: string;
  techStack?: string[]; // Optional as some projects are hardware focused
  responsibilities: string[];
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  education: Education;
  skills: SkillCategory[];
  workExperience: WorkExperience[];
  projects: Project[];
  selfEvaluation: string[];
  awards: string[];
  hobbies: string;
}