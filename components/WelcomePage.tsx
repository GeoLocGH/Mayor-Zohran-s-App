import React, { useState } from 'react';
import { ClipboardListIcon } from './icons/ClipboardListIcon';
import { MagicWandIcon } from './icons/MagicWandIcon';
import { ChatBubbleIcon } from './icons/ChatBubbleIcon';
import { AnnouncementBoard } from './AnnouncementBoard';
import { EnvelopeIcon } from './icons/EnvelopeIcon';
import type { View } from '../App';

interface WelcomePageProps {
  setActiveView: (view: View) => void;
}

const ActionCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
  viewName: View;
}> = ({ icon, title, description, onClick, viewName }) => (
  <button
    onClick={onClick}
    aria-label={`Navigate to ${title}`}
    className="bg-slate-800 rounded-lg p-6 shadow-xl border border-slate-700 hover:border-orange-500 hover:bg-slate-700/50 transition-all duration-200 text-left w-full h-full flex flex-col hover:scale-105"
  >
    <div className="flex-shrink-0 flex items-center gap-4 mb-3">
      <div className="bg-slate-700 p-2 rounded-lg">{icon}</div>
      <h3 className="font-bold text-xl text-white">{title}</h3>
    </div>
    <p className="text-slate-400 text-sm flex-grow">{description}</p>
  </button>
);

export const WelcomePage: React.FC<WelcomePageProps> = ({ setActiveView }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && /\S+@\S+\.\S+/.test(email)) {
      console.log('Subscribed with email:', email);
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000); // Reset after 5 seconds
    }
  };

  return (
    <main className="flex-grow animate-fade-in bg-slate-900 flex flex-col">
      <div className="container mx-auto px-4 md:px-8 py-16 flex-grow">
        <div
          className="relative z-10 grid md:grid-cols-3 gap-6 animate-slide-up"
          style={{ animationDelay: '200ms' }}
        >
          <ActionCard
            icon={<ClipboardListIcon className="w-8 h-8 text-orange-400" />}
            title="Mayor's Agenda"
            description="See the key priorities the Mayor's office is currently working on, from infrastructure to public safety. Track the status of active initiatives."
            onClick={() => setActiveView('agenda')}
            viewName="agenda"
          />
          <ActionCard
            icon={<MagicWandIcon className="w-8 h-8 text-orange-400" />}
            title="Submit a Visual Report"
            description="Spotted an issue in your community? Upload a photo, describe the problem, and submit it directly to the relevant city department."
            onClick={() => setActiveView('report')}
            viewName="report"
          />
          <ActionCard
            icon={<ChatBubbleIcon className="w-8 h-8 text-orange-400" />}
            title="Community Chat"
            description="Have a question or want to discuss a community topic? Engage with the Mayor's office AI assistant for information and to share your feedback."
            onClick={() => setActiveView('chat')}
            viewName="chat"
          />
        </div>

        <div className="mt-16 animate-slide-up" style={{ animationDelay: '400ms' }}>
          <AnnouncementBoard />
        </div>
        
        <div className="mt-16 animate-slide-up" style={{ animationDelay: '600ms' }}>
          <div className="max-w-2xl mx-auto bg-slate-800 rounded-lg p-8 shadow-xl border border-slate-700">
            <div className="flex items-center gap-4 mb-4">
                <div className="bg-slate-700 p-2 rounded-lg">
                    <EnvelopeIcon className="w-8 h-8 text-orange-400" />
                </div>
                <div>
                    <h3 className="font-bold text-xl text-white">Stay Informed</h3>
                    <p className="text-slate-400 text-sm">Subscribe to our weekly newsletter for updates on the Mayor's agenda and community events.</p>
                </div>
            </div>
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 mt-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-grow w-full bg-slate-700 text-white placeholder-slate-400 rounded-md px-4 py-3 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                  aria-label="Email for newsletter"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-orange-500 text-white font-semibold rounded-md hover:bg-orange-600 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-300"
                >
                  Subscribe
                </button>
              </form>
            ) : (
              <p className="text-green-400 text-center font-semibold mt-4 bg-green-900/50 p-3 rounded-md">
                Thank you for subscribing!
              </p>
            )}
          </div>
        </div>
      </div>
       <footer className="text-center py-8 text-sm text-slate-500 border-t border-slate-800 mt-auto">
          <p>&copy; {new Date().getFullYear()} New York City Mayor Zohran Kwame Mamdani's Office. All Rights Reserved.</p>
       </footer>
    </main>
  );
};
