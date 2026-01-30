import React from 'react';
import { motion } from 'framer-motion';
import { FileWarning, Database, Trophy, Medal, TrendingUp, Factory, Swords, Crosshair, Flag, Users, ChevronUp } from 'lucide-react';
import { Typewriter, SectionTransition } from '../components/Effects';
import { MilitaryCard } from '../components/UI';
import { HISTORY_EVENTS, MANAWAR_2023_RESULTS } from '../constants';

const Concept: React.FC = () => {
  
  const getIconsForTags = (tags: string[]) => {
    return tags.map((tag, i) => {
      let icon = null;
      let color = "";
      
      switch(tag) {
         case 'VICTORY': icon = <Trophy className="w-4 h-4" />; color = "text-yellow-500"; break;
         case 'SILVER': icon = <Medal className="w-4 h-4" />; color = "text-gray-300"; break;
         case 'BRONZE': icon = <Medal className="w-4 h-4" />; color = "text-amber-700"; break;
         case 'ALLIANCE': icon = <Users className="w-4 h-4" />; color = "text-blue-400"; break;
         case 'GROWTH': icon = <TrendingUp className="w-4 h-4" />; color = "text-radar"; break;
         case 'PRODUCTION': icon = <Factory className="w-4 h-4" />; color = "text-orange-400"; break;
         case 'AGGRESSIVE': case 'ATTACK': icon = <Swords className="w-4 h-4" />; color = "text-alert"; break;
         case 'WAR_TOTAL': case 'MILITARY': icon = <Crosshair className="w-4 h-4" />; color = "text-red-600"; break;
         case 'PEACE': icon = <Flag className="w-4 h-4" />; color = "text-white/70"; break;
         case 'HIGH_LEVEL': icon = <ChevronUp className="w-4 h-4" />; color = "text-yellow-300"; break;
         default: return null;
      }
      return <span key={i} className={`${color} title="tag"`}>{icon}</span>;
    });
  };

  return (
    <SectionTransition>
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="font-stencil text-5xl text-beige mb-4">BRIEFING MISSION</h1>
          <div className="h-1 w-24 bg-radar mx-auto mb-4"></div>
          <p className="font-mono text-beige/70">DOCUMENT #892-ALPHA // EYES ONLY</p>
        </div>

        {/* Section 1: Concept Protocol */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-20"
        >
           <MilitaryCard title="MANAWAR_PROTOCOL" className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="font-mono text-lg leading-relaxed mb-6 text-justify">
                  <Typewriter 
                    text="La Manawar est un évènement stratégique annuel organisé par Gameframe, en collaboration historique avec le BDE Mana. Les participants s’affrontent sur Call of War dans une campagne fermée où stratégie, diplomatie et maîtrise militaire sont essentielles." 
                    speed={15}
                  />
                </p>
                <div className="border-l-2 border-radar pl-4 my-6">
                  <p className="font-typewriter text-radar italic">
                    "Après trois éditions successives, la quatrième marquera la fin de cette tradition : la Last Stand Edition."
                  </p>
                </div>
              </div>
              <div className="bg-army-dark border border-steel/50 p-6 relative overflow-hidden group">
                 <div className="absolute inset-0 bg-radar/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                 <h3 className="font-stencil text-xl text-beige mb-4">L'ESPRIT MANAWAR</h3>
                 <ul className="space-y-3 font-mono text-sm text-beige/80">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-radar rounded-full"></span> Un mois de bataille intensive
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-radar rounded-full"></span> Alliances fragiles & trahisons inévitables
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-radar rounded-full"></span> Opérations nocturnes
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-radar rounded-full"></span> Un seul nom inscrit au Hall of Fame
                  </li>
                </ul>
              </div>
            </div>
          </MilitaryCard>
        </motion.div>

        {/* Section 2: Archives */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="relative"
        >
          <div className="flex items-end justify-between border-b border-steel pb-2 mb-8">
            <h2 className="font-stencil text-3xl text-beige">ARCHIVES OPÉRATIONNELLES</h2>
            <span className="font-mono text-xs text-steel">CLASSIFIED RECORDS</span>
          </div>
          
          <div className="space-y-16 relative">
            {/* Timeline Vertical Line */}
            <div className="hidden lg:block absolute left-8 top-0 bottom-0 w-[2px] bg-steel/30"></div>

            {HISTORY_EVENTS.map((event, index) => (
              <div key={index} className="relative lg:pl-20 group">
                {/* Dot */}
                <div className={`hidden lg:block absolute left-[29px] top-8 -translate-y-1/2 w-3 h-3 rounded-full border-2 z-10 bg-army-dark ${event.status === 'DATA_LOST' ? 'border-alert' : 'border-radar'}`}></div>
                
                <div className={`p-6 border ${event.status === 'DATA_LOST' ? 'border-alert/30 bg-alert/5' : 'border-radar/30 bg-army-dark/80'}`}>
                  
                  {/* Event Header */}
                  <div className="flex flex-col md:flex-row justify-between md:items-center mb-6">
                    <div>
                      <span className="font-stencil text-3xl text-beige block mb-1">{event.year}</span>
                      <h3 className="font-mono font-bold text-xl uppercase tracking-widest">{event.title}</h3>
                    </div>
                    <span className={`self-start md:self-center mt-2 md:mt-0 font-mono text-xs px-2 py-1 border ${event.status === 'DATA_LOST' ? 'border-alert text-alert' : 'border-radar text-radar'}`}>
                      {event.status}
                    </span>
                  </div>
                  
                  {/* Event Content - 2023 Special */}
                  {event.year === '2023' && event.status === 'ARCHIVED' ? (
                    <div className="mt-8 animate-in fade-in duration-700">
                      <div className="bg-black/20 p-4 mb-6 border-l-2 border-beige/30 font-serif italic text-beige/80">
                         "Les États du Nord de l’Amérique, dirigés par BlizzaR, ont remporté l’édition 2023 après une campagne stratégique exemplaire. Az2uP et Benjy_y complètent le podium avec des performances remarquables."
                      </div>

                      {/* Podium Top 3 */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                        {/* Rank 2 */}
                        <div className="order-2 md:order-1 flex flex-col justify-end">
                           <div className="border border-gray-400 bg-gradient-to-b from-gray-900 to-transparent p-4 text-center relative mt-8">
                              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-army-dark border border-gray-400 rounded-full p-2">
                                <Medal className="w-6 h-6 text-gray-300" />
                              </div>
                              <h4 className="font-stencil text-xl mt-4 text-gray-300">#2 {MANAWAR_2023_RESULTS[1].player}</h4>
                              <p className="font-mono text-xs text-beige/60 mb-2">{MANAWAR_2023_RESULTS[1].country}</p>
                              <div className="text-2xl font-bold font-mono text-white">{MANAWAR_2023_RESULTS[1].score} PTS</div>
                           </div>
                        </div>
                        
                        {/* Rank 1 */}
                        <div className="order-1 md:order-2">
                           <div className="border-2 border-yellow-500 bg-gradient-to-b from-yellow-900/20 to-transparent p-6 text-center relative shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-army-dark border-2 border-yellow-500 rounded-full p-3 shadow-[0_0_10px_#eab308]">
                                <Trophy className="w-8 h-8 text-yellow-500" />
                              </div>
                              <h4 className="font-stencil text-3xl mt-6 text-yellow-500">{MANAWAR_2023_RESULTS[0].player}</h4>
                              <p className="font-mono text-sm text-beige/80 mb-2 font-bold">{MANAWAR_2023_RESULTS[0].country}</p>
                              <div className="text-4xl font-bold font-mono text-white mb-2">{MANAWAR_2023_RESULTS[0].score} PTS</div>
                              <div className="flex justify-center gap-2 mt-2">{getIconsForTags(MANAWAR_2023_RESULTS[0].tags)}</div>
                           </div>
                        </div>

                        {/* Rank 3 */}
                        <div className="order-3 flex flex-col justify-end">
                           <div className="border border-amber-700 bg-gradient-to-b from-orange-900/20 to-transparent p-4 text-center relative mt-8">
                              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-army-dark border border-amber-700 rounded-full p-2">
                                <Medal className="w-6 h-6 text-amber-700" />
                              </div>
                              <h4 className="font-stencil text-xl mt-4 text-amber-700">#3 {MANAWAR_2023_RESULTS[2].player}</h4>
                              <p className="font-mono text-xs text-beige/60 mb-2">{MANAWAR_2023_RESULTS[2].country}</p>
                              <div className="text-2xl font-bold font-mono text-white">{MANAWAR_2023_RESULTS[2].score} PTS</div>
                           </div>
                        </div>
                      </div>

                      {/* Rest of the leaderboard */}
                      <div className="overflow-x-auto">
                        <table className="w-full text-left font-mono text-sm border-collapse">
                          <thead>
                            <tr className="border-b border-steel/50 text-steel">
                              <th className="p-3 uppercase">Rang</th>
                              <th className="p-3 uppercase">Soldat</th>
                              <th className="p-3 uppercase">Nation</th>
                              <th className="p-3 uppercase text-right">Score</th>
                              <th className="p-3 uppercase text-center">Statut</th>
                              <th className="p-3 uppercase hidden md:table-cell">Rapport</th>
                            </tr>
                          </thead>
                          <tbody>
                            {MANAWAR_2023_RESULTS.slice(3).map((result) => (
                              <tr key={result.rank} className="border-b border-steel/10 hover:bg-white/5 transition-colors">
                                <td className="p-3 font-bold text-steel">#{result.rank}</td>
                                <td className="p-3 font-bold text-beige">{result.player}</td>
                                <td className="p-3 text-beige/70">{result.country}</td>
                                <td className="p-3 text-right font-bold">{result.score}</td>
                                <td className="p-3">
                                  <div className="flex items-center justify-center gap-2">
                                    {getIconsForTags(result.tags)}
                                  </div>
                                </td>
                                <td className="p-3 text-xs text-steel italic hidden md:table-cell max-w-[200px] truncate" title={result.comment}>
                                  {result.comment}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 text-alert font-mono text-sm mt-2 opacity-80 min-h-[100px] justify-center">
                      <FileWarning className="w-6 h-6 animate-pulse" />
                      <span className="glitch-text">ERROR 404 — ARCHIVES COMPROMISES</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionTransition>
  );
};

export default Concept;