import React, { useState } from 'react';
import { useContent } from '../ContentContext';
import { Button } from './Shared';
import {
  Save, Image as ImageIcon, Type, ArrowLeft, Lock, LogOut,
  Home, Navigation, Layers, Award, ListOrdered, DollarSign,
  Car, Sparkles, Phone, FileText, Plus, Trash2, Globe, Upload, Loader2, CheckCircle, AlertCircle
} from 'lucide-react';
import { PageId, Language } from '../types';
import { uploadImage } from '../supabaseClient';

type TabId = 'home' | 'nav' | 'divisions' | 'values' | 'method' | 'rates' | 'traffic' | 'cleaning' | 'contact' | 'footer' | 'images';

const TABS: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'nav', label: 'Navigation', icon: Navigation },
  { id: 'divisions', label: 'Divisions', icon: Layers },
  { id: 'values', label: 'Core Values', icon: Award },
  { id: 'method', label: 'Methodology', icon: ListOrdered },
  { id: 'rates', label: 'Rates', icon: DollarSign },
  { id: 'traffic', label: 'Traffic Page', icon: Car },
  { id: 'cleaning', label: 'Cleaning Page', icon: Sparkles },
  { id: 'contact', label: 'Contact', icon: Phone },
  { id: 'footer', label: 'Footer', icon: FileText },
  { id: 'images', label: 'Images', icon: ImageIcon },
];

