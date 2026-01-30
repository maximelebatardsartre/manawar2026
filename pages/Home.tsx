import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertTriangle, Timer } from 'lucide-react';
import { Radar, GlitchText, SectionTransition } from '../components/Effects';
import { Button } from '../components/UI';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <SectionTransition>
      <div className="relative min-h-[calc(100vh-64px)] flex flex-col items-center justify-center p-4 pb-32 overflow-hidden">
        
        {/* Alert Banner */}
        <div className="w-full max-w-4xl bg-alert/20 border-l-4 border-alert p-4 mb-8 flex items-start gap-4 backdrop-blur-sm">
          <AlertTriangle className="text-alert shrink-0 w-6 h-6 mt-1 animate-pulse" />
          <div className="font-mono text-beige/90 text-sm md:text-base">
            <strong className="block text-alert tracking-widest mb-1">ALERTE OPÉRATIONNELLE :</strong>
            L’évènement Manawar revient pour une quatrième et dernière édition. Format final déterminé par vote.
            <br />
            <span className="text-radar mt-2 block">Frais d'inscription : 5 € // Lancement : TBA</span>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-5xl">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            className="mb-6"
          >
            <h2 className="text-radar font-mono tracking-[0.5em] text-sm md:text-xl mb-2">TOP SECRET // CLEARANCE LEVEL 5</h2>
            <GlitchText text="OPÉRATION MANAWAR" as="h1" className="font-stencil text-5xl md:text-7xl lg:text-9xl text-beige mb-2" />
            <div className="bg-beige text-army-dark font-black font-stencil text-2xl md:text-4xl inline-block px-4 py-1 transform -skew-x-12">
              LAST STAND EDITION
            </div>
          </motion.div>

          <p className="font-mono text-beige/80 text-lg md:text-2xl mb-16 max-w-2xl mx-auto border-t border-b border-steel/30 py-4">
            La dernière bataille. 20 étudiants. Un seul vainqueur.
          </p>

          <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
            <Button onClick={() => navigate('/register')} className="w-full md:w-auto min-w-[240px] py-4 text-xl">
              REJOINDRE L'OPÉRATION
            </Button>
            <Button variant="secondary" onClick={() => navigate('/concept')} className="w-full md:w-auto min-w-[240px] py-4 text-xl">
              BRIEFING MISSION
            </Button>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute right-[-100px] top-1/4 opacity-30 pointer-events-none hidden lg:block">
           <Radar className="w-96 h-96" />
        </div>
        
        {/* Timer Placeholder */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 font-mono text-steel text-sm border border-steel px-4 py-2 rounded bg-army-dark shadow-lg">
          <Timer className="w-4 h-4" />
          <span>DÉBUT DE L'OPÉRATION DANS : TBA</span>
        </div>
      </div>
    </SectionTransition>
  );
};

export default Home;