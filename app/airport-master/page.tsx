'use client';
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { NavigationTabs, ActiveTab } from './components/NavigationTabs';
import { LessonView } from './components/LessonView';
import { AudioSimulationView } from './components/AudioSimulationView';
import { SpeedChallengeView } from './components/SpeedChallengeView';
import { LuggageScannerView } from './components/LuggageScannerView';
import { VocabularyVault } from './components/VocabularyVault';
import { LeaderboardView } from './components/LeaderboardView';
import { UserProfileModal } from './components/UserProfileModal';
import { DiegoDannerCreditsModal } from './components/DiegoDannerCreditsModal';
import { useUserProgress } from './hooks/useUserProgress';
import { AUDIO_SIMULATION_CHALLENGES } from './data/airportData';
import Navbar from '@/components/Navbar';

export default function App() {
  const {
    progress,
    recentXpGain,
    addXp,
    markWordMastered,
    completeLessonCategory,
    completeSimulation,
    unlockBadge,
    updateProfile,
    toggleSound,
    resetProgress,
    getLeaderboard
  } = useUserProgress();

  const [activeTab, setActiveTab] = useState<ActiveTab>('lessons');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isCreditsModalOpen, setIsCreditsModalOpen] = useState(false);

  const pendingSimulations = AUDIO_SIMULATION_CHALLENGES.filter(
    (c) => !progress.completedSimulations.includes(c.id)
  ).length;

  const leaderboard = getLeaderboard();

  return (
    <>
    <Navbar />
    <div className="airport-master min-h-screen bg-[#f6f8fc] dark:bg-[#080e1a] text-slate-900 dark:text-[#e5ebfc] font-sans flex flex-col pt-[72px]">
      {/* Flight Control Header */}
      <Header
        progress={progress}
        onToggleSound={toggleSound}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenCredits={() => setIsCreditsModalOpen(true)}
        recentXpGain={recentXpGain}
      />

      {/* Primary Navigation Bar */}
      <NavigationTabs
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        pendingSimulationsCount={pendingSimulations}
      />

      {/* Main Viewport Content */}
      <main className="flex-1 pb-16">
        {activeTab === 'lessons' && (
          <LessonView
            completedLessons={progress.completedLessons}
            masteredWordIds={progress.masteredWordIds}
            onMarkMastered={markWordMastered}
            onCompleteCategory={completeLessonCategory}
            onAddXp={addXp}
            soundEnabled={progress.soundEnabled}
          />
        )}

        {activeTab === 'simulations' && (
          <AudioSimulationView
            completedSimulations={progress.completedSimulations}
            onCompleteSimulation={completeSimulation}
            onAddXp={addXp}
            soundEnabled={progress.soundEnabled}
          />
        )}

        {activeTab === 'speed' && (
          <SpeedChallengeView
            onAddXp={addXp}
            onUnlockBadge={unlockBadge}
            soundEnabled={progress.soundEnabled}
          />
        )}

        {activeTab === 'scanner' && (
          <LuggageScannerView
            onAddXp={addXp}
            onUnlockBadge={unlockBadge}
          />
        )}

        {activeTab === 'vault' && (
          <VocabularyVault
            masteredWordIds={progress.masteredWordIds}
            onMarkMastered={markWordMastered}
            onAddXp={addXp}
            soundEnabled={progress.soundEnabled}
          />
        )}

        {activeTab === 'leaderboard' && (
          <LeaderboardView
            leaderboard={leaderboard}
            userBadges={progress.badges}
            userXp={progress.xp}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-[#424855]/20 py-6 text-center text-xs text-gray-500 dark:text-[#a5abbb] space-y-2">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-[#6cb2ff] font-bold">Airport English Master</span>
            <span>•</span>
            <span>Curriculum by Diego Danner</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <button
              onClick={() => setIsCreditsModalOpen(true)}
              className="hover:text-[#6cb2ff] transition-colors"
            >
              Vocabulary Curriculum
            </button>
            <span>•</span>
            <span>Safe Travels & Bon Voyage!</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <UserProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        progress={progress}
        onUpdateProfile={updateProfile}
        onResetProgress={resetProgress}
      />

      <DiegoDannerCreditsModal
        isOpen={isCreditsModalOpen}
        onClose={() => setIsCreditsModalOpen(false)}
      />
    </div>
    </>
  );
}
