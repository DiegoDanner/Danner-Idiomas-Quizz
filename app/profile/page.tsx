'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { getUserProgress, computeProgressStats, resetUserProgress } from '@/lib/progress';
import Navbar from '@/components/Navbar';
import { Trophy, Calendar, CheckCircle, User as UserIcon, Loader2, Mail, Trash2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface ProgressRecord {
  id: string;
  quiz_id: string;
  score: number;
  total_questions: number;
  completed_at: string;
}

const QUIZ_NAMES: Record<string, string> = {
  'memory-match': 'Vocabulary Memory Match',
  'object-pronouns': 'Object Pronouns Quiz',
  'third-person': 'Third Person Quiz',
  'practice-questions': 'Questions to Practice',
  'english-review': 'English Review',
};


export default function ProfilePage() {
  const { user, loading } = useAuth();
  const [progress, setProgress] = useState<ProgressRecord[]>([]);
  const [fetching, setFetching] = useState(true);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [resetError, setResetError] = useState(false);

  useEffect(() => {
    if (user) {
      getUserProgress().then(data => {
        setProgress(data as ProgressRecord[]);
        setFetching(false);
      });
    }
  }, [user]);

  if (loading || fetching) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#080e1a] flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-[#6cb2ff]" />
      </div>
    );
  }

  if (!user) return null;

  const { totalQuizzes, averageScore, dailyStreak } = computeProgressStats(progress);


  const handleResetProgress = async () => {
    setResetting(true); setResetError(false);
    const ok = await resetUserProgress();
    setResetting(false);
    if (ok) { setProgress([]); setConfirmReset(false); }
    else setResetError(true);
  };

  const handleEmailTeacher = () => {
    const studentName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'Student';
    const emailSubject = `Learning Progress Report: ${studentName}`;

    let emailBody = `Hello Teacher,\n\nHere is the progress report for ${studentName}:\n\n`;
    emailBody += `Total Quizzes Completed: ${totalQuizzes}\n`;
    emailBody += `Average Score: ${averageScore}%\n\n`;
    emailBody += `Detailed Results:\n`;
    emailBody += `-----------------\n`;

    progress.forEach(record => {
      const quizName = QUIZ_NAMES[record.quiz_id] || record.quiz_id;
      const date = new Date(record.completed_at).toLocaleDateString();
      const accuracy = Math.round((record.score / record.total_questions) * 100);
      emailBody += `- ${quizName} (${date}): ${record.score}/${record.total_questions} (${accuracy}%)\n`;
    });

    emailBody += `\nBest regards,\n${studentName}`;

    const mailtoLink = `mailto:diegodanner@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    window.location.href = mailtoLink;
  };

  return (
    <>
      <Navbar />
      
      <main className="pt-32 pb-20 px-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar: User Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-gray-50 dark:bg-[#121a28] p-8 rounded-[2.5rem] border border-gray-200 dark:border-[#424855]/10 shadow-xl text-center">
              <div className="w-24 h-24 bg-gray-200 dark:bg-[#1d2636] rounded-full mx-auto mb-4 overflow-hidden border-4 border-white dark:border-[#121a28] shadow-lg relative">
                {user.user_metadata.avatar_url ? (
                  <Image 
                    src={user.user_metadata.avatar_url} 
                    alt="Avatar" 
                    fill 
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <UserIcon className="w-10 h-10 text-gray-400" />
                  </div>
                )}
              </div>
              <h2 className="text-2xl font-headline font-bold text-gray-900 dark:text-[#e5ebfc]">
                {user.user_metadata.full_name || user.email?.split('@')[0]}
              </h2>
              <p className="text-gray-500 dark:text-[#a5abbb] text-sm mb-6">{user.email}</p>
              
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200 dark:border-[#424855]/10 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-black text-[#6cb2ff]">{totalQuizzes}</div>
                  <div className="text-[10px] uppercase tracking-wider font-bold text-gray-400">Quizzes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black text-green-500">{averageScore}%</div>
                  <div className="text-[10px] uppercase tracking-wider font-bold text-gray-400">Avg Score</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black text-[#bd9dff]">{dailyStreak}</div>
                  <div className="text-[10px] uppercase tracking-wider font-bold text-gray-400">Day Streak</div>
                </div>
              </div>

              {progress.length > 0 && (
                <button
                  onClick={handleEmailTeacher}
                  className="w-full bg-[#6cb2ff]/10 hover:bg-[#6cb2ff]/20 text-[#6cb2ff] border border-[#6cb2ff]/30 transition-colors py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm"
                >
                  <Mail className="w-4 h-4" />
                  Email Result to Teacher
                </button>
              )}

              {progress.length > 0 && !confirmReset && (
                <button
                  onClick={() => setConfirmReset(true)}
                  className="w-full mt-3 bg-transparent hover:bg-red-500/10 text-red-500 border border-red-500/30 transition-colors py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm"
                >
                  <Trash2 className="w-4 h-4" />
                  Reset my progress
                </button>
              )}
              {confirmReset && (
                <div className="mt-3 p-4 rounded-xl border border-red-500/40 bg-red-500/10 text-center">
                  <p className="text-sm font-bold text-red-500 mb-1">Delete all your progress?</p>
                  <p className="text-xs text-gray-600 dark:text-[#a5abbb] mb-3">Quizzes, average score and day streak go back to zero. This cannot be undone.</p>
                  <div className="flex gap-2">
                    <button onClick={() => setConfirmReset(false)} disabled={resetting}
                      className="flex-1 py-2 rounded-lg font-bold text-sm bg-gray-100 dark:bg-[#1d2636] text-gray-900 dark:text-[#e5ebfc]">
                      Keep it
                    </button>
                    <button onClick={handleResetProgress} disabled={resetting}
                      className="flex-1 py-2 rounded-lg font-bold text-sm bg-red-500 text-white disabled:opacity-50">
                      {resetting ? 'Deleting…' : 'Yes, reset'}
                    </button>
                  </div>
                  {resetError && <p className="text-xs text-red-500 mt-2">Could not delete. Please try again.</p>}
                </div>
              )}
            </div>
          </motion.div>

          {/* Main Content: Progress History */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-2xl font-headline font-bold text-gray-900 dark:text-[#e5ebfc]">
                Learning Progress
              </h3>
              <div className="flex items-center gap-2 text-sm font-bold text-[#6cb2ff]">
                <Calendar className="w-4 h-4" />
                Recent Activity
              </div>
            </div>

            {progress.length === 0 ? (
              <div className="bg-gray-50 dark:bg-[#121a28] p-12 rounded-[2.5rem] border border-dashed border-gray-300 dark:border-[#424855]/30 text-center">
                <Trophy className="w-12 h-12 text-gray-300 dark:text-[#424855] mx-auto mb-4" />
                <p className="text-gray-500 dark:text-[#a5abbb] font-medium">No progress recorded yet. Start a quiz to see your results here!</p>
                <Link href="/">
                  <button className="mt-6 bg-[#6cb2ff] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#5a9ee6] transition-all">
                    Browse Quizzes
                  </button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {progress.map((record) => (
                  <motion.div 
                    key={record.id}
                    whileHover={{ x: 4 }}
                    className="bg-gray-50 dark:bg-[#121a28] p-6 rounded-3xl border border-gray-200 dark:border-[#424855]/10 shadow-sm flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white dark:bg-[#1d2636] rounded-2xl flex items-center justify-center border border-gray-100 dark:border-[#424855]/20">
                        <CheckCircle className={`w-6 h-6 ${record.score === record.total_questions ? 'text-green-500' : 'text-[#6cb2ff]'}`} />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-[#e5ebfc]">
                          {QUIZ_NAMES[record.quiz_id] || record.quiz_id}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-[#a5abbb]">
                          {new Date(record.completed_at).toLocaleDateString()} at {new Date(record.completed_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-black text-gray-900 dark:text-[#e5ebfc]">
                        {record.score} <span className="text-sm text-gray-400 font-bold">/ {record.total_questions}</span>
                      </div>
                      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                        {Math.round((record.score / record.total_questions) * 100)}% Accuracy
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </>
  );
}
