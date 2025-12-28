import React, { useState, useEffect } from 'react';
import { Challenge, LogEntry } from '../types';
import CodeEditor from './CodeEditor';
import Console from './Console';
import { Play, HelpCircle, X, Sparkles } from 'lucide-react';
import { GeminiService } from '../services/gemini';

interface ChallengeModalProps {
  challenge: Challenge;
  onClose: () => void;
  onSuccess: () => void;
}

const ChallengeModal: React.FC<ChallengeModalProps> = ({ challenge, onClose, onSuccess }) => {
  const [code, setCode] = useState(challenge.initialCode);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isSolving, setIsSolving] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const [loadingHint, setLoadingHint] = useState(false);

  // Reset state when challenge changes
  useEffect(() => {
    setCode(challenge.initialCode);
    setLogs([]);
    setHint(null);
  }, [challenge]);

  const runCode = async () => {
    setLogs(prev => [...prev, { type: 'system', message: 'Running code...' }]);
    setIsSolving(true);

    try {
      // Capture console.log
      const capturedLogs: string[] = [];
      const mockConsole = {
        log: (...args: any[]) => capturedLogs.push(args.join(' ')),
        error: (...args: any[]) => capturedLogs.push(args.join(' ')),
        warn: (...args: any[]) => capturedLogs.push(args.join(' '))
      };

      // Create a safe-ish execution environment
      // We wrap the user code and the validation code together
      const runFunction = new Function('console', 'args', `
        ${code}
        ${challenge.validationCode}
      `);

      const result = runFunction(mockConsole);

      // Add captured logs to UI
      capturedLogs.forEach(msg => setLogs(prev => [...prev, { type: 'log', message: msg }]));

      // If we reach here, validation passed
      setLogs(prev => [...prev, { type: 'success', message: result || "Challenge Complete!" }]);
      
      setTimeout(() => {
        onSuccess();
      }, 1500);

    } catch (e: any) {
      setLogs(prev => [...prev, { type: 'error', message: e.message }]);
    } finally {
      setIsSolving(false);
    }
  };

  const askAI = async () => {
    setLoadingHint(true);
    // Find last error if exists
    const lastError = logs.slice().reverse().find(l => l.type === 'error');
    const hintText = await GeminiService.getHint(challenge.title, code, lastError ? lastError.message : null);
    setHint(hintText);
    setLoadingHint(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 w-full max-w-5xl h-[85vh] rounded-2xl border border-slate-700 shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-800 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${challenge.difficulty === 'Easy' ? 'bg-green-500' : challenge.difficulty === 'Medium' ? 'bg-yellow-500' : 'bg-red-500'}`} />
            <h2 className="text-xl font-bold text-white tracking-tight">{challenge.title}</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 flex flex-col md:flex-row min-h-0">
          
          {/* Left Panel: Instructions */}
          <div className="w-full md:w-1/3 p-6 border-b md:border-b-0 md:border-r border-slate-700 overflow-y-auto bg-slate-900/50">
            <div className="prose prose-invert prose-sm">
              <h3 className="text-blue-400 font-semibold mb-2">Mission Directive</h3>
              <p className="text-slate-300 mb-6">{challenge.description}</p>
              
              <h3 className="text-purple-400 font-semibold mb-2">Available Tools</h3>
              <ul className="text-slate-400 list-disc pl-4 space-y-1 mb-6">
                <li>JavaScript ES6+</li>
                <li>Console Output</li>
                <li>Logic & Wit</li>
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3">
               <button 
                onClick={askAI} 
                disabled={loadingHint}
                className="flex items-center justify-center gap-2 w-full py-3 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 rounded-lg border border-indigo-500/30 transition-all text-sm font-medium"
              >
                {loadingHint ? <Sparkles className="animate-spin" size={16} /> : <Sparkles size={16} />}
                {loadingHint ? "Consulting AI..." : "Ask AI Tutor for Help"}
              </button>
              
              {hint && (
                <div className="p-4 bg-indigo-900/20 border border-indigo-500/20 rounded-lg animate-in slide-in-from-top-2">
                  <p className="text-indigo-200 text-sm leading-relaxed">
                    <span className="font-bold block mb-1">💡 Hint:</span>
                    {hint}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel: Editor & Console */}
          <div className="w-full md:w-2/3 flex flex-col min-h-0">
            <div className="flex-1 min-h-[300px]">
              <CodeEditor code={code} onChange={setCode} />
            </div>
            <div className="h-48 min-h-[150px]">
              <Console logs={logs} />
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-800 border-t border-slate-700 flex justify-between items-center">
          <span className="text-xs text-slate-500 font-mono hidden sm:inline">Press Run to execute code • Check console for errors</span>
          <button
            onClick={runCode}
            disabled={isSolving}
            className="flex items-center gap-2 px-6 py-2.5 bg-green-600 hover:bg-green-500 text-white rounded-lg font-semibold shadow-lg shadow-green-900/20 transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ml-auto"
          >
            <Play size={18} fill="currentColor" />
            {isSolving ? 'Running...' : 'Run Code'}
          </button>
        </div>

      </div>
    </div>
  );
};

export default ChallengeModal;
