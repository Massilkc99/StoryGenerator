import React from 'react';
import StoryGenerator from './components/StoryGenerator';

const App: React.FC = () => {
  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-900 text-white p-4 sm:p-8">
      <div className="w-full max-w-3xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-3xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
            Générateur d'Histoires ✨
          </h1>
        </header>
        <main>
          <StoryGenerator />
        </main>
      </div>
    </div>
  );
};
export default App;