import React, { useState, useRef, useEffect } from 'react';
import { Handle, Position } from 'reactflow';

const QueryNode = ({ data }) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Ref to hold the interval ID so we can clear it if the component unmounts
  const streamInterval = useRef(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamInterval.current) clearInterval(streamInterval.current);
    };
  }, []);

  const handleRun = async () => {
    if (!query.trim()) return;

    setIsLoading(true);
    setResponse(''); // Clear previous response

    try {
      const res = await fetch("http://localhost:8000/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) throw new Error("Network error");

      const data = await res.json();
      const fullText = data.response;

      // Simulate streaming
      let i = 0;
      streamInterval.current = setInterval(() => {
        i++;
        setResponse(fullText.slice(0, i));

        if (i >= fullText.length) {
          clearInterval(streamInterval.current);
          setIsLoading(false);
        }
      }, 20);

    } catch (error) {
      console.error(error);
      setResponse("Error processing query. Please ensure the backend is running.");
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="rounded-xl shadow-lg w-80 overflow-hidden transition-colors duration-200"
      style={{
        background: 'var(--node-bg)',
        color: 'var(--node-text)',
        border: '1px solid var(--node-border)',
      }}
    >
      <Handle type="target" position={Position.Top} className="!bg-slate-400" />

      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-slate-700/50" style={{ borderColor: 'var(--node-border)' }}>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-base">Query Node</h3>
          <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
            API
          </span>
        </div>
        <p className="text-xs opacity-70 mt-1">Send a query to backend</p>
      </div>

      {/* Body */}
      <div className="p-4 space-y-4">
        
        {/* Input Area */}
        <div>
          <label className="block text-xs font-medium mb-1 opacity-80">
            Prompt
          </label>
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="nodrag w-full rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 bg-black/5 dark:bg-black/20 border border-transparent resize-none"
            rows={3}
            placeholder="What would you like to ask?"
            disabled={isLoading}
            style={{ color: 'var(--node-text)' }}
          />
        </div>

        {/* Action Button */}
        <button
          onClick={handleRun}
          disabled={isLoading || !query.trim()}
          className={`w-full py-2 px-4 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2
            ${isLoading || !query.trim() 
              ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm'
            }`}
        >
          {isLoading ? 'Processing...' : 'Run Query'}
        </button>

        {/* Output Box */}
        {(response || isLoading) && (
          <div className="mt-2">
            <label className="block text-xs font-medium mb-1 opacity-80">
              Response
            </label>
            <div 
              className="w-full h-32 rounded-md p-3 text-sm overflow-y-auto bg-black/5 dark:bg-black/30 font-mono leading-relaxed"
              style={{ border: '1px solid var(--node-border)' }}
            >
               {response}
               {isLoading && <span className="animate-pulse inline-block w-1.5 h-4 ml-1 bg-indigo-500 align-middle"></span>}
            </div>
          </div>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} className="!bg-slate-400" />
    </div>
  );
};

export default QueryNode;