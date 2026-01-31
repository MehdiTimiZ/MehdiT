import React, { useState } from 'react';
import { ShieldCheck, Loader2, Lock, Mail, ArrowLeft, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { signupUser, resetPassword } from '../services/api';

interface LoginProps {
  onLogin: (email: string, password: string) => Promise<void>;
  isLoading: boolean;
}

type AuthMode = 'LOGIN' | 'SIGNUP' | 'FORGOT' | 'RESET_NEW_PW';

export const Login: React.FC<LoginProps> = ({ onLogin, isLoading }) => {
  const [mode, setMode] = useState<AuthMode>('LOGIN');
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [shake, setShake] = useState(false);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePassword = (password: string) => {
    return password.length >= 8;
  };

  const triggerShake = () => {
      setShake(true);
      setTimeout(() => setShake(false), 500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const cleanEmail = email.trim();

    // Basic Validation
    if (!validateEmail(cleanEmail)) {
        setError("Invalid Email: Please enter a valid email format.");
        triggerShake();
        return;
    }

    if (mode === 'LOGIN' || mode === 'SIGNUP' || mode === 'RESET_NEW_PW') {
        if (!validatePassword(password)) {
            setError("Invalid Password: Password must be at least 8 characters long.");
            triggerShake();
            return;
        }
    }
    
    if (mode === 'LOGIN') {
        try {
            await onLogin(cleanEmail, password);
        } catch (e: any) {
            setError(e.message || "Invalid email or password.");
            triggerShake();
        }
    } else if (mode === 'SIGNUP') {
        if (password !== confirmPassword) {
            setError("Passwords do not match!");
            triggerShake();
            return;
        }
        setIsProcessing(true);
        try {
            await signupUser(cleanEmail, password);
            setSuccessMsg("Account created successfully! Please login.");
            setMode('LOGIN');
            setPassword('');
            setConfirmPassword('');
        } catch(e: any) {
            setError(e.message || "Error creating account. Please try again.");
            triggerShake();
        } finally {
            setIsProcessing(false);
        }
    } else if (mode === 'FORGOT') {
        setIsProcessing(true);
        try {
            // Step 1: Request Reset
            await resetPassword(cleanEmail);
            setSuccessMsg("We have sent a confirmation email to your address.");
            // For demo purposes, we automatically move to setting the new password to complete the loop
            setTimeout(() => setMode('RESET_NEW_PW'), 1500); 
        } catch(e: any) {
            setError(e.message || "Email not found in our system.");
            triggerShake();
        } finally {
            setIsProcessing(false);
        }
    } else if (mode === 'RESET_NEW_PW') {
        // Step 2: Set New Password
        if (password !== confirmPassword) {
            setError("Passwords do not match!");
            triggerShake();
            return;
        }
        setIsProcessing(true);
        try {
            await resetPassword(cleanEmail, password);
            setSuccessMsg("Password successfully reset! You can now login.");
            setMode('LOGIN');
            setPassword('');
            setConfirmPassword('');
        } catch(e: any) {
             setError("Failed to reset password.");
             triggerShake();
        } finally {
            setIsProcessing(false);
        }
    }
  };

  const activeLoading = isLoading || isProcessing;
  
  // Shared input class for cleaner light/dark theme handling
  const inputClass = "w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-10 py-3 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center p-4 transition-colors duration-300">
      <div className={`w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700 shadow-2xl transition-all ${shake ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}>
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-600/20">
            <ShieldCheck className="text-white w-10 h-10" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            {mode === 'LOGIN' && 'Welcome Back'}
            {mode === 'SIGNUP' && 'Create Account'}
            {mode === 'FORGOT' && 'Reset Password'}
            {mode === 'RESET_NEW_PW' && 'Set New Password'}
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            {mode === 'LOGIN' && 'Sign in to CrewCover Workforce Admin'}
            {mode === 'SIGNUP' && 'Join the team to manage shifts'}
            {mode === 'FORGOT' && 'Enter email to receive reset instructions'}
            {mode === 'RESET_NEW_PW' && 'Create a strong new password'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
            
          {error && (
            <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-500/30 rounded-lg text-red-600 dark:text-red-400 text-sm flex items-start gap-2 animate-in slide-in-from-top-2">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                   <p className="font-bold">Login Failed</p>
                   <p>{error}</p>
                   {error.includes("User not found") && (
                       <p className="mt-1 text-xs">Try demo account: <span className="font-mono font-bold">admin@crewcover.com</span> / <span className="font-mono font-bold">admin123</span></p>
                   )}
                </div>
            </div>
          )}

          {successMsg && (
            <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-500/30 rounded-lg text-green-600 dark:text-green-400 text-sm text-center animate-in slide-in-from-top-2">
                {successMsg}
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                placeholder="user@crewcover.com"
              />
            </div>
          </div>

          {mode !== 'FORGOT' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  {mode === 'RESET_NEW_PW' ? 'New Password' : 'Password'}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputClass}
                    placeholder="Min. 8 characters"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
          )}

          {(mode === 'SIGNUP' || mode === 'RESET_NEW_PW') && (
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={inputClass}
                    placeholder="Repeat password"
                  />
                </div>
              </div>
          )}

          <button
            type="submit"
            disabled={activeLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center shadow-lg shadow-blue-600/20 active:scale-95 disabled:opacity-50 disabled:active:scale-100"
          >
            {activeLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
               mode === 'LOGIN' ? 'Secure Login' : 
               mode === 'SIGNUP' ? 'Create Account' : 
               mode === 'FORGOT' ? 'Send Reset Link' : 'Update Password'
            )}
          </button>
        </form>

        <div className="mt-8 space-y-3 text-center">
            {mode === 'LOGIN' && (
                <>
                    <div className="flex justify-between items-center px-2">
                        <button onClick={() => { setMode('FORGOT'); setError(''); setSuccessMsg(''); }} className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                            Forgot Password?
                        </button>
                        <button 
                             type="button"
                             onClick={() => { setEmail('admin@crewcover.com'); setPassword('admin123'); setError(''); }}
                             className="text-xs text-slate-500 hover:text-blue-500 transition-colors bg-slate-100 dark:bg-slate-700/50 px-2 py-1 rounded"
                        >
                            Auto-fill Demo
                        </button>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-4">
                        Don't have an account?{' '}
                        <button onClick={() => { setMode('SIGNUP'); setError(''); setSuccessMsg(''); }} className="text-blue-600 dark:text-blue-400 font-bold hover:underline">
                            Sign Up
                        </button>
                    </p>
                </>
            )}
            {mode !== 'LOGIN' && (
                <button onClick={() => { setMode('LOGIN'); setError(''); setSuccessMsg(''); }} className="flex items-center justify-center gap-2 text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white mx-auto transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Back to Login
                </button>
            )}
        </div>
      </div>
      
      <style>{`
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-8px); }
            75% { transform: translateX(8px); }
        }
      `}</style>
    </div>
  );
};