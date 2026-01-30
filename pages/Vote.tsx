import React from 'react';
import { SectionTransition, Radar } from '../components/Effects';
import { Button } from '../components/UI';
import { ExternalLink } from 'lucide-react';

const Vote: React.FC = () => {
  return (
    <SectionTransition>
      <div className="container mx-auto px-4 py-12 flex flex-col items-center">
        
        <div className="text-center max-w-3xl mb-12">
          <h1 className="font-stencil text-4xl text-beige mb-4">CHOISISSEZ LE THÉÂTRE D'OPÉRATIONS</h1>
          <p className="font-mono text-lg text-beige/70">
            Votre vote déterminera si l’Opération Last Stand sera ouverte à tous ou réservée aux soldats vétérans.
          </p>
        </div>

        <div className="w-full max-w-4xl relative min-h-[600px] bg-army-dark border border-steel p-2 shadow-2xl">
          {/* Decorative Radar in BG */}
          <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none overflow-hidden">
            <Radar className="w-[500px] h-[500px]" />
          </div>

          <div className="relative z-10 w-full h-full bg-white/5 backdrop-blur-sm border border-steel flex flex-col items-center justify-center p-8 min-h-[400px]">
             {/* Iframes can be tricky with permissions/styling in previews, but this is the request */}
             <div className="w-full h-[600px] bg-white rounded-sm overflow-hidden relative">
                <iframe 
                  src="https://strawpoll.com/embed/Qrgewra0Oyp" 
                  style={{width: '100%', height: '100%', border: 'none'}}
                  title="Manawar Vote"
                >
                  Chargement du module de vote...
                </iframe>
             </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4">
           <p className="font-mono text-sm text-radar animate-pulse">
             RÉSULTAT FINAL ANNONCÉ SUR DISCORD
           </p>
           <a href="https://strawpoll.com/Qrgewra0Oyp" target="_blank" rel="noreferrer">
             <Button variant="secondary" className="text-sm">
               OUVRIR DANS UNE NOUVELLE FENÊTRE <ExternalLink className="inline w-4 h-4 ml-2" />
             </Button>
           </a>
        </div>

      </div>
    </SectionTransition>
  );
};

export default Vote;