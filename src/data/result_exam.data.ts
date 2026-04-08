export interface Option {
  id: 'a' | 'b' | 'c' | 'd';
  text: string;
}

export interface QuestionResult {
  id: number;
  text: string;
  category?: string;
  options: Option[];
  correctAnswer: 'a' | 'b' | 'c' | 'd';
  userAnswer: 'a' | 'b' | 'c' | 'd' | null;
  score: number;
  maxScore: number;
}

export const RESULT_DATA = {
  examTitle: "Aptitude Test",
  status: "LULUS",
  student: {
    name: "Student one",
    // Menggunakan avatar placeholder acak yang rapi
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=StudentOne&backgroundColor=e2e8f0", 
    savedAnswers: "3/3",
    username: "s1",
    ip: "127.0.0.1",
    duration: "00:01:06",
    startTime: "11:38 PM, 20 Sept 2025"
  },
  totalScore: 10,
  maxScore: 10,
  questions: [
    {
      id: 1,
      text: "Apa yang dimaksud dengan integritas",
      category: "Categoryname1",
      correctAnswer: 'b',
      userAnswer: 'b',
      score: 10,
      maxScore: 10,
      options: [
        { id: 'a', text: "Keberanian dalam menyampaikan pedapat" },
        { id: 'b', text: "Perilaku saat di depan umum tidak berbeda dengan saat sendiri" },
        { id: 'c', text: "Keduanya benar" },
        { id: 'd', text: "Tidak ada yang benar" }
      ]
    },
    {
      id: 2,
      text: "Apa yang dimaksud dengan integritas",
      category: "Categoryname2",
      correctAnswer: 'a', // Kunci aslinya 'a'
      userAnswer: 'b',    // Tapi user jawab 'b' (Salah)
      score: 0,
      maxScore: 10,
      options: [
        { id: 'a', text: "Keberanian dalam menyampaikan pedapat" },
        { id: 'b', text: "Perilaku saat di depan umum tidak berbeda dengan saat sendiri" },
        { id: 'c', text: "Keduanya benar" },
        { id: 'd', text: "Tidak ada yang benar" }
      ]
    },
    {
      id: 3,
      text: "Apa yang dimaksud dengan integritas",
      correctAnswer: 'b',
      userAnswer: 'b',
      score: 10,
      maxScore: 10,
      options: [
        { id: 'a', text: "Keberanian dalam menyampaikan pedapat" },
        { id: 'b', text: "Perilaku saat di depan umum tidak berbeda dengan saat sendiri" },
        { id: 'c', text: "Keduanya benar" },
        { id: 'd', text: "Tidak ada yang benar" }
      ]
    }
  ] as QuestionResult[]
};