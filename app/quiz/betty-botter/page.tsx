'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';
import Navbar from '@/components/Navbar';
import { useAuthAction } from '@/hooks/useAuthAction';
import AuthModal from '@/components/AuthModal';

export default function BettyBotterLabPage() {
  const { showAuthModal, setShowAuthModal } = useAuthAction();
  const { resolvedTheme } = useTheme();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const sendTheme = () => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'danner-theme', theme: resolvedTheme === 'dark' ? 'dark' : 'light' },
      window.location.origin,
    );
  };

  useEffect(() => { sendTheme(); }, [resolvedTheme]);

  return (
    <div className="min-h-screen bg-white dark:bg-[#080e1a] transition-colors duration-300">
      <Navbar />
      <div className="pt-16 w-full" style={{ height: '100dvh' }}>
        <iframe
          ref={iframeRef}
          onLoad={sendTheme}
          src="/betty-botter.html?v=6"
          className="w-full h-full border-none block"
          title="Betty Botter Lab"
          allow="microphone; camera; display-capture; autoplay"
        />
      </div>
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  );
}
