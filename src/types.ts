export type PageId = 'home' | 'materi' | 'latihan' | 'analisis' | 'profil';

export type GradeFilter = 'Semua' | 'Kelas 10' | 'Kelas 11' | 'Kelas 12';

export interface UserProfile {
  name: string;
  email: string;
  school: string;
  classLabel: string;
  nisn: string;
  activeGrade: '' | 'Kelas 10 SMA' | 'Kelas 11 SMA' | 'Kelas 12 SMA';
  targetScore: number | null;
  dailyReminder: boolean;
  autoShowExplanation: boolean;
  streakDays: number;
  studyHours: number;
}

export interface MaterialTable {
  headers: string[];
  rows: string[][];
}

export interface MaterialSection {
  id: string;
  title: string;
  summary: string;
  points: string[];
  table?: MaterialTable;
  highlight?: string;
}

export interface HistoryChapter {
  id: string;
  setCode: string;
  grade: 'Kelas 10' | 'Kelas 11' | 'Kelas 12';
  eraKey: 'praaksara' | 'kerajaan' | 'kolonial' | 'pergerakan' | 'kontemporer';
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  bgTone: 'lavender' | 'lilac' | 'peach';
  illustration: 'candi' | 'scroll' | 'globe' | 'ship' | 'flag' | 'monument';
  sections: MaterialSection[];
  recommendedPackageId: string;
}

export type QuestionKind = 'pg' | 'sebab-akibat' | 'mcma' | 'kategori';

export interface CategoryRow {
  statement: string;
  correctOption: 'Benar' | 'Salah' | 'Tepat' | 'Tidak Tepat' | 'Sesuai' | 'Tidak Sesuai';
}

export interface QuizQuestion {
  id: string;
  number: number;
  kind: QuestionKind;
  topicBadge: string;
  sourceTag: string;
  stimulusTable?: {
    title?: string;
    headers: string[];
    rows: string[][];
  };
  stimulusQuote?: string;
  stimulusSource?: string;
  prompt: string;
  sebabReason?: string; // used for sebab-akibat
  items1234?: string[]; // used for 1,2,3,4 SBMPTN format
  options?: { key: string; text: string }[]; // for pg, sebab-akibat, mcma
  correctKey?: string; // e.g. 'A' for pg & sebab-akibat
  correctKeys?: string[]; // e.g. ['A', 'B', 'C'] for mcma
  categoryLabels?: [string, string]; // e.g. ['Benar', 'Salah']
  categoryRows?: CategoryRow[]; // for kategori
  explanation: string;
}

export interface QuizPackage {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  gradeTag: string;
  eraKey: 'praaksara' | 'kerajaan' | 'kolonial' | 'pergerakan' | 'kontemporer' | 'campuran';
  durationMinutes: number;
  description: string;
  difficulty: 'Dasar' | 'Menengah' | 'HOTS TKA';
  questions: QuizQuestion[];
}

export type UserAnswerValue =
  | string // single option key
  | string[] // mcma selected keys
  | Record<number, string>; // kategori row index -> selected label

export interface AttemptRecord {
  id: string;
  packageId: string;
  packageTitle: string;
  eraKey: QuizPackage['eraKey'];
  dateIso: string;
  score: number; // 0 - 100
  correctCount: number;
  totalQuestions: number;
  durationSeconds: number;
  answers: Record<string, UserAnswerValue>;
}
