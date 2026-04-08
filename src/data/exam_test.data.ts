export interface Option {
  id: 'a' | 'b' | 'c' | 'd';
  text: string;
}

export interface Question {
  id: number;
  text: string;
  category?: string;
  options: Option[];
}

export const DUMMY_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Apa yang dimaksud dengan integritas",
    category: "Categoryname1",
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
    options: [
      { id: 'a', text: "Keberanian dalam menyampaikan pedapat" },
      { id: 'b', text: "Perilaku saat di depan umum tidak berbeda dengan saat sendiri" },
      { id: 'c', text: "Keduanya benar" },
      { id: 'd', text: "Tidak ada yang benar" }
    ]
  }
];