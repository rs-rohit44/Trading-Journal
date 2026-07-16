import React, { useState } from 'react';
import { KeyRound, AlertCircle, Phone, Lock } from 'lucide-react';
// import { useTradeStore } from '../../store/useTradeStore'; // Adjust path to where your store lives
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export function Login() {
  const { login, setView } = useTradeStore();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!phoneNumber || !password) {
      setError('Please fill in all details.');
      return;
    }

    const result = login(phoneNumber.trim(), password);
    if (!result.success) {
      setError(result.error);
    }
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen font-sans flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/30 via-slate-950 to-slate-950 pointer-events-none z-0" />

      {/* Central Auth Container */}
      <div className="relative z-10 w-full max-w-md bg-slate-900/80 border border-slate-800 p-8 rounded-2xl shadow-2xl backdrop-blur-md">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="p-3 bg-indigo-600/10 rounded-xl text-indigo-400 inline-block mb-3">
            <KeyRound className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-white">Sign In</h2>
          <p className="text-xs text-slate-400 mt-1">
            Enter your phone number & password to access workstation
          </p>
        </div>

        {/* Error State */}
        {error && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold rounded-lg mb-4 flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <Input
            label="Phone Number"
            type="text"
            placeholder="e.g. 1234567890"
            icon={<Phone />}
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            icon={<Lock />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            type="submit"
            fullWidth
            className="uppercase tracking-wider mt-2"
          >
            Authenticate
          </Button>
        </form>

        {/* Demo Credentials Helper Box */}
        <div className="mt-6 p-3 bg-indigo-950/20 border border-indigo-900/30 rounded-xl text-left">
          <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest block mb-1">
            Demo Credentials
          </span>
          <div className="text-[11px] text-slate-300 space-y-0.5">
            <p>
              <span className="text-slate-500 font-semibold">Phone:</span>{' '}
              1234567890
            </p>
            <p>
              <span className="text-slate-500 font-semibold">Password:</span>{' '}
              password123
            </p>
          </div>
        </div>

        {/* Navigation Actions */}
        <div className="mt-6 text-center text-xs text-slate-400">
          <span>Don't have an account? </span>
          <button
            onClick={() => setView('signup')}
            className="text-indigo-400 font-bold hover:underline transition-all"
          >
            Sign Up
          </button>
        </div>

        <div className="mt-4 text-center">
          <button
            onClick={() => setView('landing')}
            className="text-[11px] text-slate-500 font-semibold hover:text-slate-400 transition-colors"
          >
            &larr; Back to Portal Home
          </button>
        </div>
      </div>
    </div>
  );
}
