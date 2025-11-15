import React from 'react';

// UX upgrade: Refactored header with improved typography and microcopy.
const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
        Seu Provador Virtual com IA
      </h1>
      <p className="mt-4 text-lg text-[var(--muted)] max-w-2xl mx-auto">
        {/* UX upgrade: Empathetic and direct microcopy */}
        Quer ver como um look ficaria em você? É simples.
        Basta subir sua foto, escolher um estilo e deixar nossa IA fazer o resto.
      </p>
    </header>
  );
};

export default Header;