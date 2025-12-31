import React, { useState } from 'react';
import { useContent } from '../ContentContext';
import { SectionWrapper, SectionTitle, Button } from './Shared';
import { Save, Image as ImageIcon, Type, ArrowLeft, Lock, LogOut } from 'lucide-react';
import { PageId } from '../types';

export const AdminPanel: React.FC<{ setPage: (p: PageId) => void }> = ({ setPage }) => {
  const { content, updateContent, lang } = useContent();
  const [activeTab, setActiveTab] = useState<'general' | 'images' | 'traffic' | 'cleaning'>('general');

  // --- Authentication State ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple hardcoded check for demonstration
    if (username === 'admin' && password === 'admin') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Ongeldige inloggegevens (Invalid credentials)');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
  };

  const InputField: React.FC<{ 
    label: string; 
    value: string; 
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    type?: 'text' | 'textarea' 
  }> = ({ label, value, onChange, type = 'text' }) => (
    <div className="mb-6">
      <label className="block text-sm font-bold text-[#11224E] mb-2 uppercase tracking-wide">{label}</label>
      {type === 'textarea' ? (
        <textarea 
          className="w-full p-3 border border-gray-300 rounded focus:border-[#F87B1B] focus:ring-1 focus:ring-[#F87B1B] outline-none"
          rows={4}
          value={value}
          onChange={onChange}
        />
      ) : (
        <input 
          className="w-full p-3 border border-gray-300 rounded focus:border-[#F87B1B] focus:ring-1 focus:ring-[#F87B1B] outline-none"
          type="text"
          value={value}
          onChange={onChange}
        />
      )}
    </div>
  );

  // --- RENDER LOGIN SCREEN ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#11224E] flex items-center justify-center px-4">
        <div className="bg-white w-full max-w-md p-8 rounded-sm shadow-2xl border-t-8 border-[#F87B1B]">
          <div className="text-center mb-8">
            <Lock size={48} className="text-[#11224E] mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-[#11224E] uppercase tracking-wider">TGT CMS Login</h1>
            <p className="text-gray-500 text-sm mt-2">Voer uw inloggegevens in om door te gaan.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Gebruikersnaam</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 bg-gray-50 border border-gray-300 rounded focus:border-[#F87B1B] focus:ring-1 focus:ring-[#F87B1B] outline-none transition-all"
                placeholder="admin"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Wachtwoord</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 bg-gray-50 border border-gray-300 rounded focus:border-[#F87B1B] focus:ring-1 focus:ring-[#F87B1B] outline-none transition-all"
                placeholder="•••••"
              />
            </div>

            {error && (
              <div className="text-red-600 text-sm font-medium bg-red-50 p-3 rounded border border-red-200 text-center">
                {error}
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-[#F87B1B] text-white font-bold py-3 uppercase tracking-wider hover:bg-[#d66610] transition-colors shadow-lg"
            >
              Inloggen
            </button>
          </form>

          <div className="mt-6 text-center">
             <button onClick={() => setPage('home')} className="text-gray-400 hover:text-[#11224E] text-sm underline">
               Terug naar website
             </button>
          </div>
        </div>
      </div>
    );
  }

  // --- RENDER DASHBOARD (Authenticated) ---
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-[#11224E] text-white p-4 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
             <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#11224E] py-2 px-4 text-xs" onClick={() => setPage('home')}>
                <ArrowLeft size={16} className="mr-2 inline" /> Back to Site
             </Button>
             <h1 className="text-xl font-bold tracking-wider hidden sm:block">CMS Admin Panel ({lang.toUpperCase()})</h1>
          </div>
          <div className="flex items-center gap-4">
             <div className="text-xs text-gray-400 hidden md:block">
                Ingelogd als <span className="text-white font-bold">{username}</span>
             </div>
             <button 
               onClick={handleLogout}
               className="flex items-center text-sm bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded transition-colors"
             >
               <LogOut size={16} className="mr-2" /> Logout
             </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-8 px-4 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
           <div className="bg-white rounded-lg shadow-sm overflow-hidden sticky top-24">
              <button 
                onClick={() => setActiveTab('general')}
                className={`w-full text-left p-4 border-b border-gray-100 font-bold flex items-center ${activeTab === 'general' ? 'bg-[#F87B1B] text-white' : 'text-[#11224E] hover:bg-gray-50'}`}
              >
                <Type size={18} className="mr-3" /> General Content
              </button>
              <button 
                onClick={() => setActiveTab('images')}
                className={`w-full text-left p-4 border-b border-gray-100 font-bold flex items-center ${activeTab === 'images' ? 'bg-[#F87B1B] text-white' : 'text-[#11224E] hover:bg-gray-50'}`}
              >
                <ImageIcon size={18} className="mr-3" /> Images
              </button>
              <button 
                onClick={() => setActiveTab('traffic')}
                className={`w-full text-left p-4 border-b border-gray-100 font-bold flex items-center ${activeTab === 'traffic' ? 'bg-[#F87B1B] text-white' : 'text-[#11224E] hover:bg-gray-50'}`}
              >
                <Type size={18} className="mr-3" /> Traffic Page
              </button>
              <button 
                onClick={() => setActiveTab('cleaning')}
                className={`w-full text-left p-4 border-b border-gray-100 font-bold flex items-center ${activeTab === 'cleaning' ? 'bg-[#F87B1B] text-white' : 'text-[#11224E] hover:bg-gray-50'}`}
              >
                <Type size={18} className="mr-3" /> Cleaning Page
              </button>
           </div>
        </div>

        {/* Editor Area */}
        <div className="flex-grow bg-white rounded-lg shadow-sm p-8">
            {activeTab === 'general' && (
              <>
                <h2 className="text-2xl font-bold text-[#11224E] mb-6 pb-2 border-b">Home Page Content</h2>
                <InputField 
                  label="Company Title" 
                  value={content.home.title} 
                  onChange={(e) => updateContent(lang, 'home', 'title', e.target.value)} 
                />
                <InputField 
                  label="Subtitle" 
                  value={content.home.subtitle} 
                  onChange={(e) => updateContent(lang, 'home', 'subtitle', e.target.value)} 
                />
                <InputField 
                  label="Intro Description 1" 
                  value={content.home.description1} 
                  onChange={(e) => updateContent(lang, 'home', 'description1', e.target.value)} 
                  type="textarea"
                />
                <InputField 
                  label="Intro Description 2" 
                  value={content.home.description2} 
                  onChange={(e) => updateContent(lang, 'home', 'description2', e.target.value)} 
                  type="textarea"
                />
              </>
            )}

            {activeTab === 'images' && (
              <>
                <h2 className="text-2xl font-bold text-[#11224E] mb-6 pb-2 border-b">Image Management</h2>
                <div className="bg-blue-50 p-4 mb-6 rounded text-sm text-blue-800 border border-blue-100">
                   <strong>Tip:</strong> Paste URLs from Unsplash or your own hosting server. Changes apply immediately.
                </div>
                <InputField 
                  label="Home Hero Image" 
                  value={content.images.homeHero} 
                  onChange={(e) => updateContent(lang, 'images', 'homeHero', e.target.value)} 
                />
                <img src={content.images.homeHero} alt="Preview" className="w-48 h-28 object-cover mb-6 rounded border shadow-sm" />

                <InputField 
                  label="Traffic Card Image" 
                  value={content.images.trafficCard} 
                  onChange={(e) => updateContent(lang, 'images', 'trafficCard', e.target.value)} 
                />
                <img src={content.images.trafficCard} alt="Preview" className="w-48 h-28 object-cover mb-6 rounded border shadow-sm" />

                <InputField 
                  label="Cleaning Card Image" 
                  value={content.images.cleaningCard} 
                  onChange={(e) => updateContent(lang, 'images', 'cleaningCard', e.target.value)} 
                />
                <img src={content.images.cleaningCard} alt="Preview" className="w-48 h-28 object-cover mb-6 rounded border shadow-sm" />

                <InputField 
                  label="Traffic Hero Image (Detail Page)" 
                  value={content.images.trafficHero} 
                  onChange={(e) => updateContent(lang, 'images', 'trafficHero', e.target.value)} 
                />
                <img src={content.images.trafficHero} alt="Preview" className="w-48 h-28 object-cover mb-6 rounded border shadow-sm" />

                 <InputField 
                  label="Cleaning Hero Image (Detail Page)" 
                  value={content.images.cleaningHero} 
                  onChange={(e) => updateContent(lang, 'images', 'cleaningHero', e.target.value)} 
                />
                <img src={content.images.cleaningHero} alt="Preview" className="w-48 h-28 object-cover mb-6 rounded border shadow-sm" />
              </>
            )}

            {activeTab === 'traffic' && (
              <>
                <h2 className="text-2xl font-bold text-[#11224E] mb-6 pb-2 border-b">Traffic Page Content</h2>
                <InputField 
                  label="Hero Title" 
                  value={content.trafficPage.heroTitle} 
                  onChange={(e) => updateContent(lang, 'trafficPage', 'heroTitle', e.target.value)} 
                />
                <InputField 
                  label="Hero Description" 
                  value={content.trafficPage.heroDesc} 
                  onChange={(e) => updateContent(lang, 'trafficPage', 'heroDesc', e.target.value)} 
                  type="textarea"
                />
                <InputField 
                  label="Compliance Text" 
                  value={content.trafficPage.complianceText} 
                  onChange={(e) => updateContent(lang, 'trafficPage', 'complianceText', e.target.value)} 
                  type="textarea"
                />
              </>
            )}

            {activeTab === 'cleaning' && (
              <>
                 <h2 className="text-2xl font-bold text-[#11224E] mb-6 pb-2 border-b">Cleaning Page Content</h2>
                <InputField 
                  label="Hero Title" 
                  value={content.cleaningPage.heroTitle} 
                  onChange={(e) => updateContent(lang, 'cleaningPage', 'heroTitle', e.target.value)} 
                />
                <InputField 
                  label="Hero Description" 
                  value={content.cleaningPage.heroDesc} 
                  onChange={(e) => updateContent(lang, 'cleaningPage', 'heroDesc', e.target.value)} 
                  type="textarea"
                />
              </>
            )}
        </div>
      </div>
    </div>
  );
};