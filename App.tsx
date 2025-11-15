import React from 'react';
import Header from './components/Header';
import Shell from './components/Shell';
import TryOnExperience from './components/TryOnExperience';

const App: React.FC = () => {
  return (
    <Shell>
      <div className="w-full max-w-6xl mx-auto">
        <Header />
        <div className="transition-all duration-500 mt-12">
          <TryOnExperience />
        </div>
      </div>
    </Shell>
  );
};

export default App;