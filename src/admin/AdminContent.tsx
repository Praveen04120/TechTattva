import React, { useState } from 'react';
import { Save, CheckCircle2 } from 'lucide-react';
import { StorageService } from '../data/storage';
import type { WebsiteSettings, StatisticData } from '../types';

interface AdminContentProps {
  settings: WebsiteSettings;
  stats: StatisticData;
}

export const AdminContent: React.FC<AdminContentProps> = ({ settings, stats }) => {
  const [settingsForm, setSettingsForm] = useState<WebsiteSettings>(settings);
  const [statsForm, setStatsForm] = useState<StatisticData>(stats);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    StorageService.saveSettings(settingsForm);
    StorageService.saveStats(statsForm);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900">
            Website Content & Settings
          </h1>
          <p className="text-xs text-slate-500">
            Edit main homepage text, community statistics counters, vision, mission, and social media URLs.
          </p>
        </div>

        {savedSuccess && (
          <div className="px-4 py-2 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-2 shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Settings Saved Live!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Statistics Counters Edit */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-base font-bold font-heading text-slate-900 pb-2 border-b border-slate-100">
            Statistics Counters (Live Frontend Counters)
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Active Members Count</label>
              <input
                type="number"
                value={statsForm.activeMembers}
                onChange={(e) => setStatsForm({ ...statsForm, activeMembers: Number(e.target.value) })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold text-blue-600"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Hackathon Partnerships</label>
              <input
                type="number"
                value={statsForm.hackathonPartnerships}
                onChange={(e) => setStatsForm({ ...statsForm, hackathonPartnerships: Number(e.target.value) })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold text-cyan-600"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Event Reach</label>
              <input
                type="number"
                value={statsForm.eventReach}
                onChange={(e) => setStatsForm({ ...statsForm, eventReach: Number(e.target.value) })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold text-purple-600"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Conducted Hackathons</label>
              <input
                type="number"
                value={statsForm.conductedHackathons}
                onChange={(e) => setStatsForm({ ...statsForm, conductedHackathons: Number(e.target.value) })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold text-amber-600"
              />
            </div>
          </div>
        </div>

        {/* Hero Section Copy */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-xs">
          <h3 className="text-base font-bold font-heading text-slate-900 pb-2 border-b border-slate-100">
            Hero Section Text
          </h3>
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Hero Main Headline</label>
              <input
                type="text"
                value={settingsForm.heroHeadline}
                onChange={(e) => setSettingsForm({ ...settingsForm, heroHeadline: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Hero Subheadline</label>
              <textarea
                rows={3}
                value={settingsForm.heroSubheadline}
                onChange={(e) => setSettingsForm({ ...settingsForm, heroSubheadline: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-xs">
          <h3 className="text-base font-bold font-heading text-slate-900 pb-2 border-b border-slate-100">
            Vision & Mission
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Mission Text</label>
              <textarea
                rows={4}
                value={settingsForm.aboutMission}
                onChange={(e) => setSettingsForm({ ...settingsForm, aboutMission: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Vision Statement</label>
              <textarea
                rows={4}
                value={settingsForm.visionStatement}
                onChange={(e) => setSettingsForm({ ...settingsForm, visionStatement: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>
          </div>
        </div>

        {/* Social Links & URLs */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-xs">
          <h3 className="text-base font-bold font-heading text-slate-900 pb-2 border-b border-slate-100">
            Social Media Placeholders & URLs
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">LinkedIn URL</label>
              <input
                type="url"
                value={settingsForm.socialLinks.linkedin}
                onChange={(e) => setSettingsForm({
                  ...settingsForm,
                  socialLinks: { ...settingsForm.socialLinks, linkedin: e.target.value }
                })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Discord Invite URL</label>
              <input
                type="url"
                value={settingsForm.socialLinks.discord}
                onChange={(e) => setSettingsForm({
                  ...settingsForm,
                  socialLinks: { ...settingsForm.socialLinks, discord: e.target.value }
                })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">WhatsApp Group URL</label>
              <input
                type="url"
                value={settingsForm.socialLinks.whatsapp}
                onChange={(e) => setSettingsForm({
                  ...settingsForm,
                  socialLinks: { ...settingsForm.socialLinks, whatsapp: e.target.value }
                })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">GitHub Organization</label>
              <input
                type="url"
                value={settingsForm.socialLinks.github}
                onChange={(e) => setSettingsForm({
                  ...settingsForm,
                  socialLinks: { ...settingsForm.socialLinks, github: e.target.value }
                })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-8 py-3.5 rounded-2xl font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/25 flex items-center gap-2 transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Save All Content Updates</span>
          </button>
        </div>
      </form>
    </div>
  );
};
