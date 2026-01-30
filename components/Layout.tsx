import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, ShieldAlert, Globe, Monitor, Smartphone, Gamepad2, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS } from '../constants';

const PlatformModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const platforms = [
    { name: 'NAVIGATEUR', icon: <Globe className="w-8 h-8 md:w-10 md:h-10" />, url: 'https://www.callofwar.com/', desc: 'Accès Web Direct' },
    { name: 'STEAM', icon: <Monitor className="w-8 h-8 md:w-10 md:h-10" />, url: 'https://store.steampowered.com/app/672680/Supremacy_Call_of_War_1942/?l=french', desc: 'PC Client' },
    { name: 'PLAY STORE', icon: <Gamepad2 className="w-8 h-8 md:w-10 md:h-10" />, url: 'https://play.google.com/store/apps/details?id=com.bytro.callofwar1942&hl=fr', desc: 'Android' },
    { name: 'APP STORE', icon: <Smartphone className="w-8 h-8 md:w-10 md:h-10" />, url: 'https://apps.apple.com/fr/app/supremacy-call-of-war-1942/id1331030677', desc: 'iOS' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-army-dark border-2 border-radar p-6 md:p-8 max-w-2xl w-full relative shadow-[0_0_50px_rgba(0,255,145,0.1)]"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-steel hover:text-alert transition-colors">
          <XCircle className="w-8 h-8" />
        </button>

        <h2 className="font-stencil text-2xl md:text-3xl text-beige text-center mb-2">DÉPLOIEMENT IMMÉDIAT</h2>
        <p className="font-mono text-radar text-center mb-8 uppercase tracking-widest text-xs md:text-sm">Sélectionnez votre plateforme d'opération</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {platforms.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 p-4 border border-steel/50 hover:border-radar hover:bg-radar/10 transition-all group"
            >
              <div className="text-steel group-hover:text-radar transition-colors shrink-0">
                {p.icon}
              </div>
              <div>
                <div className="font-stencil text-lg md:text-xl text-beige group-hover:text-white">{p.name}</div>
                <div className="font-mono text-xs text-steel group-hover:text-radar/80">{p.desc}</div>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showPlatforms, setShowPlatforms] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-army-dark/90 border-b border-steel/50 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo / Brand */}
          <div className="flex items-center space-x-2 text-beige">
            <ShieldAlert className="w-6 h-6 text-radar animate-pulse" />
            <span className="font-stencil text-xl tracking-wider">MANAWAR</span>
            <span className="hidden md:inline-block text-xs font-mono text-steel border border-steel px-1">LAST STAND</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center space-x-6">
            <div className="flex space-x-6">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `font-mono text-sm tracking-widest hover:text-radar transition-colors relative group ${
                      isActive ? 'text-radar' : 'text-beige'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="opacity-0 group-hover:opacity-100 absolute -left-3 text-radar">&gt;</span>
                      {item.label}
                      {isActive && <span className="absolute -bottom-5 left-0 w-full h-[2px] bg-radar shadow-[0_0_10px_#00ff91]"></span>}
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* CTA Button */}
            <button 
              onClick={() => setShowPlatforms(true)}
              className="ml-4 px-4 py-2 border border-alert/50 text-alert hover:bg-alert hover:text-white font-stencil tracking-widest text-sm transition-all shadow-[0_0_10px_rgba(255,51,51,0.2)] hover:shadow-[0_0_20px_rgba(255,51,51,0.5)] animate-pulse hover:animate-none"
            >
              REJOINDRE LE FRONT
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className="xl:hidden text-beige hover:text-radar">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isOpen && (
          <div className="xl:hidden absolute top-16 left-0 w-full bg-army-dark border-b border-steel p-4 flex flex-col space-y-4 shadow-2xl">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `font-mono text-lg block py-2 border-l-2 pl-4 ${
                    isActive ? 'border-radar text-radar bg-radar/10' : 'border-transparent text-beige hover:border-steel'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <button 
              onClick={() => {
                setIsOpen(false);
                setShowPlatforms(true);
              }}
              className="w-full text-left font-stencil text-lg block py-3 border-l-2 pl-4 border-alert text-alert bg-alert/10 hover:bg-alert/20"
            >
              REJOINDRE LE FRONT
            </button>
          </div>
        )}
      </nav>

      {/* Platform Modal */}
      <AnimatePresence>
        {showPlatforms && <PlatformModal onClose={() => setShowPlatforms(false)} />}
      </AnimatePresence>
    </>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-army-dark border-t border-steel/30 py-8 mt-12">
      <div className="container mx-auto px-4 text-center">
        <div className="font-stencil text-2xl text-steel mb-4">GAMEFRAME</div>
        <p className="font-mono text-xs text-beige/60 max-w-md mx-auto mb-4">
          CLASSIFIED INFORMATION. UNAUTHORIZED ACCESS IS STRICTLY PROHIBITED.
          MANAWAR OPERATION IS A PROPERTY OF GAMEFRAME.
        </p>
        <div className="flex justify-center space-x-4 text-xs font-mono text-radar">
          <a href="#" className="hover:underline">DISCORD</a>
          <span>|</span>
          <a href="https://gameframe.fr/" target="_blank" rel="noreferrer" className="hover:underline">GAMEFRAME.FR</a>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col pt-16 font-sans">
      <Navbar />
      <main className="flex-grow relative">
        {/* Background Grid Texture */}
        <div className="fixed inset-0 pointer-events-none z-[-1] opacity-10 bg-[linear-gradient(rgba(194,183,155,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(194,183,155,0.1)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
        {children}
      </main>
      <Footer />
    </div>
  );
};