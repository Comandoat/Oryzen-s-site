'use client';

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { useEffect, useState } from 'react';
import type { Database } from '@/lib/database.types';

type Contact = Database['public']['Tables']['contact_submissions']['Row'];

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [filtered, setFiltered] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const supabase = createClientComponentClient<Database>();

  useEffect(() => { loadContacts(); }, []);
  useEffect(() => { applyFilters(); }, [contacts, statusFilter, typeFilter, searchQuery]);

  const loadContacts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase.from('contact_submissions').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      setContacts(data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let result = [...contacts];
    if (statusFilter !== 'all') result = result.filter(c => c.status === statusFilter);
    if (typeFilter !== 'all') result = result.filter(c => c.form_type === typeFilter);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(c => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || (c.company && c.company.toLowerCase().includes(q)));
    }
    setFiltered(result);
  };

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const { error } = await supabase.from('contact_submissions').update({ status: newStatus }).eq('id', id);
      if (error) throw error;
      setSuccess('Statut mis à jour !');
      await loadContacts();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const deleteContact = async (id: string) => {
    if (!confirm('Supprimer ce contact ?')) return;
    try {
      const { error } = await supabase.from('contact_submissions').delete().eq('id', id);
      if (error) throw error;
      setSuccess('Contact supprimé !');
      await loadContacts();
      setShowModal(false);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const exportCSV = () => {
    const csv = [
      ['Nom', 'Email', 'Téléphone', 'Entreprise', 'Message', 'Type', 'Statut', 'Date'].join(','),
      ...filtered.map(c => [c.name, c.email, c.phone || '', c.company || '', c.message.replace(/,/g, ';'), c.form_type, c.status, new Date(c.created_at).toLocaleString('fr-FR')].join(','))
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `contacts-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const getStatusBadge = (status: string) => {
    const config: Record<string, { label: string; color: string }> = {
      new: { label: 'Nouveau', color: 'bg-blue-100 text-blue-800' },
      read: { label: 'Lu', color: 'bg-purple-100 text-purple-800' },
      replied: { label: 'Répondu', color: 'bg-green-100 text-green-800' },
      archived: { label: 'Archivé', color: 'bg-gray-100 text-gray-800' },
    };
    const c = config[status] || config.new;
    return <span className={`px-3 py-1 rounded-full text-xs font-medium ${c.color}`}>{c.label}</span>;
  };

  const getPriorityBadge = (priority: string) => {
    const config: Record<string, { color: string }> = {
      low: { color: 'bg-gray-100 text-gray-600' },
      normal: { color: 'bg-blue-100 text-blue-600' },
      high: { color: 'bg-orange-100 text-orange-600' },
      urgent: { color: 'bg-red-100 text-red-600' },
    };
    const c = config[priority] || config.normal;
    return <span className={`px-2 py-1 rounded text-xs font-medium ${c.color}`}>{priority.toUpperCase()}</span>;
  };

  const stats = {
    total: contacts.length,
    new: contacts.filter(c => c.status === 'new').length,
    replied: contacts.filter(c => c.status === 'replied').length,
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="text-dark-primary">Chargement...</div></div>;

  return (
    <div className="min-h-screen bg-beige-light p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-dark-primary">Gestion Contacts</h1>
            <p className="text-dark-light mt-2">Messages et demandes clients</p>
          </div>
          <button onClick={exportCSV} className="px-6 py-3 bg-dark-primary text-beige-primary rounded-md hover:bg-dark-light transition">📥 Exporter CSV</button>
        </div>

        {error && <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-800 rounded-md">{error}</div>}
        {success && <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-800 rounded-md">{success}</div>}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard title="Total" value={stats.total} icon="📬" />
          <StatCard title="Nouveaux" value={stats.new} icon="🆕" />
          <StatCard title="Répondus" value={stats.replied} icon="✅" />
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-6 border border-beige-primary">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-dark-primary mb-2">Rechercher</label>
              <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Nom, email, entreprise..." className="w-full px-4 py-2 border border-beige-primary rounded-md focus:ring-2 focus:ring-dark-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-primary mb-2">Statut</label>
              <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="w-full px-4 py-2 border border-beige-primary rounded-md focus:ring-2 focus:ring-dark-primary">
                <option value="all">Tous</option>
                <option value="new">Nouveau</option>
                <option value="read">Lu</option>
                <option value="replied">Répondu</option>
                <option value="archived">Archivé</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-primary mb-2">Type</label>
              <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="w-full px-4 py-2 border border-beige-primary rounded-md focus:ring-2 focus:ring-dark-primary">
                <option value="all">Tous</option>
                <option value="contact">Contact</option>
                <option value="quote">Devis</option>
                <option value="support">Support</option>
              </select>
            </div>
          </div>
          <div className="mt-4 text-sm text-dark-light">{filtered.length} contact(s) trouvé(s)</div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-beige-primary overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-beige-primary text-dark-primary">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Nom</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Email</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Type</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Priorité</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Statut</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Date</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-beige-light">
                {filtered.length === 0 ? (
                  <tr><td colSpan={7} className="px-6 py-12 text-center text-dark-light">Aucun contact trouvé</td></tr>
                ) : (
                  filtered.map(contact => (
                    <tr key={contact.id} className="hover:bg-beige-light transition cursor-pointer" onClick={() => { setSelectedContact(contact); setShowModal(true); if (contact.status === 'new') updateStatus(contact.id, 'read'); }}>
                      <td className="px-6 py-4">
                        <div className="text-dark-primary font-medium">{contact.name}</div>
                        {contact.company && <div className="text-dark-light text-sm">{contact.company}</div>}
                      </td>
                      <td className="px-6 py-4 text-dark-light">{contact.email}</td>
                      <td className="px-6 py-4"><span className="px-2 py-1 bg-beige-primary text-dark-primary rounded text-xs font-medium">{contact.form_type}</span></td>
                      <td className="px-6 py-4">{getPriorityBadge(contact.priority || 'normal')}</td>
                      <td className="px-6 py-4">{getStatusBadge(contact.status)}</td>
                      <td className="px-6 py-4 text-dark-light">{new Date(contact.created_at).toLocaleDateString('fr-FR')}</td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={e => { e.stopPropagation(); setSelectedContact(contact); setShowModal(true); }} className="text-dark-primary hover:text-dark-light transition" title="Voir détails">👁️</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && selectedContact && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-beige-primary">
              <h2 className="text-2xl font-bold text-dark-primary">Contact: {selectedContact.name}</h2>
              <button onClick={() => { setShowModal(false); setSelectedContact(null); }} className="text-dark-light hover:text-dark-primary transition text-2xl">×</button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-dark-primary mb-4">Informations</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div><p className="text-sm text-dark-light mb-1">Nom</p><p className="text-dark-primary font-medium">{selectedContact.name}</p></div>
                  <div><p className="text-sm text-dark-light mb-1">Email</p><p className="text-dark-primary font-medium">{selectedContact.email}</p></div>
                  <div><p className="text-sm text-dark-light mb-1">Téléphone</p><p className="text-dark-primary font-medium">{selectedContact.phone || 'N/A'}</p></div>
                  <div><p className="text-sm text-dark-light mb-1">Entreprise</p><p className="text-dark-primary font-medium">{selectedContact.company || 'N/A'}</p></div>
                  <div><p className="text-sm text-dark-light mb-1">Type</p><span className="px-2 py-1 bg-beige-primary text-dark-primary rounded text-xs font-medium">{selectedContact.form_type}</span></div>
                  <div><p className="text-sm text-dark-light mb-1">Priorité</p>{getPriorityBadge(selectedContact.priority || 'normal')}</div>
                  <div><p className="text-sm text-dark-light mb-1">Statut</p>{getStatusBadge(selectedContact.status)}</div>
                  <div><p className="text-sm text-dark-light mb-1">Date</p><p className="text-dark-primary font-medium">{new Date(selectedContact.created_at).toLocaleDateString('fr-FR')}</p></div>
                </div>
              </div>
              {selectedContact.subject && (
                <div>
                  <h3 className="text-lg font-semibold text-dark-primary mb-2">Sujet</h3>
                  <p className="text-dark-light">{selectedContact.subject}</p>
                </div>
              )}
              <div>
                <h3 className="text-lg font-semibold text-dark-primary mb-2">Message</h3>
                <p className="text-dark-light bg-beige-light p-4 rounded-md whitespace-pre-wrap">{selectedContact.message}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-dark-primary mb-4">Actions</h3>
                <div className="flex flex-wrap gap-3">
                  {selectedContact.status === 'new' && <button onClick={() => updateStatus(selectedContact.id, 'read')} className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition">👁️ Marquer Lu</button>}
                  {selectedContact.status === 'read' && <button onClick={() => updateStatus(selectedContact.id, 'replied')} className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition">✅ Marquer Répondu</button>}
                  <button onClick={() => updateStatus(selectedContact.id, 'archived')} className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition">📦 Archiver</button>
                  <a href={`mailto:${selectedContact.email}`} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition inline-block">📧 Répondre par Email</a>
                  <button onClick={() => deleteContact(selectedContact.id)} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition">🗑️ Supprimer</button>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 p-6 border-t border-beige-primary">
              <button onClick={() => { setShowModal(false); setSelectedContact(null); }} className="px-6 py-2 bg-beige-primary text-dark-primary rounded-md hover:bg-beige-light transition">Fermer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string; value: number; icon: string }) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-beige-primary">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-dark-light text-sm mb-1">{title}</p>
          <p className="text-2xl font-bold text-dark-primary">{value}</p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </div>
  );
}
