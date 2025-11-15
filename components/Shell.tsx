import React, { PropsWithChildren } from 'react';

// UX upgrade: Centralized Shell component for consistent page layout.
// FIX: Use PropsWithChildren for a more standard and robust way to type components that accept children, resolving a TypeScript error.
const Shell = ({ children }: PropsWithChildren) => {
  return (
    <div className="min-h-dvh text-[var(--text)] transition-all">
      <header className="sticky top-0 z-50 backdrop-blur bg-black/30 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <a href="/" className="font-semibold tracking-tight text-[var(--text)] text-lg">
            Provador Virtual IA
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-12 sm:py-16">{children}</main>
      <footer className="border-t border-white/10 mt-16">
        <div className="mx-auto max-w-7xl px-6 py-10 text-[var(--muted)] text-sm text-center">
          © {new Date().getFullYear()} Desenvolvido com a API do Gemini.
        </div>
      </footer>
    </div>
  );
};

export default Shell;