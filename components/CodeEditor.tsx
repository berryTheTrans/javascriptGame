import React from 'react';

interface CodeEditorProps {
  code: string;
  onChange: (val: string) => void;
  disabled?: boolean;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ code, onChange, disabled }) => {
  return (
    <div className="w-full h-full flex flex-col font-mono text-sm">
      <div className="bg-slate-800 text-slate-400 px-4 py-2 text-xs uppercase tracking-wider border-b border-slate-700 flex justify-between items-center">
        <span>script.js</span>
        <span className="text-slate-500">JS</span>
      </div>
      <textarea
        value={code}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        spellCheck={false}
        className="flex-1 bg-slate-900 text-blue-100 p-4 outline-none resize-none leading-relaxed"
        placeholder="// Write your code here..."
      />
    </div>
  );
};

export default CodeEditor;
