import React from 'react';
import { motion } from 'framer-motion';
import { Target, Skull, Scale, Swords, Ghost, Ban, MessageSquareLock, Users, Eye, Gavel, Trophy, ShieldAlert } from 'lucide-react';
import { SectionTransition, GlitchText } from '../components/Effects';
import { Button, MilitaryCard } from '../components/UI';
import { useNavigate } from 'react-router-dom';

const Rules: React.FC = () => {
  const navigate = useNavigate();

  const rulesData = [
    {
      title: "1. Début des hostilités",
      icon: <Swords className="w-6 h-6 text-radar" />,
      content: [
        "Aucune attaque entre joueurs avant le Jour 3.",
        "Les attaques contre les pays IA (bots) sont autorisées à partir du Jour 3.",
        "Toute action agressive avant le Jour 3 (espionnage offensif, bombardements, occupation, sabotage…) est interdite."
      ]
    },
    {
      title: "2. Rôle Play & Anonymat",
      icon: <Ghost className="w-6 h-6 text-beige" />,
      content: [
        "Le Role Play (RP) in-game est obligatoire. Le journal doit être traité comme une presse militaire ou diplomatique.",
        "Trash talk interdit. Pas d’insultes, pas d’attaques personnelles.",
        "Interdit d’utiliser son pseudo classique. Le nom doit être RP et cohérent."
      ]
    },
    {
      title: "3. Restrictions techniques",
      icon: <Ban className="w-6 h-6 text-alert" />,
      content: [
        "Interdiction totale d’utiliser des golds ou des gems (sauf Admin).",
        "Les comptes premium sont interdits (sauf Admin).",
        "Visionner des publicités est autorisé (mécanique de base)."
      ]
    },
    {
      title: "4. Diplomatie & Comms",
      icon: <MessageSquareLock className="w-6 h-6 text-radar" />,
      content: [
        "TOUTES les communications doivent se dérouler exclusivement dans le jeu.",
        "Interdit : Discord, MP, Vocaux, SMS, Messenger, Snap...",
        "Tout doit rester dans le jeu pour garantir l’anonymat."
      ]
    },
    {
      title: "5. Coalitions & Diplomatie",
      icon: <Users className="w-6 h-6 text-beige" />,
      content: [
        "Coalitions limitées à 3 joueurs maximum.",
        "Alliances et négociations RP uniquement in-game.",
        "La trahison, le mensonge RP et l'espionnage sont autorisés."
      ]
    },
    {
      title: "6. Pratiques interdites",
      icon: <Skull className="w-6 h-6 text-alert" />,
      content: [
        "Multicomptes, Feeding, Collusion externe, VPN, Mods/Macros, AFK simulé.",
        "Insultes, harcèlement, propagande réelle, contenus sensibles."
      ]
    },
    {
      title: "7. Preuves & Confidentialité",
      icon: <Eye className="w-6 h-6 text-radar" />,
      content: [
        "Interdiction de partager des captures d’écran hors du jeu.",
        "Interdiction d’utiliser des screens externes pour influencer la partie."
      ]
    },
    {
      title: "8. Sanctions",
      icon: <Gavel className="w-6 h-6 text-alert" />,
      content: [
        "Avertissement, Silence forcé RP, Reddition forcée, Exclusion immédiate.",
        "Remboursement du slot (5 €) en cas de kick.",
        "Décision finale admin non négociable."
      ]
    },
    {
      title: "9. Objectif final",
      icon: <Trophy className="w-6 h-6 text-yellow-500" />,
      content: [
        "Le vainqueur est déterminé par le système de points Call of War.",
        "Le gagnant est inscrit au Hall of Fame Manawar.",
        "Titre : Commandant Suprême – Dernière Édition."
      ]
    }
  ];

  return (
    <SectionTransition>
      <div className="container mx-auto px-4 py-12">
        
        <div className="text-center mb-16">
          <GlitchText text="FORMATS D'ENGAGEMENT" as="h1" className="font-stencil text-4xl md:text-5xl text-beige mb-4" />
          <p className="font-mono text-steel max-w-2xl mx-auto">
            L’Opération Last Stand peut se dérouler selon deux formats. Le choix est déterminé par le vote officiel des participants.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-6xl mx-auto">
          
          {/* Mode A */}
          <motion.div whileHover={{ scale: 1.02 }} className="h-full">
            <MilitaryCard title="OPTION_A" className="h-full border-t-4 border-t-radar bg-gradient-to-b from-radar/5 to-transparent">
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-8 h-8 text-radar" />
                <h2 className="font-stencil text-2xl text-beige">OPÉRATION CLASSIQUE</h2>
              </div>
              
              <ul className="space-y-4 font-mono text-sm text-beige/90 mb-8">
                <li className="flex justify-between border-b border-steel/30 pb-2">
                  <span>Effectif</span>
                  <span className="text-radar">20 Joueurs</span>
                </li>
                <li className="flex justify-between border-b border-steel/30 pb-2">
                  <span>Pré-requis</span>
                  <span className="text-radar">Aucun (Ouvert à tous)</span>
                </li>
                <li className="flex justify-between border-b border-steel/30 pb-2">
                  <span>Coût Gold</span>
                  <span className="text-radar">Aucun</span>
                </li>
                <li className="flex justify-between border-b border-steel/30 pb-2">
                  <span>Carte</span>
                  <span className="text-radar">Standard</span>
                </li>
                <li className="flex justify-between border-b border-steel/30 pb-2">
                  <span>Durée estimée</span>
                  <span className="text-radar">~30 jours</span>
                </li>
                <li className="flex justify-between border-b border-steel/30 pb-2">
                  <span>Frais d'inscription</span>
                  <span className="text-beige font-bold">5 €</span>
                </li>
              </ul>

              <div className="mt-auto">
                <div className="p-2 bg-radar/10 text-radar text-center font-mono text-xs mb-4">
                  RECOMMANDÉ POUR LES NOUVELLES RECRUES
                </div>
              </div>
            </MilitaryCard>
          </motion.div>

          {/* Mode B */}
          <motion.div whileHover={{ scale: 1.02 }} className="h-full">
            <MilitaryCard title="OPTION_B" className="h-full border-t-4 border-t-alert bg-gradient-to-b from-alert/5 to-transparent">
              <div className="flex items-center gap-3 mb-6">
                <Skull className="w-8 h-8 text-alert" />
                <h2 className="font-stencil text-2xl text-beige">OPÉRATION HARDCORE</h2>
              </div>
              
              <ul className="space-y-4 font-mono text-sm text-beige/90 mb-8">
                <li className="flex justify-between border-b border-steel/30 pb-2">
                  <span>Effectif</span>
                  <span className="text-alert">30 Joueurs (Of Nation Europe)</span>
                </li>
                <li className="flex justify-between border-b border-steel/30 pb-2">
                  <span>Pré-requis</span>
                  <span className="text-alert">Niveau 17 min</span>
                </li>
                <li className="flex justify-between border-b border-steel/30 pb-2">
                  <span>Coût Gold</span>
                  <span className="text-alert">5000 Gold requis</span>
                </li>
                <li className="flex justify-between border-b border-steel/30 pb-2">
                  <span>Carte</span>
                  <span className="text-alert">Europe Étendue</span>
                </li>
                <li className="flex justify-between border-b border-steel/30 pb-2">
                  <span>Difficulté</span>
                  <span className="text-alert">EXTRÊME</span>
                </li>
                <li className="flex justify-between border-b border-steel/30 pb-2">
                  <span>Frais d'inscription</span>
                  <span className="text-beige font-bold">5 €</span>
                </li>
              </ul>

               <div className="mt-auto">
                <div className="p-2 bg-alert/10 text-alert text-center font-mono text-xs mb-4 animate-pulse">
                  RÉSERVÉ AUX VÉTÉRANS CONFIRMÉS
                </div>
              </div>
            </MilitaryCard>
          </motion.div>
        </div>

        {/* Detailed Official Rules */}
        <div className="max-w-5xl mx-auto mb-16">
           <div className="flex items-center gap-4 mb-8 border-b border-beige/20 pb-4">
             <ShieldAlert className="w-8 h-8 text-beige" />
             <div>
               <h2 className="font-stencil text-3xl text-beige">RÈGLEMENT OFFICIEL</h2>
               <p className="font-mono text-sm text-steel">BASÉ SUR L'HÉRITAGE DES SAISONS PRÉCÉDENTES</p>
             </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {rulesData.map((rule, idx) => (
               <div key={idx} className="bg-army-dark border border-steel/30 p-5 hover:border-beige/50 transition-colors group">
                 <div className="flex items-center gap-3 mb-4">
                   <div className="p-2 bg-army-light rounded border border-steel/50 group-hover:border-radar/50 transition-colors">
                     {rule.icon}
                   </div>
                   <h3 className="font-stencil text-lg text-beige leading-tight">{rule.title}</h3>
                 </div>
                 <ul className="space-y-2 list-disc list-inside font-mono text-xs text-beige/70">
                   {rule.content.map((item, i) => (
                     <li key={i} className="pl-1 leading-relaxed">{item}</li>
                   ))}
                 </ul>
               </div>
             ))}
           </div>
           
           <div className="mt-8 p-4 bg-alert/10 border border-alert/30 text-center font-mono text-sm text-alert/80">
             Toute infraction pourra entraîner une exclusion immédiate de l'évènement.
           </div>
        </div>

        <div className="text-center mt-12">
          <Button onClick={() => navigate('/vote')} className="mx-auto">
            VOTER POUR LE FORMAT
          </Button>
        </div>

      </div>
    </SectionTransition>
  );
};

export default Rules;