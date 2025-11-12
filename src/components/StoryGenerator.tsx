import React, { useState, useCallback } from 'react';
import { generateStory } from '../services/geminiService';

const StoryGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState<string>("");
  const [story, setStory] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setStory("");

    try {
      const generatedStory = await generateStory(prompt);
      setStory(generatedStory);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Une erreur inconnue est survenue.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [prompt, isLoading]);

  return (
    <div className="w-full p-6 bg-gray-800 border border-gray-700 rounded-2xl shadow-xl space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="storyPrompt" className="block mb-2 text-lg font-medium text-gray-300">
            Votre idée d'histoire :
          </label>
          <textarea
            id="storyPrompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ex: Un robot jardinier qui tombe amoureux d'une fleur..."
            className="w-full h-36 p-4 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
            disabled={isLoading}
          />
        </div>
        <button
          type="submit"
          className="w-full px-6 py-3 font-semibold text-lg text-white bg-indigo-600 rounded-lg shadow-md hover:bg-indigo-700 disabled:opacity-50"
          disabled={isLoading || !prompt.trim()}
        >
          {isLoading ? "Génération en cours..." : "Générer l'histoire"}
        </button>
      </form>

      {error && (
        <div className="p-4 text-red-300 bg-red-900/50 border border-red-700 rounded-lg" role="alert">
          <strong className="font-bold">Erreur : </strong>
          <span>{error}</span>
        </div>
      )}

      {story && (
        <div className="pt-6 border-t border-gray-700">
          <h2 className="mb-4 text-2xl font-semibold text-indigo-300">Votre Histoire :</h2>
          <div className="p-4 bg-gray-900 rounded-lg">
            <p className="text-gray-200 leading-relaxed whitespace-pre-wrap">{story}</p>
          </div>
        </div>
      )}
    </div>
  );
};
export default StoryGenerator;