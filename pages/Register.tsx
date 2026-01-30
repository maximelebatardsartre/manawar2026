import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clipboard, Check, Send, ChevronRight, ChevronLeft, Terminal, ShieldAlert, Fingerprint } from 'lucide-react';
import { SectionTransition, GlitchText, Typewriter } from '../components/Effects';
import { Button, MilitaryCard, Stamp } from '../components/UI';

interface RecruitmentForm {
  fullName: string;
  campus: string;
  photoUrl: string;
  cowPseudo: string;
  cowLevel: string;
  cowRank: string;
  motivation: string;
  quote: string;
  playstyle: string;
  hasExperience: string;
  acceptedRules: boolean;
}

const INITIAL_DATA: RecruitmentForm = {
  fullName: '',
  campus: '',
  photoUrl: '',
  cowPseudo: '',
  cowLevel: '',
  cowRank: '',
  motivation: '',
  quote: '',
  playstyle: 'Opportuniste',
  hasExperience: 'non',
  acceptedRules: false,
};

const PLAYSTYLES = [
  "Agressif",
  "Défensif",
  "Diplomate",
  "Industriel",
  "Opportuniste",
  "Tout terrain"
];

const Register: React.FC = () => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<RecruitmentForm>(INITIAL_DATA);
  const [isCopied, setIsCopied] = useState(false);
  
  // Scroll to top on step change
  const topRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [step]);

  const updateField = (field: keyof RecruitmentForm, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const generateDossier = () => {
    return `=============================
   DOSSIER D’ENRÔLEMENT
   MANAWAR : LAST STAND
=============================

Nom complet : ${formData.fullName}
Promo / Campus : ${formData.campus}
Photo ID (Lien) : ${formData.photoUrl}

Pseudo Call of War : ${formData.cowPseudo}
Niveau du compte : ${formData.cowLevel}
Grade Call of War : ${formData.cowRank}

Motivation :
${formData.motivation}

Phrase de commandement :
${formData.quote}

Style de jeu déclaré :
${formData.playstyle}

Participation aux anciennes Manawar :
${formData.hasExperience === 'oui' ? 'OUI' : 'NON'}

Engagement à respecter le règlement :
OUI - Certifié par le soldat`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateDossier());
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
  };

  const renderStepContent = () => {
    switch (step) {
      case 0: // Identification
        return (
          <div className="space-y-6">
            <div className="border-l-2 border-radar pl-4">
              <h3 className="font-stencil text-2xl text-beige mb-2">IDENTIFICATION DU SOLDAT</h3>
              <p className="font-mono text-sm text-radar/80">Veuillez décliner votre véritable identité civile.</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block font-mono text-xs text-beige mb-1">NOM COMPLET (Prénom + Nom)</label>
                <input 
                  type="text" 
                  value={formData.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  className="w-full bg-black/30 border border-steel focus:border-radar text-radar font-typewriter p-3 outline-none transition-colors"
                  placeholder="Ex: Jean Dupont"
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-beige mb-1">PROMO / CAMPUS</label>
                <input 
                  type="text" 
                  value={formData.campus}
                  onChange={(e) => updateField('campus', e.target.value)}
                  className="w-full bg-black/30 border border-steel focus:border-radar text-radar font-typewriter p-3 outline-none transition-colors"
                  placeholder="Ex: Paris - Promo 2025"
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-beige mb-1">LIEN PHOTO DE PROFIL (URL)</label>
                <input 
                  type="url" 
                  value={formData.photoUrl}
                  onChange={(e) => updateField('photoUrl', e.target.value)}
                  className="w-full bg-black/30 border border-steel focus:border-radar text-radar font-typewriter p-3 outline-none transition-colors"
                  placeholder="https://i.imgur.com/..."
                />
                <p className="font-mono text-[10px] text-steel mt-1">Lien direct vers l'image. Sera utilisée pour votre dossier soldat.</p>
              </div>
            </div>
          </div>
        );
      case 1: // Service Record
        return (
          <div className="space-y-6">
            <div className="border-l-2 border-radar pl-4">
              <h3 className="font-stencil text-2xl text-beige mb-2">ÉTAT DE SERVICE</h3>
              <p className="font-mono text-sm text-radar/80">Informations relatives à votre profil Call of War.</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block font-mono text-xs text-beige mb-1">PSEUDO CALL OF WAR</label>
                <input 
                  type="text" 
                  value={formData.cowPseudo}
                  onChange={(e) => updateField('cowPseudo', e.target.value)}
                  className="w-full bg-black/30 border border-steel focus:border-radar text-radar font-typewriter p-3 outline-none transition-colors"
                  placeholder="Votre pseudo exact in-game"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs text-beige mb-1">NIVEAU DU COMPTE</label>
                  <input 
                    type="number" 
                    value={formData.cowLevel}
                    onChange={(e) => updateField('cowLevel', e.target.value)}
                    className="w-full bg-black/30 border border-steel focus:border-radar text-radar font-typewriter p-3 outline-none transition-colors"
                    placeholder="Ex: 45"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-beige mb-1">GRADE ACTUEL</label>
                  <input 
                    type="text" 
                    value={formData.cowRank}
                    onChange={(e) => updateField('cowRank', e.target.value)}
                    className="w-full bg-black/30 border border-steel focus:border-radar text-radar font-typewriter p-3 outline-none transition-colors"
                    placeholder="Ex: Sous-Lieutenant"
                  />
                </div>
              </div>
            </div>
          </div>
        );
      case 2: // Psych Profile
        return (
          <div className="space-y-6">
            <div className="border-l-2 border-radar pl-4">
              <h3 className="font-stencil text-2xl text-beige mb-2">PROFIL PSYCHOLOGIQUE</h3>
              <p className="font-mono text-sm text-radar/80">Vos motivations pour cette opération.</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block font-mono text-xs text-beige mb-1">MOTIVATION (5 lignes max)</label>
                <textarea 
                  value={formData.motivation}
                  onChange={(e) => updateField('motivation', e.target.value)}
                  rows={4}
                  className="w-full bg-black/30 border border-steel focus:border-radar text-radar font-typewriter p-3 outline-none transition-colors resize-none"
                  placeholder="Pourquoi voulez-vous rejoindre la Last Stand ?"
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-beige mb-1">PHRASE CULTE DE COMMANDEMENT</label>
                <input 
                  type="text" 
                  value={formData.quote}
                  onChange={(e) => updateField('quote', e.target.value)}
                  className="w-full bg-black/30 border border-steel focus:border-radar text-radar font-typewriter p-3 outline-none transition-colors"
                  placeholder='"La victoire ou la mort..."'
                />
              </div>
            </div>
          </div>
        );
      case 3: // Tactical Profile
        return (
          <div className="space-y-6">
            <div className="border-l-2 border-radar pl-4">
              <h3 className="font-stencil text-2xl text-beige mb-2">PROFIL TACTIQUE</h3>
              <p className="font-mono text-sm text-radar/80">Évaluation des capacités stratégiques.</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block font-mono text-xs text-beige mb-1">STYLE DE JEU</label>
                <div className="grid grid-cols-2 gap-2">
                  {PLAYSTYLES.map((style) => (
                    <button
                      key={style}
                      onClick={() => updateField('playstyle', style)}
                      className={`font-mono text-sm p-3 border text-left transition-all ${
                        formData.playstyle === style 
                          ? 'border-radar bg-radar/20 text-radar' 
                          : 'border-steel bg-black/30 text-steel hover:border-beige'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="mt-6">
                <label className="block font-mono text-xs text-beige mb-2">AVEZ-VOUS DÉJÀ PARTICIPÉ À UNE MANAWAR ?</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <div className={`w-4 h-4 border flex items-center justify-center ${formData.hasExperience === 'oui' ? 'border-radar bg-radar' : 'border-steel'}`}>
                      {formData.hasExperience === 'oui' && <Check className="w-3 h-3 text-black" />}
                    </div>
                    <input 
                      type="radio" 
                      name="exp" 
                      value="oui" 
                      className="hidden" 
                      onChange={() => updateField('hasExperience', 'oui')}
                    />
                    <span className={`font-mono ${formData.hasExperience === 'oui' ? 'text-radar' : 'text-steel group-hover:text-beige'}`}>OUI, Négatif</span>
                  </label>
                  
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <div className={`w-4 h-4 border flex items-center justify-center ${formData.hasExperience === 'non' ? 'border-radar bg-radar' : 'border-steel'}`}>
                      {formData.hasExperience === 'non' && <Check className="w-3 h-3 text-black" />}
                    </div>
                    <input 
                      type="radio" 
                      name="exp" 
                      value="non" 
                      className="hidden" 
                      onChange={() => updateField('hasExperience', 'non')}
                    />
                    <span className={`font-mono ${formData.hasExperience === 'non' ? 'text-radar' : 'text-steel group-hover:text-beige'}`}>NON, Première fois</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        );
      case 4: // Oath
        return (
          <div className="space-y-6">
            <div className="border-l-2 border-radar pl-4">
              <h3 className="font-stencil text-2xl text-beige mb-2">ENGAGEMENT SOLENNEL</h3>
              <p className="font-mono text-sm text-radar/80">Confirmation finale avant génération du dossier.</p>
            </div>
            
            <div className="bg-alert/10 border border-alert/30 p-6">
               <div className="flex items-start gap-4">
                 <ShieldAlert className="w-8 h-8 text-alert shrink-0" />
                 <div>
                   <h4 className="font-stencil text-lg text-alert mb-2">RAPPEL DU RÈGLEMENT</h4>
                   <ul className="list-disc list-inside font-mono text-xs text-beige/80 space-y-1 mb-4">
                     <li>Respect strict de l'anonymat in-game.</li>
                     <li>Roleplay obligatoire dans le journal.</li>
                     <li>Interdiction totale des golds/gems.</li>
                     <li>Diplomatie uniquement via le jeu.</li>
                   </ul>
                 </div>
               </div>
            </div>

            <label className="flex items-start gap-4 cursor-pointer group p-4 border border-steel hover:border-radar transition-colors bg-black/20">
              <div className={`mt-1 w-6 h-6 border-2 flex items-center justify-center shrink-0 ${formData.acceptedRules ? 'border-radar bg-radar' : 'border-steel'}`}>
                {formData.acceptedRules && <Check className="w-4 h-4 text-black" />}
              </div>
              <input 
                type="checkbox" 
                className="hidden"
                checked={formData.acceptedRules}
                onChange={(e) => updateField('acceptedRules', e.target.checked)}
              />
              <span className={`font-mono text-sm ${formData.acceptedRules ? 'text-radar' : 'text-steel group-hover:text-beige'}`}>
                Je certifie sur l'honneur avoir lu le règlement officiel et m'engage à le respecter sous peine d'exclusion immédiate.
              </span>
            </label>
          </div>
        );
      default:
        return null;
    }
  };

  const isStepValid = () => {
    switch (step) {
      case 0: return formData.fullName.length > 2 && formData.campus.length > 2 && formData.photoUrl.length > 5;
      case 1: return formData.cowPseudo.length > 1 && formData.cowLevel.length > 0 && formData.cowRank.length > 2;
      case 2: return formData.motivation.length > 10 && formData.quote.length > 2;
      case 3: return true;
      case 4: return formData.acceptedRules;
      default: return false;
    }
  };

  return (
    <SectionTransition>
      <div ref={topRef} className="container mx-auto px-4 py-12 flex flex-col items-center min-h-screen">
        
        {step < 5 ? (
          /* WIZARD MODE */
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full max-w-2xl"
          >
            {/* Header / Progress */}
            <div className="flex items-center justify-between mb-8 border-b border-steel pb-4">
               <div className="flex items-center gap-2">
                 <Terminal className="w-6 h-6 text-radar animate-pulse" />
                 <span className="font-stencil text-xl text-beige">CENTRE D'ENRÔLEMENT</span>
               </div>
               <div className="font-mono text-radar text-sm">
                 CLEARANCE LEVEL {step + 1}/5
               </div>
            </div>

            {/* Main Interface */}
            <div className="bg-army-dark border border-steel p-6 md:p-10 relative overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.5)]">
               {/* Decorative background elements */}
               <div className="absolute top-0 right-0 w-32 h-32 border-l border-b border-steel/20 pointer-events-none"></div>
               <div className="absolute bottom-4 left-4 text-[10rem] font-stencil text-white/[0.02] pointer-events-none select-none">0{step + 1}</div>

               {/* Step Content */}
               <div className="relative z-10 min-h-[300px]">
                 <AnimatePresence mode="wait">
                   <motion.div
                     key={step}
                     initial={{ x: 20, opacity: 0 }}
                     animate={{ x: 0, opacity: 1 }}
                     exit={{ x: -20, opacity: 0 }}
                     transition={{ duration: 0.3 }}
                   >
                     {renderStepContent()}
                   </motion.div>
                 </AnimatePresence>
               </div>

               {/* Navigation Actions */}
               <div className="mt-12 flex justify-between items-center border-t border-steel/30 pt-6">
                 {step > 0 ? (
                   <button 
                     onClick={prevStep}
                     className="flex items-center gap-2 text-steel hover:text-beige font-mono uppercase text-sm transition-colors"
                   >
                     <ChevronLeft className="w-4 h-4" /> RECTIFICATION
                   </button>
                 ) : <div></div>}

                 <Button 
                   onClick={nextStep} 
                   disabled={!isStepValid()}
                   className={!isStepValid() ? "opacity-50 grayscale" : ""}
                 >
                   {step === 4 ? "GÉNÉRER LE DOSSIER" : "CONFIRMER"} <ChevronRight className="inline w-4 h-4 ml-2" />
                 </Button>
               </div>
            </div>
          </motion.div>
        ) : (
          /* RESULT MODE : THE DOSSIER */
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-3xl"
          >
             <h1 className="font-stencil text-4xl text-beige mb-8 text-center">PROCÉDURE FINALE</h1>

             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               {/* The Paper Dossier */}
               <div className="bg-paper-pattern bg-[#f0f0f0] text-black p-8 shadow-2xl relative rotate-[-1deg] transform transition-transform hover:rotate-0">
                  <div className="absolute top-4 right-4 border-2 border-red-800 text-red-800 font-stencil px-2 py-1 rotate-12 opacity-80 text-lg z-20">TOP SECRET</div>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-4 bg-[#d1c8b0] shadow-sm rounded-b-md"></div>
                  
                  {/* Visual Photo ID */}
                  {formData.photoUrl && (
                    <div className="absolute top-16 right-6 md:right-8 w-24 h-32 md:w-28 md:h-36 bg-gray-200 border-4 border-white shadow-md transform rotate-3 z-10 pointer-events-none">
                      {/* Scotch Tape */}
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-4 bg-white/40 border border-white/20 shadow-sm -rotate-3 backdrop-blur-[1px]"></div>
                      <img 
                        src={formData.photoUrl} 
                        alt="ID" 
                        className="w-full h-full object-cover grayscale contrast-125 sepia"
                        onError={(e) => e.currentTarget.style.display = 'none'} 
                      />
                    </div>
                  )}

                  {/* Content Pre-formatted */}
                  <div className="relative z-0">
                    <pre className="font-typewriter text-xs md:text-sm leading-relaxed whitespace-pre-wrap font-bold text-gray-800">
                      {generateDossier()}
                    </pre>
                  </div>

                  {/* Stamp */}
                  <div className="mt-8 flex justify-end">
                    <div className="border-4 border-dashed border-green-700 text-green-700 font-stencil text-xl p-2 rotate-[-5deg] inline-block opacity-70">
                      FILE READY
                    </div>
                  </div>
               </div>

               {/* Action Panel */}
               <div className="flex flex-col justify-center space-y-6">
                 <MilitaryCard title="TRANSMISSION" className="bg-black/40">
                    <p className="font-mono text-sm text-beige/80 mb-6">
                      Votre dossier a été généré localement. Il ne sera pas sauvegardé sur nos serveurs. 
                      Vous devez maintenant le transmettre manuellement à l'État-Major via un canal sécurisé.
                    </p>

                    <div className="space-y-4">
                      {/* 1. COPY */}
                      <div className="relative">
                        <Button onClick={copyToClipboard} className="w-full" variant={isCopied ? "alert" : "primary"}>
                          {isCopied ? (
                            <><Check className="inline w-4 h-4 mr-2" /> DOSSIER COPIÉ</>
                          ) : (
                            <><Clipboard className="inline w-4 h-4 mr-2" /> 1. COPIER LE DOSSIER</>
                          )}
                        </Button>
                      </div>

                      {/* 2. SEND */}
                      <div className="p-4 border border-steel bg-black/20">
                        <p className="font-mono text-xs text-radar mb-3 uppercase border-b border-steel/30 pb-2">
                          2. Envoyez le dossier en MP Discord à :
                        </p>
                        <div className="space-y-2 mb-4">
                          <div className="flex items-center gap-2 font-bold text-beige font-typewriter bg-black/40 p-2 border border-steel/30">
                            <Fingerprint className="w-4 h-4 text-steel" /> Az2uP
                          </div>
                          <div className="text-center text-xs text-steel">OU</div>
                          <div className="flex items-center gap-2 font-bold text-beige font-typewriter bg-black/40 p-2 border border-steel/30">
                            <Fingerprint className="w-4 h-4 text-steel" /> Maxime Lebatard-Sartre
                          </div>
                        </div>
                        
                        <Button 
                          onClick={() => window.open('https://discord.com/app', '_blank')} 
                          variant="secondary" 
                          className="w-full text-sm"
                        >
                          <Send className="inline w-4 h-4 mr-2" /> OUVRIR DISCORD
                        </Button>
                      </div>
                    </div>
                 </MilitaryCard>
                 
                 <button onClick={() => setStep(0)} className="text-steel hover:text-alert font-mono text-xs text-center underline">
                   Recommencer la procédure (Effacer les données)
                 </button>
               </div>
             </div>
          </motion.div>
        )}
      </div>
    </SectionTransition>
  );
};

export default Register;