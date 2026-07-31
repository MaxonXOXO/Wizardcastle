import React from 'react';
import { useGameStore } from './state/useGameStore';
import { InvitationModal } from './components/ui/InvitationModal';
import { SceneCanvas } from './components/canvas/SceneCanvas';
import { HUD } from './components/ui/HUD';
import { NoteModal } from './components/ui/NoteModal';
import { ScrapbookModal } from './components/ui/ScrapbookModal';
import { BirthdayLetterModal } from './components/ui/BirthdayLetterModal';
import { PauseMenuModal } from './components/ui/PauseMenuModal';
import { EndCredits } from './components/ui/EndCredits';

export const App: React.FC = () => {
  const currentZone = useGameStore((state) => state.currentZone);

  return (
    <div className="w-full h-screen bg-[#090a0f] text-stone-100 select-none overflow-hidden font-sans">
      {/* Opening Invitation Launcher */}
      {currentZone === 'INVITATION' && <InvitationModal />}

      {/* 3D R3F Game World */}
      {currentZone !== 'INVITATION' && currentZone !== 'END_CREDITS' && (
        <>
          <SceneCanvas />
          <HUD />
        </>
      )}

      {/* UI Modals */}
      <NoteModal />
      <ScrapbookModal />
      <BirthdayLetterModal />
      <PauseMenuModal />
      <EndCredits />
    </div>
  );
};

export default App;
