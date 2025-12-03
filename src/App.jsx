import React, { useState } from 'react';
import TopBar from './components/layout/TopBar';
import FlowCanvas from './components/canvas/FlowCanvas';

function App() {
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className={theme === 'dark' ? 'dark h-screen w-screen' : 'h-screen w-screen'}>
      <div className="flex flex-col h-full w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden transition-colors duration-200">
        <TopBar theme={theme} toggleTheme={toggleTheme} />
        <div className="flex-1">
          <FlowCanvas theme={theme} />
        </div>
      </div>
    </div>
  );
}

export default App;
