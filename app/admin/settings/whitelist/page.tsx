'use client';

import { useState, useEffect } from 'react';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import type { Database } from '@/lib/database.types.generated';

type WhitelistEmail = {
  id: string;
  email: string;
  added_by: string | null;
  added_at: string;
  notes: string | null;
  is_active: boolean;
};

export default function WhitelistManagementPage() {
  const supabase = createClientComponentClient<Database>();
  const [emails, setEmails] = useState<WhitelistEmail[]>([]);
  const [loading, setLoading] = useState(true);
  const [newEmail, setNewEmail] = useState('');
  const [newNotes, setNewNotes] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadWhitelist();
  }, []);

  async function loadWhitelist() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('admin_email_whitelist')
        .select('*')
        .order('added_at', { ascending: false });

      if (error) throw error;
      setEmails(data || []);
    } catch (err: any) {
      setError('Erreur chargement whitelist: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  async function addEmail(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!newEmail.includes('@')) {
      setError('Email invalide');
      return;
    }

    try {
      const { error } = await supabase
        .from('admin_email_whitelist')
        .insert({
          email: newEmail.toLowerCase().trim(),
          notes: newNotes.trim() || null,
          is_active: true,
        });

      if (error) throw error;

      setSuccess(`✅ Email ${newEmail} ajouté à la whitelist`);
      setNewEmail('');
      setNewNotes('');
      loadWhitelist();
    } catch (err: any) {
      setError('Erreur ajout email: ' + err.message);
    }
  }

  async function toggleActive(id: string, currentStatus: boolean) {
    try {
      const { error } = await supabase
        .from('admin_email_whitelist')
        .update({ is_active: !currentStatus })
        .eq('id', id);

      if (error) throw error;

      setSuccess(`✅ Status mis à jour`);
      loadWhitelist();
    } catch (err: any) {
      setError('Erreur mise à jour: ' + err.message);
    }
  }

  async function deleteEmail(id: string, email: string) {
    if (!confirm(`Supprimer définitivement ${email} de la whitelist ?`)) return;

    try {
      const { error } = await supabase
        .from('admin_email_whitelist')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setSuccess(`✅ Email ${email} supprimé`);
      loadWhitelist();
    } catch (err: any) {
      setError('Erreur suppression: ' + err.message);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-beige-light flex items-center justify-center">
        <div className="text-dark-primary">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-beige-light p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-3xl font-bold text-dark-primary mb-2">
            🔐 Whitelist Emails Admin
          </h1>
          <p className="text-dark-light">
            Gérez les emails autorisés à créer un compte admin via OAuth Google
          </p>
        </div>

        {/* Messages */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4">
            {success}
          </div>
        )}

        {/* Formulaire Ajouter */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-dark-primary mb-4">
            ➕ Ajouter un Email
          </h2>
          <form onSubmit={addEmail} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark-primary mb-2">
                Email *
              </label>
              <input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="nouvel-admin@example.com"
                required
                className="w-full px-4 py-2 border border-beige-primary rounded-md focus:outline-none focus:ring-2 focus:ring-beige-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-primary mb-2">
                Notes (optionnel)
              </label>
              <input
                type="text"
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                placeholder="Ex: Développeur, Client VIP..."
                className="w-full px-4 py-2 border border-beige-primary rounded-md focus:outline-none focus:ring-2 focus:ring-beige-primary"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-beige-primary text-dark-primary px-6 py-3 rounded-md hover:bg-beige-light transition-colors font-medium"
            >
              Ajouter à la Whitelist
            </button>
          </form>
        </div>

        {/* Liste Emails */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-dark-primary mb-4">
            📋 Emails Whitelistés ({emails.length})
          </h2>

          {emails.length === 0 ? (
            <p className="text-dark-light text-center py-8">
              Aucun email dans la whitelist
            </p>
          ) : (
            <div className="space-y-3">
              {emails.map((item) => (
                <div
                  key={item.id}
                  className={`border rounded-lg p-4 ${
                    item.is_active
                      ? 'border-beige-primary bg-white'
                      : 'border-gray-300 bg-gray-50 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-dark-primary">
                          {item.email}
                        </span>
                        {item.is_active ? (
                          <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                            ✅ Actif
                          </span>
                        ) : (
                          <span className="px-2 py-1 text-xs bg-gray-200 text-gray-600 rounded-full">
                            ❌ Désactivé
                          </span>
                        )}
                      </div>
                      {item.notes && (
                        <p className="text-sm text-dark-light mt-1">{item.notes}</p>
                      )}
                      <p className="text-xs text-dark-lighter mt-1">
                        Ajouté le {new Date(item.added_at).toLocaleDateString('fr-FR')}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleActive(item.id, item.is_active)}
                        className="px-3 py-2 text-sm bg-beige-primary text-dark-primary rounded-md hover:bg-beige-light transition-colors"
                      >
                        {item.is_active ? 'Désactiver' : 'Activer'}
                      </button>
                      <button
                        onClick={() => deleteEmail(item.id, item.email)}
                        className="px-3 py-2 text-sm bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info Sécurité */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
          <h3 className="text-sm font-bold text-blue-900 mb-2">
            ℹ️ Comment ça marche ?
          </h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Seuls les emails whitelistés peuvent créer un profil admin</li>
            <li>• Le trigger vérifie automatiquement lors de l'OAuth Google</li>
            <li>• Désactiver un email empêche les nouveaux profils (n'affecte pas les existants)</li>
            <li>• Pour révoquer complètement, supprimez aussi le profil admin existant</li>
          </ul>
        </div>

        {/* Retour Dashboard */}
        <div className="mt-6 text-center">
          <a
            href="/admin/dashboard"
            className="text-dark-light hover:text-dark-primary transition-colors"
          >
            ← Retour au Dashboard
          </a>
        </div>
      </div>
    </div>
  );
}
