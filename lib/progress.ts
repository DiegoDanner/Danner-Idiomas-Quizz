import { supabase } from './supabase';
import { celebrate } from './celebrate';

export interface QuizProgress {
  quiz_id: string;
  score: number;
  total_questions: number;
}

export const saveQuizProgress = async (progress: QuizProgress) => {
  celebrate(); // game finished -> confetti explosion (also for guests)
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data, error } = await supabase
      .from('user_progress')
      .insert([
        {
          user_id: user.id,
          quiz_id: progress.quiz_id,
          score: progress.score,
          total_questions: progress.total_questions,
          completed_at: new Date().toISOString(),
        },
      ]);

    if (error) {
      console.error('Error saving progress:', error.message);
      return null;
    }
    return data;
  } catch {
    console.warn('Could not save progress: Supabase not configured');
    return null;
  }
};

export const getUserProgress = async () => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data, error } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', user.id)
      .order('completed_at', { ascending: false });

    if (error) {
      console.error('Error fetching progress:', error.message);
      return [];
    }
    return data;
  } catch {
    console.warn('Could not fetch progress: Supabase not configured');
    return [];
  }
};

// Single source of truth for progress numbers (home + profile must agree).
export interface ProgressStats { totalQuizzes: number; averageScore: number; dailyStreak: number; }
export function computeProgressStats(records: Array<{score:number;total_questions:number;completed_at?:string}>): ProgressStats {
  const totalQuizzes = records.length;
  const totalCorrect = records.reduce((a,r)=>a+(r.score||0),0);
  const totalQuestions = records.reduce((a,r)=>a+(r.total_questions||0),0);
  const averageScore = totalQuestions>0 ? Math.round((totalCorrect/totalQuestions)*100) : 0;
  // Real streak: consecutive local calendar days with at least one completion,
  // counting back from today (or yesterday, so it doesn't reset before today's practice).
  const days = new Set<string>();
  for (const r of records) {
    if (!r.completed_at) continue;
    const d = new Date(r.completed_at);
    if (!isNaN(d.getTime())) days.add(`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`);
  }
  let dailyStreak = 0;
  const cursor = new Date(); cursor.setHours(0,0,0,0);
  const key = (d:Date)=>`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  if (!days.has(key(cursor))) cursor.setDate(cursor.getDate()-1); // allow yesterday as start
  while (days.has(key(cursor))) { dailyStreak++; cursor.setDate(cursor.getDate()-1); }
  return { totalQuizzes, averageScore, dailyStreak };
}

// Delete ALL progress records of the signed-in user (reset progress).
export const resetUserProgress = async (): Promise<boolean> => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;
    const { data, error } = await supabase.from('user_progress').delete().eq('user_id', user.id).select('id');
    if (error) { console.error('Error resetting progress:', error.message); return false; }
    // RLS can silently block a delete (no error, 0 rows) - verify rows were removed.
    if (!data || data.length === 0) { console.error('Reset deleted 0 rows (delete permission blocked?)'); return false; }
    return true;
  } catch { return false; }
};
