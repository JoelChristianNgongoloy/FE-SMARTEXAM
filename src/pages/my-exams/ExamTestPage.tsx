import { useState } from 'react';
import { cn } from '@/lib/utils';
import Button from '@/components/shared/Buttons';
import { useNavigate } from '@tanstack/react-router'; // 🔥 1. Import useNavigate

// 🔥 2. Import data dari file terpisah
import { DUMMY_QUESTIONS } from '@/data/exam_test.data';

export default function ExamTestPage() {
  const navigate = useNavigate(); // 🔥 3. Inisialisasi navigate

  // State untuk menyimpan jawaban. Format: { questionId: optionId }
  const [answers, setAnswers] = useState<Record<number, string>>({
    1: 'b',
    2: 'b',
    3: 'b' 
  });

  // Fungsi untuk menangani saat user memilih jawaban
  const handleSelectAnswer = (questionId: number, optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  return (
    <div className="space-y-6">
      
      {/* Container Utama Putih */}
      <div className="bg-white-00 border border-white-100 rounded-2xl p-8 shadow-sm">
        
        <div className="flex flex-col gap-10">
          {DUMMY_QUESTIONS.map((q) => (
            <div key={q.id} className="flex flex-col gap-4">
              
              {/* Header Soal (Nomor, Teks Soal, dan Badge Kategori) */}
              <div className="flex items-center gap-3">
                <h3 className="text-base font-bold text-black-900">
                  {q.id}. {q.text}
                </h3>
                {q.category && (
                  <span className="px-3 py-0.5 rounded-full border border-white-200 bg-white-50 text-[11px] font-semibold text-white-500">
                    {q.category}
                  </span>
                )}
              </div>

              {/* Daftar Pilihan Ganda */}
              <div className="flex flex-col gap-3">
                {q.options.map((opt) => {
                  const isSelected = answers[q.id] === opt.id;

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelectAnswer(q.id, opt.id)}
                      className={cn(
                        "flex items-center w-full text-left px-5 py-3 rounded-full border transition-all duration-200 group focus:outline-none",
                        isSelected
                          ? "bg-primary-50 border-primary-500 text-primary-700 shadow-sm" // Style saat dipilih
                          : "bg-white-00 border-white-200 text-black-700 hover:border-primary-300 hover:bg-white-50" // Style awal
                      )}
                    >
                      {/* Lingkaran Huruf (a, b, c, d) */}
                      <span 
                        className={cn(
                          "w-8 h-8 shrink-0 rounded-full border flex items-center justify-center mr-4 text-sm font-semibold transition-colors",
                          isSelected
                            ? "border-primary-500 text-primary-700 bg-white-00" // Lingkaran saat dipilih
                            : "border-white-200 text-black-500 group-hover:border-primary-300 group-hover:text-primary-600" // Lingkaran awal
                        )}
                      >
                        {opt.id}
                      </span>
                      
                      {/* Teks Jawaban */}
                      <span className="text-sm font-medium">{opt.text}</span>
                    </button>
                  );
                })}
              </div>
              
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12 pt-6 border-t border-white-100">
          <Button 
            variant="primary" 
            appearance="solid" 
            className="!bg-orange-500 hover:!bg-orange-600 !text-white-00 px-12 py-2.5 shadow-sm transform hover:scale-105 active:scale-95"
            onClick={() => {
              // Menampilkan alert dulu
              alert("Tes diakhiri! Data tersimpan: " + JSON.stringify(answers));
              
              // 🔥 TULIS NAVIGASI SEPERTI INI AGAR TYPESCRIPT TIDAK MERAH
              navigate({ 
                to: '/my-exams/available/$examId/$testId', 
                params: { 
                  examId: '1', 
                  testId: 'aptitude' 
                } 
              });
            }}
          >
            Akhiri Tes
          </Button>
        </div>

      </div>
    </div>
  );
}