'use client';

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { useEffect, useState } from 'react';
import type { Database } from '@/lib/database.types';

type Quote = Database['public']['Tables']['quotes']['Row'];
type QuoteStatus = 'draft' | 'sent' | 'viewed' | 'accepted' | 'rejected' | 'expired';

export default function QuotesPage() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [filteredQuotes, setFilteredQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const supabase = createClientComponentClient<Database>();

  useEffect(() => {
    loadQuotes();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [quotes, statusFilter, searchQuery]);

  const loadQuotes = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('quotes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setQuotes(data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...quotes];
    if (statusFilter !== 'all') {
      filtered = filtered.filter(q => q.status === statusFilter);
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        q => q.client_name?.toLowerCase().includes(query) || q.client_email.toLowerCase().includes(query)
      );
    }
    setFilteredQuotes(filtered);
  };

  const updateQuoteStatus = async (quoteId: string, newStatus: QuoteStatus) => {
    try {
      const { error } = await supabase.from('quotes').update({ status: newStatus }).eq('id', quoteId);
      if (error) throw error;
      setSuccess(`Statut mis à jour !`);
      await loadQuotes();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const getStatusBadge = (status: string) => {
    const config: Record<string, { label: string; color: string }> = {
      draft: { label: 'Brouillon', color: 'bg-gray-100 text-gray-800' },
      sent: { label: 'Envoyé', color: 'bg-blue-100 text-blue-800' },
      viewed: { label: 'Consulté', color: 'bg-purple-100 text-purple-800' },
      accepted: { label: 'Accepté', color: 'bg-green-100 text-green-800' },
      rejected: { label: 'Refusé', color: 'bg-red-100 text-red-800' },
      expired: { label: 'Expiré', color: 'bg-gray-200 text-gray-600' },
    };
    const c = config[status] || config.draft;
    return <span className={`px-3 py-1 rounded-full text-xs font-medium ${c.color}`}>{c.label}</span>;
  };

  const stats = {
    total: quotes.length,
    draft: quotes.filter(q => q.status === 'draft').length,
    accepted: quotes.filter(q => q.status === 'accepted').length,
    totalAmount: quotes.reduce((sum, q) => sum + Number(q.final_amount), 0),
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="text-dark-primary">Chargement...</div></div>;

  return (
    <div className="min-h-screen bg-beige-light p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-dark-primary">Gestion des Devis</h1>
            <p className="text-dark-light mt-2">Gérez les demandes de devis clients</p>
          </div>
        </div>

        {error && <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-800 rounded-md">{error}</div>}
        {success && <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-800 rounded-md">{success}</div>}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Devis" value={stats.total} icon="📋" />
          <StatCard title="Brouillons" value={stats.draft} icon="✏️" />
          <StatCard title="Acceptés" value={stats.accepted} icon="✅" />
          <StatCard title="Montant Total" value={`${stats.totalAmount.toLocaleString('fr-FR')} €`} icon="💰" />
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-6 border border-beige-primary">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-primary mb-2">Rechercher</label>
              <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Nom ou email..." className="w-full px-4 py-2 border border-beige-primary rounded-md focus:ring-2 focus:ring-dark-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-primary mb-2">Statut</label>
              <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="w-full px-4 py-2 border border-beige-primary rounded-md focus:ring-2 focus:ring-dark-primary">
                <option value="all">Tous</option>
                <option value="draft">Brouillon</option>
                <option value="sent">Envoyé</option>
                <option value="viewed">Consulté</option>
                <option value="accepted">Accepté</option>
                <option value="rejected">Refusé</option>
                <option value="expired">Expiré</option>
              </select>
            </div>
          </div>
          <div className="mt-4 text-sm text-dark-light">{filteredQuotes.length} devis trouvé(s)</div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-beige-primary overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-beige-primary text-dark-primary">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Numéro</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Client</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Montant</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Statut</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Date</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-beige-light">
                {filteredQuotes.length === 0 ? (
                  <tr><td colSpan={6} className="px-6 py-12 text-center text-dark-light">Aucun devis trouvé</td></tr>
                ) : (
                  filteredQuotes.map(quote => (
                    <tr key={quote.id} className="hover:bg-beige-light transition cursor-pointer" onClick={() => { setSelectedQuote(quote); setShowModal(true); }}>
                      <td className="px-6 py-4 text-dark-primary font-medium">{quote.quote_number}</td>
                      <td className="px-6 py-4">
                        <div className="text-dark-primary font-medium">{quote.client_name || 'N/A'}</div>
                        <div className="text-dark-light text-sm">{quote.client_email}</div>
                      </td>
                      <td className="px-6 py-4 text-dark-primary font-semibold">{Number(quote.final_amount).toLocaleString('fr-FR')} €</td>
                      <td className="px-6 py-4">{getStatusBadge(quote.status)}</td>
                      <td className="px-6 py-4 text-dark-light">{new Date(quote.created_at).toLocaleDateString('fr-FR')}</td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={e => { e.stopPropagation(); setSelectedQuote(quote); setShowModal(true); }} className="text-dark-primary hover:text-dark-light transition" title="Voir détails">👁️</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && selectedQuote && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-beige-primary">
              <h2 className="text-2xl font-bold text-dark-primary">Devis {selectedQuote.quote_number}</h2>
              <button onClick={() => { setShowModal(false); setSelectedQuote(null); }} className="text-dark-light hover:text-dark-primary transition text-2xl">×</button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-dark-primary mb-4">Informations Client</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div><p className="text-sm text-dark-light mb-1">Nom</p><p className="text-dark-primary font-medium">{selectedQuote.client_name || 'N/A'}</p></div>
                  <div><p className="text-sm text-dark-light mb-1">Email</p><p className="text-dark-primary font-medium">{selectedQuote.client_email}</p></div>
                  <div><p className="text-sm text-dark-light mb-1">Téléphone</p><p className="text-dark-primary font-medium">{selectedQuote.client_phone || 'N/A'}</p></div>
                  <div><p className="text-sm text-dark-light mb-1">Entreprise</p><p className="text-dark-primary font-medium">{selectedQuote.client_company || 'N/A'}</p></div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-dark-primary mb-4">Détails Devis</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div><p className="text-sm text-dark-light mb-1">Montant HT</p><p className="text-dark-primary font-medium">{Number(selectedQuote.total_amount).toLocaleString('fr-FR')} €</p></div>
                  <div><p className="text-sm text-dark-light mb-1">Remise</p><p className="text-dark-primary font-medium">{Number(selectedQuote.discount_amount || 0).toLocaleString('fr-FR')} €</p></div>
                  <div><p className="text-sm text-dark-light mb-1">Montant Final</p><p className="text-dark-primary font-medium text-xl">{Number(selectedQuote.final_amount).toLocaleString('fr-FR')} €</p></div>
                  <div><p className="text-sm text-dark-light mb-1">Statut</p>{getStatusBadge(selectedQuote.status)}</div>
                  <div><p className="text-sm text-dark-light mb-1">Date création</p><p className="text-dark-primary font-medium">{new Date(selectedQuote.created_at).toLocaleDateString('fr-FR')}</p></div>
                  {selectedQuote.sent_at && <div><p className="text-sm text-dark-light mb-1">Envoyé le</p><p className="text-dark-primary font-medium">{new Date(selectedQuote.sent_at).toLocaleDateString('fr-FR')}</p></div>}
                </div>
              </div>
              {selectedQuote.notes && (
                <div>
                  <h3 className="text-lg font-semibold text-dark-primary mb-2">Notes</h3>
                  <p className="text-dark-light bg-beige-light p-4 rounded-md">{selectedQuote.notes}</p>
                </div>
              )}
              <div>
                <h3 className="text-lg font-semibold text-dark-primary mb-4">Actions</h3>
                <div className="flex flex-wrap gap-3">
                  {selectedQuote.status === 'draft' && <button onClick={() => updateQuoteStatus(selectedQuote.id, 'sent')} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">📧 Marquer Envoyé</button>}
                  {selectedQuote.status === 'sent' && <button onClick={() => updateQuoteStatus(selectedQuote.id, 'viewed')} className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition">👁️ Marquer Consulté</button>}
                  {(selectedQuote.status === 'sent' || selectedQuote.status === 'viewed') && (
                    <>
                      <button onClick={() => updateQuoteStatus(selectedQuote.id, 'accepted')} className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition">✓ Accepter</button>
                      <button onClick={() => updateQuoteStatus(selectedQuote.id, 'rejected')} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition">✗ Refuser</button>
                    </>
                  )}
                  <button onClick={() => updateQuoteStatus(selectedQuote.id, 'expired')} className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition">⏱️ Marquer Expiré</button>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 p-6 border-t border-beige-primary">
              <button onClick={() => { setShowModal(false); setSelectedQuote(null); }} className="px-6 py-2 bg-beige-primary text-dark-primary rounded-md hover:bg-beige-light transition">Fermer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string; value: string | number; icon: string }) {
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
