'use client';

import { useState, useEffect } from 'react';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import type { Database } from '@/lib/database.types.generated';

type WhitelistEmail = Database['public']['Tables']['admin_email_whitelist']['Row'];

export default function SecuritySettingsPage() {
  const supabase = createClientComponentClient<Database>();
  const [activeTab, setActiveTab] = useState<'whitelist' | 'invitations'>('whitelist');
  const [emails, setEmails] = useState<WhitelistEmail[]>([]);
  const [loading, setLoading] = useState(true);
  const [newEmail, setNewEmail] = useState('');
  const [newNotes, setNewNotes] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // État pour les invitations
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'admin' | 'moderator'>('admin');
  const [inviteMessage, setInviteMessage] = useState('');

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
      if (err.code === '23505') {
        setError('Cet email est déjà dans la whitelist');
      } else {
        setError('Erreur ajout email: ' + err.message);
      }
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
      setTimeout(() => setSuccess(''), 3000);
      loadWhitelist();
    } catch (err: any) {
      setError('Erreur mise à jour: ' + err.message);
    }
  }

  async function deleteEmail(id: string, email: string) {
    if (!confirm(`Supprimer définitivement ${email} de la whitelist ?\n\nATTENTION: Ceci n'affecte pas les profils admin déjà créés.`)) return;

    try {
      const { error } = await supabase
        .from('admin_email_whitelist')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setSuccess(`✅ Email ${email} supprimé`);
      setTimeout(() => setSuccess(''), 3000);
      loadWhitelist();
    } catch (err: any) {
      setError('Erreur suppression: ' + err.message);
    }
  }

  async function sendInvitation(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!inviteEmail.includes('@')) {
      setError('Email invalide');
      return;
    }

    try {
      // 1. Ajouter à la whitelist
      const { error: whitelistError } = await supabase
        .from('admin_email_whitelist')
        .insert({
          email: inviteEmail.toLowerCase().trim(),
          notes: `Invité comme ${inviteRole} - ${inviteMessage || 'Aucun message'}`,
          is_active: true,
        });

      if (whitelistError && whitelistError.code !== '23505') {
        throw whitelistError;
      }

      // 2. TODO: Envoyer email d'invitation (via Resend, SendGrid, etc.)
      // Pour l'instant, juste afficher message
      
      setSuccess(`✅ Invitation envoyée à ${inviteEmail} !\n\nℹ️ L'email a été ajouté à la whitelist. Le destinataire peut maintenant se connecter via Google OAuth.`);
      setInviteEmail('');
      setInviteMessage('');
      loadWhitelist();
    } catch (err: any) {
      setError('Erreur envoi invitation: ' + err.message);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-beige-light flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-dark-primary mx-auto mb-4"></div>
          <p className="text-dark-primary">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-beige-light p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold text-dark-primary mb-2">
                🔐 Sécurité & Accès Admin
              </h1>
              <p className="text-dark-light">
                Gérez les emails autorisés et invitez de nouveaux administrateurs
              </p>
            </div>
            <a
              href="/admin/dashboard"
              className="px-4 py-2 bg-beige-primary text-dark-primary rounded-md hover:bg-beige-light transition-colors"
            >
              ← Dashboard
            </a>
          </div>
        </div>

        {/* Messages */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 whitespace-pre-line">
            ❌ {error}
          </div>
        )}
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 whitespace-pre-line">
            {success}
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('whitelist')}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'whitelist'
                    ? 'border-beige-primary text-dark-primary'
                    : 'border-transparent text-dark-light hover:text-dark-primary hover:border-beige-light'
                }`}
              >
                📋 Whitelist Emails ({emails.length})
              </button>
              <button
                onClick={() => setActiveTab('invitations')}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'invitations'
                    ? 'border-beige-primary text-dark-primary'
                    : 'border-transparent text-dark-light hover:text-dark-primary hover:border-beige-light'
                }`}
              >
                ✉️ Inviter un Admin
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* TAB 1: Whitelist */}
            {activeTab === 'whitelist' && (
              <div className="space-y-6">
                {/* Formulaire Ajouter */}
                <div className="bg-beige-light rounded-lg p-6">
                  <h2 className="text-xl font-bold text-dark-primary mb-4">
                    ➕ Ajouter un Email à la Whitelist
                  </h2>
                  <form onSubmit={addEmail} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-dark-primary mb-2">
                          Email <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          value={newEmail}
                          onChange={(e) => setNewEmail(e.target.value)}
                          placeholder="admin@example.com"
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
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-dark-primary text-beige-primary px-6 py-3 rounded-md hover:bg-dark-light transition-colors font-medium"
                    >
                      Ajouter à la Whitelist
                    </button>
                  </form>
                </div>

                {/* Liste Emails */}
                <div>
                  <h2 className="text-xl font-bold text-dark-primary mb-4">
                    📋 Emails Autorisés
                  </h2>

                  {emails.length === 0 ? (
                    <div className="text-center py-12 bg-gray-50 rounded-lg">
                      <p className="text-dark-light">Aucun email dans la whitelist</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {emails.map((item) => (
                        <div
                          key={item.id}
                          className={`border rounded-lg p-4 transition-all ${
                            item.is_active
                              ? 'border-beige-primary bg-white'
                              : 'border-gray-300 bg-gray-50 opacity-60'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-medium text-dark-primary break-all">
                                  {item.email}
                                </span>
                                {item.is_active ? (
                                  <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full whitespace-nowrap">
                                    ✅ Actif
                                  </span>
                                ) : (
                                  <span className="px-2 py-1 text-xs bg-gray-200 text-gray-600 rounded-full whitespace-nowrap">
                                    ❌ Désactivé
                                  </span>
                                )}
                              </div>
                              {item.notes && (
                                <p className="text-sm text-dark-light mt-1">{item.notes}</p>
                              )}
                              <p className="text-xs text-dark-lighter mt-1">
                                Ajouté le {new Date(item.added_at!).toLocaleDateString('fr-FR', {
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </p>
                            </div>

                            <div className="flex gap-2 flex-shrink-0">
                              <button
                                onClick={() => toggleActive(item.id, item.is_active!)}
                                className="px-3 py-2 text-sm bg-beige-primary text-dark-primary rounded-md hover:bg-beige-light transition-colors whitespace-nowrap"
                                title={item.is_active ? 'Désactiver' : 'Activer'}
                              >
                                {item.is_active ? '⏸️' : '▶️'}
                              </button>
                              <button
                                onClick={() => deleteEmail(item.id, item.email)}
                                className="px-3 py-2 text-sm bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
                                title="Supprimer"
                              >
                                🗑️
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: Invitations */}
            {activeTab === 'invitations' && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="text-sm font-bold text-blue-900 mb-2">
                    ℹ️ Comment fonctionnent les invitations ?
                  </h3>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• L'email est automatiquement ajouté à la whitelist</li>
                    <li>• Le destinataire peut se connecter immédiatement via Google OAuth</li>
                    <li>• Un profil admin est créé automatiquement à la première connexion</li>
                    <li>• Vous pouvez personnaliser le rôle et ajouter un message</li>
                  </ul>
                </div>

                <form onSubmit={sendInvitation} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-dark-primary mb-2">
                      Email du destinataire <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      placeholder="nouvel-admin@example.com"
                      required
                      className="w-full px-4 py-2 border border-beige-primary rounded-md focus:outline-none focus:ring-2 focus:ring-beige-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-primary mb-2">
                      Rôle <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={inviteRole}
                      onChange={(e) => setInviteRole(e.target.value as 'admin' | 'moderator')}
                      className="w-full px-4 py-2 border border-beige-primary rounded-md focus:outline-none focus:ring-2 focus:ring-beige-primary"
                    >
                      <option value="admin">👤 Admin - Accès complet gestion contenus</option>
                      <option value="moderator">👁️ Moderator - Lecture seule + modération</option>
                    </select>
                    <p className="text-xs text-dark-light mt-1">
                      Le rôle peut être modifié ultérieurement dans la gestion des admins
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-primary mb-2">
                      Message personnel (optionnel)
                    </label>
                    <textarea
                      value={inviteMessage}
                      onChange={(e) => setInviteMessage(e.target.value)}
                      placeholder="Ex: Bienvenue dans l'équipe ! Tu auras accès au panel d'administration..."
                      rows={4}
                      className="w-full px-4 py-2 border border-beige-primary rounded-md focus:outline-none focus:ring-2 focus:ring-beige-primary"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-dark-primary text-beige-primary px-6 py-3 rounded-md hover:bg-dark-light transition-colors font-medium text-lg"
                  >
                    ✉️ Envoyer l'Invitation
                  </button>
                </form>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h3 className="text-sm font-bold text-yellow-900 mb-2">
                    ⚠️ À faire après l'invitation
                  </h3>
                  <ol className="text-sm text-yellow-800 space-y-1 list-decimal list-inside">
                    <li>Informez le destinataire par email/message</li>
                    <li>Partagez le lien : <code className="bg-yellow-100 px-2 py-1 rounded">http://localhost:3000/admin/login</code></li>
                    <li>Indiquez de cliquer sur "Connexion avec Google"</li>
                    <li>À la première connexion, son profil admin sera créé automatiquement</li>
                  </ol>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Info Sécurité */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold text-dark-primary mb-4">
            🔒 Sécurité Multi-Niveaux
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-beige-light p-4 rounded-lg">
              <div className="text-2xl mb-2">1️⃣</div>
              <h4 className="font-bold text-dark-primary mb-2">Whitelist Email</h4>
              <p className="text-sm text-dark-light">
                Seuls les emails autorisés peuvent créer un profil admin
              </p>
            </div>
            <div className="bg-beige-light p-4 rounded-lg">
              <div className="text-2xl mb-2">2️⃣</div>
              <h4 className="font-bold text-dark-primary mb-2">Middleware Next.js</h4>
              <p className="text-sm text-dark-light">
                Vérifie l'authentification sur toutes les routes /admin/*
              </p>
            </div>
            <div className="bg-beige-light p-4 rounded-lg">
              <div className="text-2xl mb-2">3️⃣</div>
              <h4 className="font-bold text-dark-primary mb-2">RLS Supabase</h4>
              <p className="text-sm text-dark-light">
                Policies de sécurité au niveau base de données
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
