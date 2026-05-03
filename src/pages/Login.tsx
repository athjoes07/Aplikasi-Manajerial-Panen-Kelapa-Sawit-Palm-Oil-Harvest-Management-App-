import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Sprout, ShieldCheck, Globe } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';

export const Login = () => {
  const { login, loading } = useAuth();
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'id' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] flex items-center justify-center p-4">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 bg-white border border-black shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-12 flex flex-col justify-between bg-black text-white">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-white flex items-center justify-center">
                <Sprout className="text-black w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tighter uppercase italic serif">SawitPro</span>
            </div>
            <h1 className="text-5xl font-bold leading-tight tracking-tighter uppercase">
              Precision <br /> 
              <span className="text-zinc-500">Estate</span> <br /> 
              Management
            </h1>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-emerald-500 w-5 h-5" />
              <p className="text-sm text-zinc-400 font-medium">Enterprise-grade security and data encryption.</p>
            </div>
            <div className="flex items-center gap-3">
              <Globe className="text-zinc-500 w-5 h-5" />
              <button 
                onClick={toggleLanguage}
                className="text-sm font-bold uppercase tracking-widest hover:text-white transition-colors"
              >
                {i18n.language === 'en' ? 'Bahasa Indonesia' : 'English Mode'}
              </button>
            </div>
          </div>
        </div>

        <div className="p-12 flex flex-col justify-center">
          <div className="mb-12">
            <h2 className="text-3xl font-bold tracking-tight uppercase italic serif">{t('welcome')}</h2>
            <p className="text-zinc-500 mt-2">Access your plantation insights and reports.</p>
          </div>

          <div className="space-y-6">
            <button 
              onClick={login}
              disabled={loading}
              className="w-full bg-black text-white p-4 flex items-center justify-center gap-4 hover:bg-zinc-800 transition-all group border-b-4 border-zinc-700 active:border-b-0 active:translate-y-1"
            >
              <img src="https://www.google.com/favicon.ico" className="w-5 h-5 grayscale group-hover:grayscale-0 transition-all" alt="Google" />
              <span className="font-bold uppercase tracking-widest transition-all">Sign in with Google</span>
            </button>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-zinc-200"></span></div>
              <div className="relative flex justify-center text-xs uppercase text-zinc-400"><span className="bg-white px-2">Authorized Personnel Only</span></div>
            </div>

            <div className="text-center">
              <p className="text-xs text-zinc-400 leading-relaxed uppercase font-medium">
                By logging in, you agree to our Terms of Service and Privacy Policy. 
                SawitPro is a registered product of EstateTech Global.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
