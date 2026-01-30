import React, { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, ShieldAlert, Swords } from 'lucide-react';
import { SectionTransition } from '../components/Effects';
import { MilitaryCard, Stamp, Button } from '../components/UI';
import { MOCK_PLAYERS } from '../constants';
import { Player } from '../types';

const TOTAL_SLOTS = 30;

const Players: React.FC = () => {
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Fill array to exactly TOTAL_SLOTS
  const allSlots = Array.from({ length: TOTAL_SLOTS }, (_, i) => {
    return MOCK_PLAYERS[i] || null;
  });

  const handleMouseEnterCard = (player: Player) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    // Add a small delay to avoid accidental triggering when moving mouse across grid
    hoverTimeoutRef.current = setTimeout(() => {
      setSelectedPlayer(player);
    }, 200);
  };

  const handleMouseLeaveCard = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
  };

  const handleMouseLeaveModal = () => {
    setSelectedPlayer(null);
  };

  return (
    <SectionTransition>
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-end mb-12 border-b border-steel pb-4">
          <div>
            <h1 className="font-stencil text-4xl text-beige mb-2">EFFECTIFS ENRÔLÉS</h1>
            <p className="font-mono text-sm text-radar">CAPACITÉ DU BATAILLON : 30 UNITÉS</p>
          </div>
          <div className="font-typewriter text-4xl text-beige/50 hidden md:block">
             {String(MOCK_PLAYERS.length).padStart(2, '0')} / {TOTAL_SLOTS}
          </div>
        </div>

        {/* GRID LAYOUT */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16 relative z-10">
          {allSlots.map((player, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onMouseEnter={() => player && handleMouseEnterCard(player)}
              onMouseLeave={handleMouseLeaveCard}
              className={`h-[280px] ${player ? 'cursor-pointer hover:scale-[1.02] transition-transform' : ''}`}
            >
              {player ? (
                // FILLED SLOT
                <MilitaryCard className="h-full bg-[#e8e0cc] text-army-dark flex flex-col justify-between group relative overflow-hidden">
                  <div className="absolute inset-0 bg-paper-pattern opacity-50 mix-blend-multiply pointer-events-none"></div>
                  
                  {/* Basic Info */}
                  <div className="relative z-10 text-center mt-4">
                     <div className="w-20 h-20 bg-gray-300 mx-auto mb-4 border-2 border-white shadow-sm overflow-hidden grayscale contrast-125 sepia">
                         <img 
                           src={player.photoUrl || `https://picsum.photos/seed/${player.id}/200`} 
                           alt="Soldat" 
                           className="w-full h-full object-cover mix-blend-multiply" 
                         />
                     </div>
                     <h3 className="font-stencil text-xl uppercase leading-none mb-1">{player.lastName}</h3>
                     <h3 className="font-typewriter text-sm uppercase mb-4">{player.firstName}</h3>
                     
                     <div className="w-full h-px bg-army-dark/20 mb-4"></div>

                     <div className="space-y-1 font-mono text-sm">
                        <div className="flex justify-between px-4">
                           <span className="font-bold">NIVEAU:</span>
                           <span>{player.level}</span>
                        </div>
                        <div className="flex justify-between px-4">
                           <span className="font-bold">GRADE:</span>
                           <span className="uppercase">{player.rank}</span>
                        </div>
                     </div>
                  </div>

                  {/* Footer Text */}
                  <div className="relative z-10 text-center pb-2">
                     <p className="font-mono text-[10px] text-army-dark/50">SURVOLER POUR OUVRIR LE DOSSIER</p>
                  </div>

                  <Stamp text={player.status} variant="approved" />
                </MilitaryCard>
              ) : (
                // EMPTY SLOT
                <div className="h-full border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-white/10 hover:border-white/20 hover:text-white/20 transition-colors bg-black/20">
                   <User className="w-12 h-12 mb-2" />
                   <span className="font-stencil text-xl">VACANT</span>
                   <span className="font-mono text-xs">SLOT {String(index + 1).padStart(2, '0')}</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* CALL TO ACTION LINK */}
        <div className="flex justify-center mb-12">
          <Button 
            onClick={() => window.open('https://www.callofwar.com/', '_blank')}
            className="w-full md:w-auto px-12 py-6 text-xl animate-pulse hover:animate-none"
            variant="alert"
          >
            <Swords className="inline w-6 h-6 mr-3" />
            REJOINDRE LE FRONT
          </Button>
        </div>

        {/* MODAL / DOSSIER DETAIL - PORTALIZED */}
        {createPortal(
          <AnimatePresence>
            {selectedPlayer && (
              <motion.div 
                key="player-dossier-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                onClick={() => setSelectedPlayer(null)}
              >
                <motion.div 
                  initial={{ scale: 0.95, y: 10 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.95, y: 10 }}
                  onClick={(e) => e.stopPropagation()}
                  onMouseLeave={handleMouseLeaveModal}
                  className="w-full max-w-4xl bg-paper-pattern bg-[#f0f0f0] text-black shadow-2xl relative overflow-hidden flex flex-col max-h-[95vh] pointer-events-auto"
                >
                  {/* File Header */}
                  <div className="bg-[#d1c8b0] h-12 w-full border-b-2 border-[#b0a890] flex items-center px-6 justify-between shrink-0">
                     <div className="flex items-center gap-4">
                        <span className="font-stencil text-xl text-army-dark tracking-widest">DOSSIER #24-{selectedPlayer.id}</span>
                        <span className="hidden md:inline-block bg-alert/20 text-alert border border-alert px-2 py-0.5 text-xs font-bold uppercase rounded">Top Secret</span>
                     </div>
                     <button onClick={() => setSelectedPlayer(null)} className="text-army-dark hover:text-alert p-2">
                       <X className="w-6 h-6" />
                     </button>
                  </div>

                  {/* Content Container */}
                  <div className="overflow-y-auto p-6 md:p-10">
                     <div className="relative border-4 border-double border-gray-300 p-6 md:p-8 bg-white/50">
                        
                        {/* Watermark */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none overflow-hidden">
                          <span className="font-stencil text-[15vw] -rotate-45 whitespace-nowrap">CLASSIFIED</span>
                        </div>

                        {/* Header Section */}
                        <div className="flex flex-col md:flex-row gap-8 mb-8 border-b-2 border-black/10 pb-8">
                           {/* Photo */}
                           <div className="shrink-0 flex justify-center md:justify-start">
                              <div className="w-40 h-48 bg-gray-200 border-4 border-white shadow-lg relative">
                                 <img 
                                   src={selectedPlayer.photoUrl || `https://picsum.photos/seed/${selectedPlayer.id}/400`} 
                                   alt="ID" 
                                   className="w-full h-full object-cover grayscale contrast-125 sepia" 
                                 />
                                 <div className="absolute -bottom-3 -right-3">
                                    <Stamp text={selectedPlayer.status} variant="approved" />
                                 </div>
                              </div>
                           </div>
                           
                           {/* Primary Info */}
                           <div className="flex-grow space-y-4 pt-2">
                              <div>
                                 <h2 className="font-typewriter text-4xl font-bold uppercase">{selectedPlayer.firstName} {selectedPlayer.lastName}</h2>
                                 <p className="font-mono text-gray-500 uppercase tracking-widest text-lg">{selectedPlayer.campus} - {selectedPlayer.rank}</p>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 bg-black/5 p-4 border border-black/10">
                                 <div>
                                    <span className="text-xs font-bold text-gray-500 uppercase block">Pseudo Opérationnel</span>
                                    <div className="flex items-center gap-2 mt-1">
                                      <span className="font-typewriter text-xl font-bold bg-black text-transparent select-none px-2 shadow-inner">CLASSIFIÉ</span>
                                      <ShieldAlert className="w-4 h-4 text-alert animate-pulse" />
                                    </div>
                                 </div>
                                 <div>
                                    <span className="text-xs font-bold text-gray-500 uppercase block">Niveau d'accréditation</span>
                                    <span className="font-typewriter text-xl font-bold">LVL {selectedPlayer.level}</span>
                                 </div>
                              </div>
                           </div>
                        </div>

                        {/* Body Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                           
                           {/* Left Column */}
                           <div className="space-y-6">
                              <div>
                                 <h3 className="font-stencil text-xl border-b border-black/20 pb-2 mb-3">PROFIL TACTIQUE</h3>
                                 <div className="space-y-4">
                                    <div className="flex justify-between items-center border-b border-dashed border-gray-300 pb-2">
                                       <span className="font-mono text-sm text-gray-600 uppercase">Style de jeu</span>
                                       <span className="font-bold font-typewriter bg-yellow-100 px-2 border border-yellow-200">{selectedPlayer.playstyle}</span>
                                    </div>
                                    <div className="flex justify-between items-center border-b border-dashed border-gray-300 pb-2">
                                       <span className="font-mono text-sm text-gray-600 uppercase">Expérience Antérieure</span>
                                       <span className={`font-bold font-typewriter ${selectedPlayer.hasExperience ? 'text-green-700' : 'text-gray-500'}`}>
                                         {selectedPlayer.hasExperience ? "VÉTÉRAN CONFIRMÉ" : "NOUVELLE RECRUE"}
                                       </span>
                                    </div>
                                 </div>
                              </div>

                              <div className="bg-gray-100 p-4 border border-gray-200 relative mt-4">
                                 <span className="absolute -top-3 left-4 bg-white px-2 text-xs font-bold text-gray-500 uppercase">Phrase de commandement</span>
                                 <p className="font-typewriter text-lg text-center italic text-gray-800">
                                   "{selectedPlayer.quote}"
                                 </p>
                              </div>
                           </div>

                           {/* Right Column */}
                           <div className="space-y-6">
                              <div>
                                 <h3 className="font-stencil text-xl border-b border-black/20 pb-2 mb-3">LETTRE DE MOTIVATION</h3>
                                 <div className="font-typewriter text-sm leading-relaxed text-justify bg-[url('https://www.transparenttextures.com/patterns/lined-paper.png')] p-4 border border-gray-200 min-h-[150px]">
                                    "{selectedPlayer.motivation}"
                                 </div>
                              </div>
                           </div>

                        </div>
                        
                        {/* Footer */}
                        <div className="mt-8 pt-4 border-t-2 border-black/10 flex justify-between items-end">
                           <div className="text-[10px] font-mono text-gray-400">
                              MANAWAR INTELLIGENCE SERVICE<br/>
                              FORM 892-B // REVISED 2024
                           </div>
                           <div className="font-stencil text-3xl text-gray-300 select-none">
                              CONFIDENTIAL
                           </div>
                        </div>

                     </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
      </div>
    </SectionTransition>
  );
};

export default Players;