import React from 'react';
import { MagicWandIcon } from './icons/MagicWandIcon';
import { ChatBubbleIcon } from './icons/ChatBubbleIcon';
import { ClipboardListIcon } from './icons/ClipboardListIcon';
import { HomeIcon } from './icons/HomeIcon';
import type { View } from '../App';

interface PageHeaderProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

const NavButton: React.FC<{
  viewName: View;
  label: string;
  icon: React.ReactNode;
  activeView: View;
  onClick: (view: View) => void;
}> = ({ viewName, label, icon, activeView, onClick }) => (
  <button
    onClick={() => onClick(viewName)}
    className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 ${
      activeView === viewName
        ? 'bg-orange-500 text-white'
        : 'text-slate-300 hover:bg-slate-700'
    }`}
    aria-current={activeView === viewName ? 'page' : undefined}
  >
    {icon}
    {label}
  </button>
);

export const PageHeader: React.FC<PageHeaderProps> = ({ activeView, setActiveView }) => {
  const headerStyle: React.CSSProperties = {
    backgroundImage: `
      linear-gradient(to bottom, rgba(15, 23, 42, 0.3), rgba(15, 23, 42, 0.9)),
      url('https://images.unsplash.com/photo-1563226196-02e0a256967e?q=80&w=2070&auto=format&fit=crop')
    `,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  return (
    <header 
      style={headerStyle} 
      className="px-4 md:px-8 border-b border-slate-700/50 z-10"
    >
      <div className={`flex flex-col items-center gap-4 container mx-auto text-center transition-all duration-500 ${activeView === 'welcome' ? 'pt-6 pb-16' : 'py-6'}`}>
        <div className="text-shadow-lg">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">New York City Mayor Zohran Kwame Mamdani's Office.</h1>
          <p className="text-slate-200 text-sm md:text-base">Report Issues , Track my agendas, and let's discuss our communities' priorities.</p>
        </div>
        
        <nav className="flex flex-wrap justify-center items-center gap-2 p-1 bg-slate-800/70 backdrop-blur-sm rounded-lg mt-4">
          <NavButton
            viewName="welcome"
            label="Home"
            icon={<HomeIcon className="w-5 h-5" />}
            activeView={activeView}
            onClick={setActiveView}
          />
          <NavButton
            viewName="agenda"
            label="Mayor's Agenda"
            icon={<ClipboardListIcon className="w-5 h-5" />}
            activeView={activeView}
            onClick={setActiveView}
          />
          <NavButton
            viewName="report"
            label="Submit Visual Report"
            icon={<MagicWandIcon className="w-5 h-5" />}
            activeView={activeView}
            onClick={setActiveView}
          />
          <NavButton
            viewName="chat"
            label="Community Chat"
            icon={<ChatBubbleIcon className="w-5 h-5" />}
            activeView={activeView}
            onClick={setActiveView}
          />
        </nav>
        
        {activeView === 'welcome' && (
          <div className="mt-12 animate-slide-up">
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
              style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}
            >
               Welcome to New York City Mayor Zohran Kwame Mamdani's Office | Community Engagement Hub
            </h2>
            <p
              className="text-lg text-slate-200 max-w-3xl mx-auto"
              style={{ textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}
            >
              This platform is a direct line to the Mayor's office. Your voice is crucial in shaping our city's future. The Mayor is listening. Use the tools below to report issues, track the administration's progress on key initiatives, and engage directly with us. Together, we can build a better New York for everyone.
            </p>
          </div>
        )}
      </div>
    </header>
  );
};