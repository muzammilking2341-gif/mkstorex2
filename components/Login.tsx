import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ShieldCheck, ArrowRight, User as UserIcon, X, Eye, EyeOff } from 'lucide-react';
import { storageService } from '../services/storageService';
import { User } from '../types';

const ADMIN_CREDS = {
  email: 'khanseba42@gmail.com',
  password: 'admin23$$'
};

const Login: React.FC = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [securityCode, setSecurityCode] = useState('');
  
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 1. Check for Admin
    if (email === ADMIN_CREDS.email && password === ADMIN_CREDS.password) {
      const adminUser: User = {
        id: 'admin_01',
        name: 'Admin',
        email: ADMIN_CREDS.email,
        role: 'admin',
        joinedDate: new Date().toISOString()
      };
      storageService.setCurrentUser(adminUser);
      navigate('/admin/dashboard');
      return;
    }

    // 2. Check for Helper (Requires Security Code)
    const helpers = storageService.getHelpers();
    const helper = helpers.find(h => h.email === email);
    if (helper) {
      if (password === helper.password && securityCode === helper.securityCode) {
        storageService.setCurrentUser(helper);
        navigate('/admin/dashboard');
      } else {
        setError('Invalid credentials or security code.');
      }
      return;
    }

    // 3. Check for regular User (Security Code ignored)
    const users = storageService.getUsers();
    const user = users.find(u => u.email === email);
    
    if (user) {
      if (user.password === password) {
        storageService.setCurrentUser(user);
        navigate('/');
      } else {
        setError('Invalid email or password.');
      }
    } else {
      setError('User not found. Please register.');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password) {
      setError('All fields are required.');
      return;
    }

    try {
      const newUser: User = {
        id: Date.now().toString(),
        name,
        email,
        password,
        role: 'user',
        joinedDate: new Date().toISOString()
      };
      
      storageService.saveUser(newUser);
      storageService.setCurrentUser(newUser);
      navigate('/');
      
    // FIX: Corrected the malformed try...catch block which was causing scope issues.
    } catch (err: any) {
      setError(err.message || 'Registration failed.');
    }
  };

  const resetState = () => {
    setError('');
    setEmail('');
    setPassword('');
    setName('');
    setSecurityCode('');
    setShowPassword(false);
  };

  return (
    <>
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-slate-800 text-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-fade-in relative">
          <div className="bg-brand-blue p-8 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-2">MK Store X</h2>
              <p className="opacity-80">
                {isRegistering ? 'Create your account' : 'Welcome Back'}
              </p>
            </div>
            <div className="absolute top-[-20px] left-[-20px] w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>
            <div className="absolute bottom-[-20px] right-[-20px] w-32 h-32 bg-brand-orange opacity-20 rounded-full blur-2xl"></div>
          </div>

          <div className="flex border-b border-slate-700">
             <button 
               onClick={() => { setIsRegistering(false); resetState(); }}
               className={`flex-1 py-4 text-sm font-bold transition-colors ${!isRegistering ? 'text-brand-orange border-b-2 border-brand-orange' : 'text-slate-400 hover:bg-slate-700'}`}
             >
               Log In
             </button>
             <button 
               onClick={() => { setIsRegistering(true); resetState(); }}
               className={`flex-1 py-4 text-sm font-bold transition-colors ${isRegistering ? 'text-brand-orange border-b-2 border-brand-orange' : 'text-slate-400 hover:bg-slate-700'}`}
             >
               Sign Up
             </button>
          </div>

          <div className="p-8">
             {error && (
              <div className="bg-red-900/50 text-red-400 text-sm p-3 rounded border border-red-800 flex items-center gap-2 animate-shake mb-4">
                <ShieldCheck size={16} /> {error}
              </div>
             )}

             {isRegistering ? (
               <form onSubmit={handleRegister} className="space-y-5 animate-slide-in-right">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Full Name</label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text" 
                        required
                        className="w-full pl-10 pr-4 py-3 bg-slate-700 text-white placeholder-slate-400 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange transition-all"
                        placeholder="John Doe"
                        value={name}
                        onChange={e => setName(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="email" 
                        required
                        className="w-full pl-10 pr-4 py-3 bg-slate-700 text-white placeholder-slate-400 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange transition-all"
                        placeholder="email@example.com"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type={showPassword ? "text" : "password"} 
                        required
                        className="w-full pl-10 pr-10 py-3 bg-slate-700 text-white placeholder-slate-400 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange transition-all"
                        placeholder="Create a password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                      />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-brand-orange text-white py-3 rounded-lg font-bold shadow-lg hover:bg-orange-600 transition-transform active:scale-95 flex items-center justify-center gap-2"
                  >
                    Create Account <ArrowRight size={18} />
                  </button>
               </form>
             ) : (
               <form onSubmit={handleLogin} className="space-y-5 animate-slide-up">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="email" 
                        required
                        className="w-full pl-10 pr-4 py-3 bg-slate-700 text-white placeholder-slate-400 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange transition-all"
                        placeholder="Enter your email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type={showPassword ? "text" : "password"} 
                        required
                        className="w-full pl-10 pr-10 py-3 bg-slate-700 text-white placeholder-slate-400 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange transition-all"
                        placeholder="••••••••"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                      />
                       <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  <div className="animate-slide-down">
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Security Code <span className="text-[10px] text-slate-500 normal-case">(Staff Only)</span></label>
                    <div className="relative">
                      <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text" 
                        /* Not required for users */
                        className="w-full pl-10 pr-4 py-3 bg-slate-700 text-white placeholder-slate-400 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all"
                        placeholder="Optional for users"
                        value={securityCode}
                        onChange={e => setSecurityCode(e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <button 
                    type="submit" 
                    className="w-full bg-brand-orange text-white py-3 rounded-lg font-bold shadow-lg hover:bg-orange-600 transition-transform active:scale-95 flex items-center justify-center gap-2"
                  >
                    Log In <ArrowRight size={18} />
                  </button>
               </form>
             )}
          </div>
          
          <div className="bg-slate-900 p-4 text-center text-xs text-slate-400">
             By continuing, you agree to MK Store X's Terms of Use
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;