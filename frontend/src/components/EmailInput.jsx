import React from 'react';
import { Mail } from 'lucide-react';

const EmailInput = ({ email, setEmail, disabled }) => {
  return (
    <div className="space-y-2.5">
      <label htmlFor="email" className="block text-sm font-semibold text-slate-700">
        Recipient Email
      </label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
          <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors duration-200" />
        </div>
        <input
          type="email"
          id="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={disabled}
          required
          className="block w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 focus:bg-white sm:text-sm text-slate-800 font-medium transition-all duration-200 disabled:bg-slate-100 disabled:text-slate-500 disabled:border-slate-200"
          placeholder="you@example.com"
        />
      </div>
    </div>
  );
};

export default EmailInput;
