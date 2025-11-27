import React, { useState, useEffect } from 'react';
import { Venture } from './types';
import { generateChainsawHero, generatePodcastLogo } from './services/geminiService';
import { VentureCard } from './components/VentureCard';

// Referenced logos corresponding to the user's uploaded files.
// Ensure these files exist in your public directory.
const CINEMA_IRL_LOGO = "./cinema-irl-logo.png"; 
const JOURNAL_DOODLES_LOGO = "./journal-doodles-logo.png";
const ESSENTIAL_GEMINI_LOGO = "./essential-gemini-logo.png";

const App: React.FC = () => {
  const [heroImage, setHeroImage] = useState<string | null>(null);
  const [podcastLogo, setPodcastLogo] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(true);
  const [apiKeyAvailable, setApiKeyAvailable] = useState<boolean>(!!process.env.API_KEY);

  const ventures: Venture[] = [
    {
      id: 'podcast',
      name: 'Podcast Plus Plus',
      url: 'https://PodcastPlusPlus.com',
      description: 'A premium podcast hosting platform built for creators who want more control.',
      logoUrl: podcastLogo || 'https://placehold.co/400x400/1e293b/FFF?text=P++', // Fallback
      isGenerated: true,
      themeColor: 'bg-indigo-500'
    },
    {
      id: 'cinema',
      name: 'Cinema IRL',
      url: 'https://CinemaIRL.com',
      description: 'The movie podcast that brings the theater experience to your ears.',
      logoUrl: CINEMA_IRL_LOGO, // User provided
      themeColor: 'bg-red-500'
    },
    {
      id: 'journal',
      name: 'Journal Doodles',
      url: 'https://JournalDoodles.com',
      description: 'Unlock your potential through life coaching and directed doodling.',
      logoUrl: JOURNAL_DOODLES_LOGO, // User provided
      themeColor: 'bg-pink-500'
    },
    {
      id: 'gemini',
      name: 'Essential Gemini',
      url: 'https://EssentialGemini.com',
      description: 'A lifestyle brand catering to Geminis and the people who love them.',
      logoUrl: ESSENTIAL_GEMINI_LOGO, // User provided
      themeColor: 'bg-amber-500'
    }
  ];

  useEffect(() => {
    const loadAssets = async () => {
      if (!process.env.API_KEY) {
        setIsGenerating(false);
        return;
      }

      setIsGenerating(true);
      
      // Execute generations in parallel
      const [hero, podcast] = await Promise.all([
        generateChainsawHero(),
        generatePodcastLogo()
      ]);

      if (hero) setHeroImage(hero);
      if (podcast) setPodcastLogo(podcast);
      
      setIsGenerating(false);
    };

    loadAssets();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="w-full py-6 px-8 flex justify-between items-center absolute top-0 left-0 z-20 bg-gradient-to-b from-black/80 to-transparent">
        <div className="text-xl md:text-2xl font-serif font-bold tracking-widest text-white border-2 border-white px-4 py-1">
          CHAINSAW ENTERPRISES
        </div>
        <div className="hidden md:flex gap-6 text-sm font-semibold tracking-wide text-slate-300">
          <a href="#ventures" className="hover:text-chainsaw-accent transition-colors">VENTURES</a>
          <a href="#about" className="hover:text-chainsaw-accent transition-colors">ABOUT</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative w-full h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden bg-chainsaw-light">
        {heroImage ? (
           <div 
             className="absolute inset-0 bg-cover bg-center z-0 transition-opacity duration-1000 ease-in-out"
             style={{ backgroundImage: `url(${heroImage})` }}
           />
        ) : (
          <div className="absolute inset-0 z-0 bg-slate-900 flex items-center justify-center">
            {apiKeyAvailable && isGenerating ? (
               <div className="text-center">
                 <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-chainsaw-accent mx-auto mb-4"></div>
                 <p className="text-slate-400 animate-pulse">Summoning the Board of Directors...</p>
               </div>
            ) : (
               // Fallback if no API key or generation failed - Abstract shapes
               <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black"></div>
            )}
          </div>
        )}
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 z-10"></div>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-4xl px-4 mt-16">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 drop-shadow-2xl">
            Business. <span className="text-chainsaw-accent">Evolution.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
            An umbrella corporation run by a husband and wife team, dedicated to cutting through the noise in media, lifestyle, and coaching.
          </p>
          <div className="mt-10">
            <a href="#ventures" className="bg-chainsaw-accent text-chainsaw-dark px-8 py-3 font-bold tracking-wider hover:bg-white hover:text-black transition-all duration-300 shadow-lg shadow-chainsaw-accent/20">
              EXPLORE OUR VENTURES
            </a>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="py-20 bg-chainsaw-dark px-4 border-b border-slate-800">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-serif font-bold text-white mb-8">Who We Are</h2>
          <p className="text-slate-400 text-lg leading-loose">
            Chainsaw Enterprises is the creative engine for our diverse business interests. 
            From hosting the next generation of podcasts to providing life coaching with a creative twist, 
            and celebrating the Gemini lifestyle, we bring passion and professionalism to everything we build. 
            (And yes, we still like dinosaurs in suits.)
          </p>
        </div>
      </section>

      {/* Ventures Grid */}
      <section id="ventures" className="py-24 bg-slate-900 px-4 relative">
         {/* Background decoration */}
         <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-5 pointer-events-none">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-chainsaw-accent rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 right-0 w-64 h-64 bg-purple-600 rounded-full blur-3xl"></div>
         </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-white">Our Portfolio</h2>
            <div className="w-24 h-1 bg-chainsaw-accent mx-auto mt-4"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ventures.map((venture) => (
              <VentureCard 
                key={venture.id} 
                venture={{
                    ...venture,
                    // If we have a generated logo for podcast, use it, otherwise fall back to what was in the initial state
                    logoUrl: venture.id === 'podcast' && podcastLogo ? podcastLogo : venture.logoUrl
                }} 
                isLoading={isGenerating} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 px-4 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <div className="mb-4 md:mb-0">
            <span className="font-serif text-slate-300 text-lg font-bold tracking-widest mr-2">CHAINSAW ENTERPRISES</span>
            &copy; {new Date().getFullYear()}
          </div>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">Contact</span>
            <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;