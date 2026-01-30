import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Radio, MessageCircle } from 'lucide-react';
import { SectionTransition } from '../components/Effects';
import { MilitaryCard, Button } from '../components/UI';
import { ORGANIZERS } from '../constants';

const Organizers: React.FC = () => {
  return (
    <SectionTransition>
      <div className="container mx-auto px-4 py-12">
        <h1 className="font-stencil text-5xl text-beige mb-16 text-center">ÉTAT-MAJOR</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
          {ORGANIZERS.map((org, index) => (
            <motion.div
              key={org.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <MilitaryCard className="h-full flex flex-col items-center text-center">
                 <div className="w-32 h-32 rounded-full border-4 border-steel bg-army-dark mb-6 flex items-center justify-center overflow-hidden relative">
                    <img src={`https://picsum.photos/seed/${org.id}/300`} className="w-full h-full object-cover grayscale opacity-80" alt={org.name} />
                    <div className="absolute inset-0 bg-radar/10 mix-blend-overlay"></div>
                 </div>
                 
                 <h3 className="font-stencil text-2xl text-beige mb-2">{org.name}</h3>
                 <div className="h-px w-16 bg-radar mb-4"></div>
                 <p className="font-mono text-radar text-sm uppercase tracking-widest">{org.role}</p>
                 
                 <div className="mt-6 flex gap-2">
                   {[1, 2, 3].map(i => (
                     <div key={i} className="w-8 h-2 bg-steel/50 rounded-sm"></div>
                   ))}
                 </div>
              </MilitaryCard>
            </motion.div>
          ))}
        </div>

        {/* Discord Section */}
        <div className="max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <MilitaryCard className="text-center p-8 md:p-12 border-t-4 border-t-radar relative overflow-hidden group">
               {/* Background Radar Effect */}
               <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                 <Radio className="w-96 h-96 animate-pulse" />
               </div>

               <div className="relative z-10 flex flex-col items-center">
                 <div className="bg-radar/10 p-4 rounded-full mb-6 border border-radar/30">
                    <MessageCircle className="w-12 h-12 text-radar" />
                 </div>
                 
                 <h2 className="font-stencil text-3xl md:text-4xl text-beige mb-2">CENTRE DE TRANSMISSIONS</h2>
                 <h3 className="font-mono text-xl text-radar mb-6 tracking-widest">RÉSEAU SÉCURISÉ : GAMECHANGE</h3>
                 
                 <p className="font-mono text-lg text-beige/80 mb-8 max-w-2xl mx-auto leading-relaxed">
                    Point de ralliement stratégique. C'est ici que sont publiés <span className="text-white font-bold">la Gazette Officielle</span>, les flashs infos du front et que se regroupent les effectifs.
                 </p>
                 
                 <Button 
                   onClick={() => window.open('https://discord.gg/43FQpAn6mN', '_blank')}
                   variant="alert"
                   className="mx-auto text-lg px-8 py-4"
                 >
                   REJOINDRE LE DISCORD
                 </Button>
               </div>
            </MilitaryCard>
          </motion.div>
        </div>

        <div className="text-center">
          <div className="inline-block p-8 border border-steel/30 bg-black/20 backdrop-blur-sm">
             <Shield className="w-16 h-16 text-white/20 mx-auto mb-4" />
             <h3 className="font-stencil text-3xl text-white/50 mb-2">GAMEFRAME</h3>
             <p className="font-mono text-sm text-white/30">SUPPORT GÉNÉRAL & INFRASTRUCTURE</p>
             <a href="https://gameframe.fr/" target="_blank" rel="noreferrer" className="inline-block mt-4 text-radar hover:underline font-mono text-xs">VISITER LE QG GAMEFRAME &rarr;</a>
          </div>
        </div>

      </div>
    </SectionTransition>
  );
};

export default Organizers;