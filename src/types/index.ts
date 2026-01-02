export interface UserType {
  id: string;
  email: string;
  name: string;
}

export interface QuizType {
  id: string;
  title: string;
  questions: any[];
}

export interface DocType {
  id: string;
  filename: string;
  uploadDate: string;
}
