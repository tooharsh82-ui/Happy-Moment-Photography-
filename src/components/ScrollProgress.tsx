import { useEffect, useState } from 'react';

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div
      className="fixed top-2 right-1 bottom-2 w-1.5 z-50 pointer-events-none hidden sm:block"
      aria-hidden="true"
    >
      <div
        className="w-full rounded-full bg-[#7c3aed] shadow-[0_0_8px_rgba(124,58,237,0.65)] transition-[height] duration-75"
        style={{ height: `${Math.max(8, progress * 100)}%` }}
      />
    </div>
  );
}
