import { useState, useRef, useEffect, useCallback } from 'react';
import { Mail, Lock, LogIn, ArrowRight } from 'lucide-react';
import MeteorBackground from './MeteorBackground';

export default function Login({ onLogin, t, isRTL }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const [isShaking, setIsShaking] = useState(false);
  const cardRef = useRef(null);
  const shakeTimeoutRef = useRef(null);

  const handleImpact = useCallback(() => {
    if (shakeTimeoutRef.current) return; // throttle
    setIsShaking(true);
    shakeTimeoutRef.current = setTimeout(() => {
      setIsShaking(false);
      shakeTimeoutRef.current = null;
    }, 800); // matches the 0.8s gentle shake animation
  }, []);

  // 3D Card Tilt Effect (adapted from Rana project style)
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    
    let raf = null;
    const MAX_TILT = 7; // Maximum tilt angle in degrees

    const handlePointerMove = (e) => {
      const r = card.getBoundingClientRect();
      const rx = (-((e.clientY - r.top) / r.height - 0.5) * MAX_TILT).toFixed(2);
      const ry = (((e.clientX - r.left) / r.width - 0.5) * MAX_TILT).toFixed(2);

      if (!raf) {
        raf = requestAnimationFrame(() => {
          card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
          raf = null;
        });
      }
    };

    const handlePointerLeave = () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0)';
    };

    card.addEventListener('pointermove', handlePointerMove);
    card.addEventListener('pointerleave', handlePointerLeave);
    
    return () => {
      card.removeEventListener('pointermove', handlePointerMove);
      card.removeEventListener('pointerleave', handlePointerLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Mock Authentication
    setTimeout(() => {
      if (email === 'admin@store.com' && password === '123456') {
        onLogin(true);
      } else {
        setError(t?.invalidCredentials || 'البريد الإلكتروني أو كلمة المرور غير صحيحة');
        setIsLoading(false);
        handleImpact(); // Shake on error
      }
    }, 1000);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden font-sans" style={{ perspective: '1500px' }}>
      <MeteorBackground cardRef={cardRef} onImpact={handleImpact} />

      {/* Shake Wrapper */}
      <div className={`relative z-10 w-full max-w-md ${isShaking ? 'animate-shake' : ''}`}>
        {/* 3D Glass Card Container */}
        <div 
          ref={cardRef}
          className="w-full px-6 py-12 sm:px-10 transition-transform duration-200 ease-out"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div 
            className="backdrop-blur-2xl bg-slate-900/50 border border-white/10 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.8)] rounded-3xl p-8 sm:p-10 relative overflow-hidden"
            style={{ transform: 'translateZ(30px)' }} // Pop out effect inside the card
          >
          {/* subtle inner glow for the glass effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none rounded-3xl" />

          <div className="text-center mb-10 relative z-10">
            <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
              {t?.welcomeBack || 'مرحباً بعودتك'}
            </h1>
            <p className="text-white/60 text-sm">
              {t?.loginToContinue || 'قم بتسجيل الدخول للمتابعة إلى لوحة التحكم'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            {error && (
              <div className="bg-red-500/20 border border-red-500/50 text-red-100 px-4 py-3 rounded-xl text-sm text-center">
                {error}
              </div>
            )}

            <div className="space-y-4">
              {/* Email Input */}
              <div className="relative group">
                <div className={`absolute inset-y-0 ${isRTL ? 'right-0 pr-4' : 'left-0 pl-4'} flex items-center pointer-events-none`}>
                  <Mail className="h-5 w-5 text-white/40 group-focus-within:text-cyan-400 transition-colors" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@store.com"
                  className={`w-full bg-white/5 border border-white/10 rounded-xl py-3 ${isRTL ? 'pr-12 pl-4' : 'pl-12 pr-4'} text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-transparent transition-all`}
                  required
                />
              </div>

              {/* Password Input */}
              <div className="relative group">
                <div className={`absolute inset-y-0 ${isRTL ? 'right-0 pr-4' : 'left-0 pl-4'} flex items-center pointer-events-none`}>
                  <Lock className="h-5 w-5 text-white/40 group-focus-within:text-cyan-400 transition-colors" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="123456"
                  className={`w-full bg-white/5 border border-white/10 rounded-xl py-3 ${isRTL ? 'pr-12 pl-4' : 'pl-12 pr-4'} text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-transparent transition-all`}
                  required
                />
              </div>
            </div>

            {/* Forgot Password Link */}
            <div className={`flex ${isRTL ? 'justify-start' : 'justify-end'} text-xs`}>
              <a href="#" className="text-cyan-400/80 hover:text-cyan-400 transition-colors">
                {t?.forgotPassword || 'هل نسيت كلمة المرور؟'}
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="group w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white py-3.5 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:ring-offset-2 focus:ring-offset-transparent transition-all disabled:opacity-70 disabled:cursor-not-allowed border border-white/10"
            >
              {isLoading ? (
                <div className="h-5 w-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>{t?.loginButton || 'تسجيل الدخول'}</span>
                  {isRTL ? (
                    <LogIn className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  )}
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center relative z-10">
            <p className="text-xs text-white/30">
              {t?.secureConnection || 'اتصال مشفر وآمن • V1.0'}
            </p>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
