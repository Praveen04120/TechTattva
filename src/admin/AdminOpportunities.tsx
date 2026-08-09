import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { StorageService } from '../data/storage';
import type { OpportunityItem, OpportunityCategory, OpportunityStatus } from '../types';

interface AdminOpportunitiesProps {
  opportunities: OpportunityItem[];
}

export const AdminOpportunities: React.FC<AdminOpportunitiesProps> = ({ opportunities }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOpp, setEditingOpp] = useState<OpportunityItem | null>(null);

  const [formState, setFormState] = useState<{
    title: string;
    organization: string;
    category: OpportunityCategory;
    description: string;
    requirements: string; // comma separated
    deadline: string;
    externalUrl: string;
    status: OpportunityStatus;
    location: string;
    stipendOrReward: string;
    isFeatured: boolean;
  }>({
    title: '',
    organization: 'TechTattva Partner',
    category: 'internship',
    description: '',
    requirements: 'React, TypeScript, Node.js',
    deadline: 'September 15, 2026',
    externalUrl: 'https://techtattva.org/apply',
    status: 'active',
    location: 'Remote / Bangalore',
    stipendOrReward: '₹25,000 / month',
    isFeatured: true
  });

  const handleOpenAddModal = () => {
    setEditingOpp(null);
    setFormState({
      title: '',
      organization: 'TechTattva Community Partner',
      category: 'internship',
      description: 'Exciting internship role with direct developer mentorship.',
      requirements: 'React, TypeScript, REST APIs',
      deadline: 'September 30, 2026',
      externalUrl: 'https://techtattva.org/apply',
      status: 'active',
      location: 'Remote / Hybrid',
      stipendOrReward: '₹30,000 / month',
      isFeatured: true
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (opp: OpportunityItem) => {
    setEditingOpp(opp);
    setFormState({
      title: opp.title,
      organization: opp.organization,
      category: opp.category,
      description: opp.description,
      requirements: (opp.requirements || []).join(', '),
      deadline: opp.deadline,
      externalUrl: opp.externalUrl,
      status: opp.status,
      location: opp.location,
      stipendOrReward: opp.stipendOrReward || '',
      isFeatured: opp.isFeatured
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete opportunity post?')) {
      StorageService.deleteOpportunity(id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const oppToSave: OpportunityItem = {
      id: editingOpp ? editingOpp.id : `opp-${Date.now()}`,
      title: formState.title.trim(),
      organization: formState.organization.trim(),
      category: formState.category,
      description: formState.description.trim(),
      requirements: formState.requirements.split(',').map(s => s.trim()).filter(Boolean),
      deadline: formState.deadline.trim(),
      externalUrl: formState.externalUrl.trim(),
      status: formState.status,
      location: formState.location.trim(),
      stipendOrReward: formState.stipendOrReward.trim() || undefined,
      isFeatured: formState.isFeatured
    };

    StorageService.saveOpportunity(oppToSave);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900">
            Opportunities Management
          </h1>
          <p className="text-xs text-slate-500">
            Post and update internships, placement drives, hackathon tracks, and open-source roles.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Post Opportunity</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Title & Org</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Deadline</th>
                <th className="py-3.5 px-4">Compensation</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {opportunities.map((opp) => (
                <tr key={opp.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-slate-900 block">{opp.title}</span>
                    <span className="text-[10px] text-slate-400">{opp.organization} • {opp.location}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-amber-100 text-amber-800">
                      {opp.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 font-medium">
                    {opp.deadline}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-emerald-700">
                    {opp.stipendOrReward || 'Open'}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${
                      opp.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {opp.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEditModal(opp)}
                        className="p-1.5 rounded-lg text-slate-600 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(opp.id)}
                        className="p-1.5 rounded-lg text-slate-600 hover:text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold font-heading text-slate-900 mb-4">
              {editingOpp ? 'Edit Opportunity' : 'Post Opportunity'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Role Title *</label>
                <input
                  type="text"
                  required
                  value={formState.title}
                  onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Organization Name *</label>
                <input
                  type="text"
                  required
                  value={formState.organization}
                  onChange={(e) => setFormState({ ...formState, organization: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Category</label>
                  <select
                    value={formState.category}
                    onChange={(e) => setFormState({ ...formState, category: e.target.value as OpportunityCategory })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-semibold"
                  >
                    <option value="internship">Internship</option>
                    <option value="placement">Placement Drive</option>
                    <option value="hackathon">Hackathon Track</option>
                    <option value="collaboration">Open Source Project</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Status</label>
                  <select
                    value={formState.status}
                    onChange={(e) => setFormState({ ...formState, status: e.target.value as OpportunityStatus })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-semibold"
                  >
                    <option value="active">Active</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Location</label>
                <input
                  type="text"
                  value={formState.location}
                  onChange={(e) => setFormState({ ...formState, location: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Deadline</label>
                <input
                  type="text"
                  value={formState.deadline}
                  onChange={(e) => setFormState({ ...formState, deadline: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Stipend / Prize Pool</label>
                <input
                  type="text"
                  placeholder="e.g. ₹25,000 / month"
                  value={formState.stipendOrReward}
                  onChange={(e) => setFormState({ ...formState, stipendOrReward: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">External Application URL *</label>
                <input
                  type="url"
                  required
                  value={formState.externalUrl}
                  onChange={(e) => setFormState({ ...formState, externalUrl: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Description</label>
                <textarea
                  rows={3}
                  value={formState.description}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 font-semibold hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-white font-bold bg-amber-600 hover:bg-amber-700 shadow-md"
                >
                  Save Opportunity
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