export const AdminPanel: React.FC<{ setPage: (p: PageId) => void }> = ({ setPage }) => {
  const { content, updateContent, updateNestedContent, updateArrayItem, addArrayItem, removeArrayItem, lang, setLang, isLoading, isSaving, saveToDatabase, hasUnsavedChanges } = useContent();
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSave = async () => {
    const success = await saveToDatabase();
    if (success) {
      setSaveMessage({ type: 'success', text: 'Changes saved successfully!' });
    } else {
      setSaveMessage({ type: 'error', text: 'Failed to save. Check console for errors.' });
    }
    setTimeout(() => setSaveMessage(null), 3000);
  };

  // --- Authentication State ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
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

  // --- Reusable Components ---
  const InputField: React.FC<{
    label: string;
    value: string;
    onChange: (val: string) => void;
    type?: 'text' | 'textarea';
    placeholder?: string;
  }> = ({ label, value, onChange, type = 'text', placeholder }) => (
    <div className="mb-4">
      <label className="block text-sm font-bold text-[#11224E] mb-2 uppercase tracking-wide">{label}</label>
      {type === 'textarea' ? (
        <textarea
          className="w-full p-3 border border-gray-300 rounded focus:border-[#F87B1B] focus:ring-1 focus:ring-[#F87B1B] outline-none resize-none"
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      ) : (
        <input
          className="w-full p-3 border border-gray-300 rounded focus:border-[#F87B1B] focus:ring-1 focus:ring-[#F87B1B] outline-none"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}
    </div>
  );

  const SectionHeader: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
    <div className="mb-6 pb-4 border-b border-gray-200">
      <h2 className="text-2xl font-bold text-[#11224E]">{title}</h2>
      {subtitle && <p className="text-gray-500 text-sm mt-1">{subtitle}</p>}
    </div>
  );

  const ArrayItemCard: React.FC<{
    children: React.ReactNode;
    onRemove: () => void;
    index: number;
  }> = ({ children, onRemove, index }) => (
    <div className="bg-gray-50 p-4 rounded-lg mb-3 border border-gray-200 relative">
      <span className="absolute top-2 left-2 text-xs font-bold text-gray-400">#{index + 1}</span>
      <button
        onClick={onRemove}
        className="absolute top-2 right-2 text-red-500 hover:text-red-700 p-1"
        title="Remove"
      >
        <Trash2 size={16} />
      </button>
      <div className="pt-4">{children}</div>
    </div>
  );

  const AddButton: React.FC<{ onClick: () => void; label: string }> = ({ onClick, label }) => (
    <button
      onClick={onClick}
      className="flex items-center gap-2 text-[#F87B1B] hover:text-[#d66610] font-bold text-sm mt-4"
    >
      <Plus size={18} /> {label}
    </button>
  );

  // Image Upload Component
  const ImageUploadField: React.FC<{
    label: string;
    value: string;
    onChange: (val: string) => void;
  }> = ({ label, value, onChange }) => {
    const [isUploading, setIsUploading] = useState(false);
    const [isDragOver, setIsDragOver] = useState(false);
    const [uploadSuccess, setUploadSuccess] = useState(false);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleFileChange = async (file: File) => {
      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
      }

      setIsUploading(true);
      setUploadSuccess(false);

      try {
        // Upload to Supabase Storage
        const imagePath = label.toLowerCase().replace(/\s+/g, '_');
        const publicUrl = await uploadImage(file, imagePath);

        if (publicUrl) {
          onChange(publicUrl);
          setUploadSuccess(true);
          setTimeout(() => setUploadSuccess(false), 2000);
        } else {
          // Fallback to Base64 if Supabase upload fails
          const reader = new FileReader();
          reader.onload = (e) => {
            const base64 = e.target?.result as string;
            onChange(base64);
            setUploadSuccess(true);
            setTimeout(() => setUploadSuccess(false), 2000);
          };
          reader.readAsDataURL(file);
        }
      } catch (error) {
        alert('Error uploading image');
      } finally {
        setIsUploading(false);
      }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFileChange(file);
    };

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files?.[0];
      if (file) handleFileChange(file);
    };

    const handleDragOver = (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(true);
    };

    const handleDragLeave = () => {
      setIsDragOver(false);
    };

    return (
      <div className="mb-6">
        <label className="block text-sm font-bold text-[#11224E] mb-2 uppercase tracking-wide">{label}</label>

        {/* Upload Zone */}
        <div
          onClick={() => fileInputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`
            relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all
            ${isDragOver ? 'border-[#F87B1B] bg-orange-50' : 'border-gray-300 hover:border-[#F87B1B] hover:bg-gray-50'}
            ${isUploading ? 'pointer-events-none opacity-50' : ''}
          `}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleInputChange}
            className="hidden"
          />

          {isUploading ? (
            <div className="flex flex-col items-center gap-2">
              <Loader2 size={32} className="text-[#F87B1B] animate-spin" />
              <span className="text-gray-600">Uploading...</span>
            </div>
          ) : uploadSuccess ? (
            <div className="flex flex-col items-center gap-2">
              <CheckCircle size={32} className="text-green-500" />
              <span className="text-green-600 font-medium">Upload Successful!</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <Upload size={32} className="text-gray-400" />
              <span className="text-gray-600">Click or drag image here to upload</span>
              <span className="text-xs text-gray-400">Supports JPG, PNG, GIF, WebP</span>
            </div>
          )}
        </div>

        {/* Preview */}
        {value && (
          <div className="mt-4">
            <img
              src={value}
              alt="Preview"
              className="w-full max-w-md h-40 object-cover rounded border shadow-sm"
            />
          </div>
        )}
      </div>
    );
  };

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

  // --- TAB CONTENT RENDERERS ---
  const renderHomeTab = () => (
    <>
      <SectionHeader title="Home Page Content" subtitle="Edit the main landing page content" />
      <InputField label="Tag / Badge" value={content.home.tag} onChange={(v) => updateContent(lang, 'home', 'tag', v)} />
      <InputField label="Title" value={content.home.title} onChange={(v) => updateContent(lang, 'home', 'title', v)} />
      <InputField label="Subtitle" value={content.home.subtitle} onChange={(v) => updateContent(lang, 'home', 'subtitle', v)} />
      <InputField label="Description 1" value={content.home.description1} onChange={(v) => updateContent(lang, 'home', 'description1', v)} type="textarea" />
      <InputField label="Description 2" value={content.home.description2} onChange={(v) => updateContent(lang, 'home', 'description2', v)} type="textarea" />
      <InputField label="Primary CTA Button" value={content.home.ctaPrimary} onChange={(v) => updateContent(lang, 'home', 'ctaPrimary', v)} />
      <InputField label="Secondary CTA Button" value={content.home.ctaSecondary} onChange={(v) => updateContent(lang, 'home', 'ctaSecondary', v)} />
    </>
  );

  const renderNavTab = () => (
    <>
      <SectionHeader title="Navigation Labels" subtitle="Edit the navigation menu items" />
      <InputField label="Home" value={content.nav.home} onChange={(v) => updateContent(lang, 'nav', 'home', v)} />
      <InputField label="Traffic Page" value={content.nav.traffic} onChange={(v) => updateContent(lang, 'nav', 'traffic', v)} />
      <InputField label="Cleaning Page" value={content.nav.cleaning} onChange={(v) => updateContent(lang, 'nav', 'cleaning', v)} />
      <InputField label="Contact" value={content.nav.contact} onChange={(v) => updateContent(lang, 'nav', 'contact', v)} />
    </>
  );

  const renderDivisionsTab = () => (
    <>
      <SectionHeader title="Divisions Overview" subtitle="Edit the two division cards on the home page" />

      <h3 className="text-lg font-bold text-[#11224E] mb-4 mt-6">Traffic Division</h3>
      <InputField label="Title" value={content.divisions.traffic.title} onChange={(v) => updateNestedContent(lang, 'divisions', 'traffic', 'title', v)} />
      <InputField label="Description" value={content.divisions.traffic.desc} onChange={(v) => updateNestedContent(lang, 'divisions', 'traffic', 'desc', v)} type="textarea" />
      <InputField label="Link Text" value={content.divisions.traffic.link} onChange={(v) => updateNestedContent(lang, 'divisions', 'traffic', 'link', v)} />

      <h3 className="text-lg font-bold text-[#11224E] mb-4 mt-8">Cleaning Division</h3>
      <InputField label="Title" value={content.divisions.cleaning.title} onChange={(v) => updateNestedContent(lang, 'divisions', 'cleaning', 'title', v)} />
      <InputField label="Description" value={content.divisions.cleaning.desc} onChange={(v) => updateNestedContent(lang, 'divisions', 'cleaning', 'desc', v)} type="textarea" />
      <InputField label="Link Text" value={content.divisions.cleaning.link} onChange={(v) => updateNestedContent(lang, 'divisions', 'cleaning', 'link', v)} />
    </>
  );

  const renderValuesTab = () => (
    <>
      <SectionHeader title="Core Values" subtitle="Edit or add/remove core values" />
      <InputField label="Section Title" value={content.values.title} onChange={(v) => updateContent(lang, 'values', 'title', v)} />

      <h3 className="text-lg font-bold text-[#11224E] mb-4 mt-6">Values List</h3>
      {content.values.labels.map((label, idx) => (
        <ArrayItemCard key={idx} index={idx} onRemove={() => removeArrayItem(lang, 'values', 'labels', idx)}>
          <input
            className="w-full p-2 border border-gray-300 rounded"
            value={label}
            onChange={(e) => updateArrayItem(lang, 'values', 'labels', idx, e.target.value)}
          />
        </ArrayItemCard>
      ))}
      <AddButton onClick={() => addArrayItem(lang, 'values', 'labels', 'New Value')} label="Add Value" />
    </>
  );

  const renderMethodTab = () => (
    <>
      <SectionHeader title="Methodology (Werkwijze)" subtitle="Edit the 4 methodology steps" />
      <InputField label="Section Title" value={content.method.title} onChange={(v) => updateContent(lang, 'method', 'title', v)} />
      <InputField label="Section Subtitle" value={content.method.subtitle} onChange={(v) => updateContent(lang, 'method', 'subtitle', v)} />

      <h3 className="text-lg font-bold text-[#11224E] mb-4 mt-6">Steps</h3>
      {content.method.steps.map((step, idx) => (
        <ArrayItemCard key={idx} index={idx} onRemove={() => removeArrayItem(lang, 'method', 'steps', idx)}>
          <InputField
            label="Title"
            value={step.title}
            onChange={(v) => updateArrayItem(lang, 'method', 'steps', idx, { ...step, title: v })}
          />
          <InputField
            label="Description"
            value={step.desc}
            onChange={(v) => updateArrayItem(lang, 'method', 'steps', idx, { ...step, desc: v })}
          />
        </ArrayItemCard>
      ))}
      <AddButton onClick={() => addArrayItem(lang, 'method', 'steps', { title: 'New Step', desc: 'Description' })} label="Add Step" />
    </>
  );

  const renderRatesTab = () => (
    <>
      <SectionHeader title="Rates (Tarieven)" subtitle="Edit pricing information" />
      <InputField label="Section Title" value={content.rates.title} onChange={(v) => updateContent(lang, 'rates', 'title', v)} />

      <h3 className="text-lg font-bold text-[#11224E] mb-4 mt-6">Traffic Rates</h3>
      <InputField label="Title" value={content.rates.traffic.title} onChange={(v) => updateNestedContent(lang, 'rates', 'traffic', 'title', v)} />
      <InputField label="Price" value={content.rates.traffic.price} onChange={(v) => updateNestedContent(lang, 'rates', 'traffic', 'price', v)} />
      <InputField label="Subtitle" value={content.rates.traffic.sub} onChange={(v) => updateNestedContent(lang, 'rates', 'traffic', 'sub', v)} />

      <h3 className="text-lg font-bold text-[#11224E] mb-4 mt-8">Cleaning Rates</h3>
      <InputField label="Title" value={content.rates.cleaning.title} onChange={(v) => updateNestedContent(lang, 'rates', 'cleaning', 'title', v)} />
      {content.rates.cleaning.items.map((item, idx) => (
        <ArrayItemCard key={idx} index={idx} onRemove={() => removeArrayItem(lang, 'rates', 'cleaning', idx)}>
          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Service"
              value={item.l}
              onChange={(v) => {
                const items = [...content.rates.cleaning.items];
                items[idx] = { ...item, l: v };
                updateNestedContent(lang, 'rates', 'cleaning', 'items', items);
              }}
            />
            <InputField
              label="Price"
              value={item.p}
              onChange={(v) => {
                const items = [...content.rates.cleaning.items];
                items[idx] = { ...item, p: v };
                updateNestedContent(lang, 'rates', 'cleaning', 'items', items);
              }}
            />
          </div>
        </ArrayItemCard>
      ))}
      <AddButton
        onClick={() => {
          const items = [...content.rates.cleaning.items, { l: 'New Service', p: 'Price' }];
          updateNestedContent(lang, 'rates', 'cleaning', 'items', items);
        }}
        label="Add Rate Item"
      />

      <h3 className="text-lg font-bold text-[#11224E] mb-4 mt-8">Disclaimer</h3>
      <InputField label="Disclaimer Text" value={content.rates.disclaimer} onChange={(v) => updateContent(lang, 'rates', 'disclaimer', v)} type="textarea" />
    </>
  );

  const renderTrafficTab = () => (
    <>
      <SectionHeader title="Traffic Page" subtitle="Edit the traffic division page content" />
      <InputField label="Hero Title" value={content.trafficPage.heroTitle} onChange={(v) => updateContent(lang, 'trafficPage', 'heroTitle', v)} />
      <InputField label="Hero Description" value={content.trafficPage.heroDesc} onChange={(v) => updateContent(lang, 'trafficPage', 'heroDesc', v)} type="textarea" />
      <InputField label="Services Section Title" value={content.trafficPage.servicesTitle} onChange={(v) => updateContent(lang, 'trafficPage', 'servicesTitle', v)} />

      <h3 className="text-lg font-bold text-[#11224E] mb-4 mt-6">Services</h3>
      {content.trafficPage.services.map((service, idx) => (
        <ArrayItemCard key={idx} index={idx} onRemove={() => removeArrayItem(lang, 'trafficPage', 'services', idx)}>
          <InputField
            label="Title"
            value={service.title}
            onChange={(v) => updateArrayItem(lang, 'trafficPage', 'services', idx, { ...service, title: v })}
          />
          <InputField
            label="Description"
            value={service.desc}
            onChange={(v) => updateArrayItem(lang, 'trafficPage', 'services', idx, { ...service, desc: v })}
          />
        </ArrayItemCard>
      ))}
      <AddButton onClick={() => addArrayItem(lang, 'trafficPage', 'services', { title: 'New Service', desc: 'Description' })} label="Add Service" />

      <h3 className="text-lg font-bold text-[#11224E] mb-4 mt-8">Compliance Section</h3>
      <InputField label="Compliance Title" value={content.trafficPage.complianceTitle} onChange={(v) => updateContent(lang, 'trafficPage', 'complianceTitle', v)} />
      <InputField label="Compliance Text" value={content.trafficPage.complianceText} onChange={(v) => updateContent(lang, 'trafficPage', 'complianceText', v)} type="textarea" />

      <h3 className="text-lg font-bold text-[#11224E] mb-4 mt-8">Gallery & Targets</h3>
      <InputField label="Gallery Title" value={content.trafficPage.galleryTitle} onChange={(v) => updateContent(lang, 'trafficPage', 'galleryTitle', v)} />
      <InputField label="Targets Title" value={content.trafficPage.targetsTitle} onChange={(v) => updateContent(lang, 'trafficPage', 'targetsTitle', v)} />

      <h3 className="text-sm font-bold text-gray-600 mb-2 mt-4">Target Groups</h3>
      {content.trafficPage.targets.map((target, idx) => (
        <div key={idx} className="flex items-center gap-2 mb-2">
          <input
            className="flex-1 p-2 border border-gray-300 rounded"
            value={target}
            onChange={(e) => updateArrayItem(lang, 'trafficPage', 'targets', idx, e.target.value)}
          />
          <button onClick={() => removeArrayItem(lang, 'trafficPage', 'targets', idx)} className="text-red-500 hover:text-red-700 p-2">
            <Trash2 size={16} />
          </button>
        </div>
      ))}
      <AddButton onClick={() => addArrayItem(lang, 'trafficPage', 'targets', 'New Target')} label="Add Target" />
    </>
  );

  const renderCleaningTab = () => (
    <>
      <SectionHeader title="Cleaning Page" subtitle="Edit the cleaning division page content" />
      <InputField label="Hero Title" value={content.cleaningPage.heroTitle} onChange={(v) => updateContent(lang, 'cleaningPage', 'heroTitle', v)} />
      <InputField label="Hero Description" value={content.cleaningPage.heroDesc} onChange={(v) => updateContent(lang, 'cleaningPage', 'heroDesc', v)} type="textarea" />
      <InputField label="Services Section Title" value={content.cleaningPage.servicesTitle} onChange={(v) => updateContent(lang, 'cleaningPage', 'servicesTitle', v)} />

      <h3 className="text-lg font-bold text-[#11224E] mb-4 mt-6">Services</h3>
      {content.cleaningPage.services.map((service, idx) => (
        <ArrayItemCard key={idx} index={idx} onRemove={() => removeArrayItem(lang, 'cleaningPage', 'services', idx)}>
          <InputField
            label="Title"
            value={service.title}
            onChange={(v) => updateArrayItem(lang, 'cleaningPage', 'services', idx, { ...service, title: v })}
          />
          <InputField
            label="Description"
            value={service.desc}
            onChange={(v) => updateArrayItem(lang, 'cleaningPage', 'services', idx, { ...service, desc: v })}
          />
        </ArrayItemCard>
      ))}
      <AddButton onClick={() => addArrayItem(lang, 'cleaningPage', 'services', { title: 'New Service', desc: 'Description' })} label="Add Service" />

      <h3 className="text-lg font-bold text-[#11224E] mb-4 mt-8">Gallery & Targets</h3>
      <InputField label="Gallery Title" value={content.cleaningPage.galleryTitle} onChange={(v) => updateContent(lang, 'cleaningPage', 'galleryTitle', v)} />
      <InputField label="Targets Title" value={content.cleaningPage.targetsTitle} onChange={(v) => updateContent(lang, 'cleaningPage', 'targetsTitle', v)} />

      <h3 className="text-sm font-bold text-gray-600 mb-2 mt-4">Target Groups</h3>
      {content.cleaningPage.targets.map((target, idx) => (
        <div key={idx} className="flex items-center gap-2 mb-2">
          <input
            className="flex-1 p-2 border border-gray-300 rounded"
            value={target}
            onChange={(e) => updateArrayItem(lang, 'cleaningPage', 'targets', idx, e.target.value)}
          />
          <button onClick={() => removeArrayItem(lang, 'cleaningPage', 'targets', idx)} className="text-red-500 hover:text-red-700 p-2">
            <Trash2 size={16} />
          </button>
        </div>
      ))}
      <AddButton onClick={() => addArrayItem(lang, 'cleaningPage', 'targets', 'New Target')} label="Add Target" />
    </>
  );

  const renderContactTab = () => (
    <>
      <SectionHeader title="Contact Section" subtitle="Edit contact page content and form labels" />
      <InputField label="Section Title" value={content.contact.title} onChange={(v) => updateContent(lang, 'contact', 'title', v)} />
      <InputField label="Intro Text" value={content.contact.intro} onChange={(v) => updateContent(lang, 'contact', 'intro', v)} type="textarea" />

      <h3 className="text-lg font-bold text-[#11224E] mb-4 mt-6">Form Labels</h3>
      <InputField label="Address Label" value={content.contact.labels.address} onChange={(v) => updateNestedContent(lang, 'contact', 'labels', 'address', v)} />
      <InputField label="Phone Label" value={content.contact.labels.phone} onChange={(v) => updateNestedContent(lang, 'contact', 'labels', 'phone', v)} />
      <InputField label="Email Label" value={content.contact.labels.email} onChange={(v) => updateNestedContent(lang, 'contact', 'labels', 'email', v)} />
      <InputField label="Form Title" value={content.contact.labels.formTitle} onChange={(v) => updateNestedContent(lang, 'contact', 'labels', 'formTitle', v)} />
      <InputField label="Name Field" value={content.contact.labels.name} onChange={(v) => updateNestedContent(lang, 'contact', 'labels', 'name', v)} />
      <InputField label="Subject Field" value={content.contact.labels.subject} onChange={(v) => updateNestedContent(lang, 'contact', 'labels', 'subject', v)} />
      <InputField label="Message Field" value={content.contact.labels.message} onChange={(v) => updateNestedContent(lang, 'contact', 'labels', 'message', v)} />
      <InputField label="Send Button" value={content.contact.labels.send} onChange={(v) => updateNestedContent(lang, 'contact', 'labels', 'send', v)} />
    </>
  );

  const renderFooterTab = () => (
    <>
      <SectionHeader title="Footer Content" subtitle="Edit footer text and legal information" />
      <InputField label="Company Name" value={content.footer.company} onChange={(v) => updateContent(lang, 'footer', 'company', v)} />
      <InputField label="Description" value={content.footer.desc} onChange={(v) => updateContent(lang, 'footer', 'desc', v)} type="textarea" />
      <InputField label="Legal Section Title" value={content.footer.legalTitle} onChange={(v) => updateContent(lang, 'footer', 'legalTitle', v)} />
      <InputField label="Trade Names Title" value={content.footer.tradeNames} onChange={(v) => updateContent(lang, 'footer', 'tradeNames', v)} />
      <InputField label="Rights Text" value={content.footer.rights} onChange={(v) => updateContent(lang, 'footer', 'rights', v)} />

      <h3 className="text-lg font-bold text-[#11224E] mb-4 mt-6">Legal Links</h3>
      <InputField label="Terms" value={content.footer.links.terms} onChange={(v) => updateNestedContent(lang, 'footer', 'links', 'terms', v)} />
      <InputField label="Privacy" value={content.footer.links.privacy} onChange={(v) => updateNestedContent(lang, 'footer', 'links', 'privacy', v)} />
      <InputField label="Cookies" value={content.footer.links.cookies} onChange={(v) => updateNestedContent(lang, 'footer', 'links', 'cookies', v)} />
    </>
  );

  const renderImagesTab = () => (
    <>
      <SectionHeader title="Image Management" subtitle="Upload images directly from your computer" />
      <div className="bg-blue-50 p-4 mb-6 rounded text-sm text-blue-800 border border-blue-100">
        <strong>Tip:</strong> Click or drag images to upload. Use high-quality images (1600px width recommended for hero images). Supported formats: JPG, PNG, GIF, WebP.
      </div>

      <div className="space-y-8">
        <ImageUploadField label="Home Hero Image" value={content.images.homeHero} onChange={(v) => updateContent(lang, 'images', 'homeHero', v)} />
        <ImageUploadField label="Traffic Card Image" value={content.images.trafficCard} onChange={(v) => updateContent(lang, 'images', 'trafficCard', v)} />
        <ImageUploadField label="Cleaning Card Image" value={content.images.cleaningCard} onChange={(v) => updateContent(lang, 'images', 'cleaningCard', v)} />
        <ImageUploadField label="Traffic Hero Image" value={content.images.trafficHero} onChange={(v) => updateContent(lang, 'images', 'trafficHero', v)} />
        <ImageUploadField label="Cleaning Hero Image" value={content.images.cleaningHero} onChange={(v) => updateContent(lang, 'images', 'cleaningHero', v)} />
      </div>
    </>
  );

  // --- RENDER DASHBOARD ---
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navigation */}
      <nav className="bg-[#11224E] text-white p-4 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#11224E] py-2 px-4 text-xs" onClick={() => setPage('home')}>
              <ArrowLeft size={16} className="mr-2 inline" /> Terug naar Site
            </Button>
            <h1 className="text-xl font-bold tracking-wider hidden sm:block">TGT CMS</h1>
          </div>
          <div className="flex items-center gap-4">
            {/* Save Message */}
            {saveMessage && (
              <div className={`flex items-center gap-2 px-3 py-2 rounded text-sm ${saveMessage.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
                }`}>
                {saveMessage.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                {saveMessage.text}
              </div>
            )}

            {/* Save Button */}
            <button
              onClick={handleSave}
              disabled={isSaving || !hasUnsavedChanges}
              className={`flex items-center text-sm px-4 py-2 rounded transition-colors font-bold ${hasUnsavedChanges
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-gray-500 text-gray-300 cursor-not-allowed'
                }`}
            >
              {isSaving ? (
                <>
                  <Loader2 size={16} className="mr-2 animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <Save size={16} className="mr-2" />
                  {hasUnsavedChanges ? 'Save Changes' : 'Saved'}
                </>
              )}
            </button>

            {/* Language Toggle */}
            <div className="flex items-center gap-2 bg-[#0d1b3e] px-3 py-2 rounded">
              <Globe size={16} className="text-[#F87B1B]" />
              <button
                onClick={() => setLang('nl')}
                className={`text-xs font-bold px-2 py-1 rounded ${lang === 'nl' ? 'bg-[#F87B1B] text-white' : 'text-gray-300 hover:text-white'}`}
              >
                NL
              </button>
              <button
                onClick={() => setLang('en')}
                className={`text-xs font-bold px-2 py-1 rounded ${lang === 'en' ? 'bg-[#F87B1B] text-white' : 'text-gray-300 hover:text-white'}`}
              >
                EN
              </button>
            </div>
            <div className="text-xs text-gray-400 hidden md:block">
              Editing: <span className="text-white font-bold">{lang === 'nl' ? 'Dutch' : 'English'}</span>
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

      <div className="max-w-7xl mx-auto py-8 px-4 flex flex-col lg:flex-row gap-8">

        {/* Sidebar */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden sticky top-24">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left p-4 border-b border-gray-100 font-bold flex items-center text-sm ${activeTab === tab.id ? 'bg-[#F87B1B] text-white' : 'text-[#11224E] hover:bg-gray-50'
                    }`}
                >
                  <Icon size={18} className="mr-3" /> {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editor Area */}
        <div className="flex-grow bg-white rounded-lg shadow-sm p-8 overflow-auto max-h-[calc(100vh-12rem)]">
          {activeTab === 'home' && renderHomeTab()}
          {activeTab === 'nav' && renderNavTab()}
          {activeTab === 'divisions' && renderDivisionsTab()}
          {activeTab === 'values' && renderValuesTab()}
          {activeTab === 'method' && renderMethodTab()}
          {activeTab === 'rates' && renderRatesTab()}
          {activeTab === 'traffic' && renderTrafficTab()}
          {activeTab === 'cleaning' && renderCleaningTab()}
          {activeTab === 'contact' && renderContactTab()}
          {activeTab === 'footer' && renderFooterTab()}
          {activeTab === 'images' && renderImagesTab()}
        </div>
      </div>
    </div>
  );
};