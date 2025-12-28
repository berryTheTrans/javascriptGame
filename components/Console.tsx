import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../types';
import { Terminal } from 'lucide-react';

interface ConsoleProps {
  logs: LogEntry[];
}

const Console: React.FC<ConsoleProps> = ({ logs }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="w-full h-full bg-slate-950 flex flex-col font-mono text-xs sm:text-sm border-t border-slate-800">
      <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center gap-2 text-slate-400">
        <Terminal size={14} />
        <span className="uppercase tracking-wider text-xs">Console Output</span>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {logs.length === 0 && (
          <div className="text-slate-600 italic">Ready for input...</div>
        )}
        {logs.map((log, i) => (
          <div key={i} className={`
            ${log.type === 'error' ? 'text-red-400' : ''}
            ${log.type === 'success' ? 'text-emerald-400 font-bold' : ''}
            ${log.type === 'system' ? 'text-blue-400 italic' : ''}
            ${log.type === 'log' ? 'text-slate-300' : ''}
            break-words
          `}>
            <span className="opacity-50 mr-2">{'>'}</span>
            {log.message}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

export default Console;
