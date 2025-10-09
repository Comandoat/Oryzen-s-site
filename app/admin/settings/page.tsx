'use client';

import { useState, useEffect } from 'react';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';

type SettingsTab = 'general' | 'seo' | 'pricing' | 'notifications';

interface SiteSettings {
  // General
  site_name?: string;
  site_description?: string;
  site_logo?: string;
  contact_email?: string;
  contact_phone?: string;
  contact_address?: string;
  
  // SEO
  default_meta_title?: string;
  default_meta_description?: string;
  google_analytics_id?: string;
  google_tag_manager_id?: string;
  robots_txt?: string;
  
  // Pricing
  currency?: string;
  tax_rate?: number;
  default_discount?: number;
  payment_methods?: string[];
  
  // Notifications
  admin_email?: string;
  notification_email?: string;
  smtp_host?: string;
  smtp_port?: number;
  smtp_user?: string;
  webhook_url?: string;
}

export default function SettingsPage() {
  const supabase = createClientComponentClient();
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');
  const [settings, setSettings] = useState<SiteSettings>({});
  const [loading, setLoading] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error loading settings:', error);
        return;
      }

      if (data) {
        setSettings(data.settings || {});
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const saveSettings = async () => {
    setLoading(true);
    setSaveMessage(null);

    try {
      const { error } = await supabase
        .from('site_settings')
        .upsert({
          id: 1,
          settings: settings,
          updated_at: new Date().toISOString(),
        });

      if (error) throw error;

      setSaveMessage({ type: 'success', text: 'Paramètres sauvegardés avec succès !' });
      setTimeout(() => setSaveMessage(null), 3000);
    } catch (err) {
      console.error('Error saving:', err);
      setSaveMessage({ type: 'error', text: 'Erreur lors de la sauvegarde' });
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field: keyof SiteSettings, value: any) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const tabs: { key: SettingsTab; label: string; icon: string }[] = [
    { key: 'general', label: 'Général', icon: '⚙️' },
    { key: 'seo', label: 'SEO', icon: '🔍' },
    { key: 'pricing', label: 'Tarification', icon: '💰' },
    { key: 'notifications', label: 'Notifications', icon: '📧' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-dark-primary">Paramètres</h1>
          <p className="text-dark-light mt-1">Configuration globale du site</p>
        </div>
        <button
          onClick={saveSettings}
          disabled={loading}
          className="px-6 py-3 bg-dark-primary text-beige-primary rounded-md hover:bg-dark-light disabled:opacity-50 font-medium"
        >
          {loading ? 'Enregistrement...' : 'Enregistrer'}
        </button>
      </div>

      {/* Save Message */}
      {saveMessage && (
        <div className={`p-4 rounded-md ${saveMessage.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {saveMessage.text}
        </div>
      )}

      {/* Tabs Navigation */}
      <div className="border-b border-gray-200">
        <div className="flex gap-4">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`pb-3 px-4 font-medium transition-colors ${
                activeTab === tab.key
                  ? 'border-b-2 border-dark-primary text-dark-primary'
                  : 'text-dark-light hover:text-dark-primary'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        {activeTab === 'general' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-dark-primary mb-4">Paramètres généraux</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  Nom du site
                </label>
                <input
                  type="text"
                  value={settings.site_name || ''}
                  onChange={(e) => updateField('site_name', e.target.value)}
                  placeholder="Oryzen"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  Email de contact
                </label>
                <input
                  type="email"
                  value={settings.contact_email || ''}
                  onChange={(e) => updateField('contact_email', e.target.value)}
                  placeholder="contact@oryzen.fr"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  value={settings.contact_phone || ''}
                  onChange={(e) => updateField('contact_phone', e.target.value)}
                  placeholder="+33 1 23 45 67 89"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  Logo URL
                </label>
                <input
                  type="text"
                  value={settings.site_logo || ''}
                  onChange={(e) => updateField('site_logo', e.target.value)}
                  placeholder="/logo.png"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-primary mb-2">
                Description du site
              </label>
              <textarea
                value={settings.site_description || ''}
                onChange={(e) => updateField('site_description', e.target.value)}
                placeholder="Agence web et IA spécialisée dans la transformation digitale..."
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-primary mb-2">
                Adresse
              </label>
              <textarea
                value={settings.contact_address || ''}
                onChange={(e) => updateField('contact_address', e.target.value)}
                placeholder="123 Rue de la République, 75001 Paris, France"
                rows={2}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
              />
            </div>
          </div>
        )}

        {activeTab === 'seo' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-dark-primary mb-4">Référencement & Analytics</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  Titre méta par défaut
                </label>
                <input
                  type="text"
                  value={settings.default_meta_title || ''}
                  onChange={(e) => updateField('default_meta_title', e.target.value)}
                  placeholder="Oryzen - Agence Web & IA"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
                />
                <p className="text-sm text-gray-500 mt-1">Maximum 60 caractères</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  Google Analytics ID
                </label>
                <input
                  type="text"
                  value={settings.google_analytics_id || ''}
                  onChange={(e) => updateField('google_analytics_id', e.target.value)}
                  placeholder="G-XXXXXXXXXX"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  Description méta par défaut
                </label>
                <textarea
                  value={settings.default_meta_description || ''}
                  onChange={(e) => updateField('default_meta_description', e.target.value)}
                  placeholder="Développement web, intelligence artificielle et transformation digitale pour PME en France"
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
                />
                <p className="text-sm text-gray-500 mt-1">Maximum 160 caractères</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  Google Tag Manager ID
                </label>
                <input
                  type="text"
                  value={settings.google_tag_manager_id || ''}
                  onChange={(e) => updateField('google_tag_manager_id', e.target.value)}
                  placeholder="GTM-XXXXXXX"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  Robots.txt personnalisé
                </label>
                <textarea
                  value={settings.robots_txt || ''}
                  onChange={(e) => updateField('robots_txt', e.target.value)}
                  placeholder="User-agent: *&#10;Allow: /&#10;Sitemap: https://oryzen.fr/sitemap.xml"
                  rows={5}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent font-mono text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pricing' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-dark-primary mb-4">Tarification & Paiements</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  Devise par défaut
                </label>
                <select
                  value={settings.currency || 'EUR'}
                  onChange={(e) => updateField('currency', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
                >
                  <option value="EUR">EUR (€)</option>
                  <option value="USD">USD ($)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="CHF">CHF (Fr)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  Taux de TVA (%)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={settings.tax_rate || 20}
                  onChange={(e) => updateField('tax_rate', parseFloat(e.target.value))}
                  placeholder="20"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  Remise par défaut (%)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={settings.default_discount || 0}
                  onChange={(e) => updateField('default_discount', parseFloat(e.target.value))}
                  placeholder="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  Moyens de paiement acceptés
                </label>
                <div className="space-y-2">
                  {['Virement bancaire', 'Carte bancaire', 'PayPal', 'Chèque'].map(method => (
                    <label key={method} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={settings.payment_methods?.includes(method) || false}
                        onChange={(e) => {
                          const current = settings.payment_methods || [];
                          if (e.target.checked) {
                            updateField('payment_methods', [...current, method]);
                          } else {
                            updateField('payment_methods', current.filter(m => m !== method));
                          }
                        }}
                        className="w-4 h-4 text-beige-primary focus:ring-beige-primary border-gray-300 rounded"
                      />
                      <span className="text-dark-primary">{method}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-beige-light p-4 rounded-md">
              <h3 className="font-medium text-dark-primary mb-2">💡 Exemple de calcul</h3>
              <div className="text-sm text-dark-light space-y-1">
                <p>Prix HT : 1 000 €</p>
                <p>TVA ({settings.tax_rate || 20}%) : {((settings.tax_rate || 20) * 10).toFixed(2)} €</p>
                <p>Remise ({settings.default_discount || 0}%) : -{((settings.default_discount || 0) * 10).toFixed(2)} €</p>
                <p className="font-semibold text-dark-primary pt-2 border-t border-beige-primary">
                  Total TTC : {(1000 * (1 + (settings.tax_rate || 20) / 100) * (1 - (settings.default_discount || 0) / 100)).toFixed(2)} €
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-dark-primary mb-4">Notifications & Emails</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  Email administrateur
                </label>
                <input
                  type="email"
                  value={settings.admin_email || ''}
                  onChange={(e) => updateField('admin_email', e.target.value)}
                  placeholder="admin@oryzen.fr"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
                />
                <p className="text-sm text-gray-500 mt-1">Reçoit toutes les notifications</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  Email notifications
                </label>
                <input
                  type="email"
                  value={settings.notification_email || ''}
                  onChange={(e) => updateField('notification_email', e.target.value)}
                  placeholder="notifications@oryzen.fr"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
                />
                <p className="text-sm text-gray-500 mt-1">Email pour envoi automatique</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  SMTP Host
                </label>
                <input
                  type="text"
                  value={settings.smtp_host || ''}
                  onChange={(e) => updateField('smtp_host', e.target.value)}
                  placeholder="smtp.gmail.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  SMTP Port
                </label>
                <input
                  type="number"
                  value={settings.smtp_port || 587}
                  onChange={(e) => updateField('smtp_port', parseInt(e.target.value))}
                  placeholder="587"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  SMTP User
                </label>
                <input
                  type="text"
                  value={settings.smtp_user || ''}
                  onChange={(e) => updateField('smtp_user', e.target.value)}
                  placeholder="noreply@oryzen.fr"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-primary mb-2">
                  Webhook URL (optionnel)
                </label>
                <input
                  type="url"
                  value={settings.webhook_url || ''}
                  onChange={(e) => updateField('webhook_url', e.target.value)}
                  placeholder="https://api.example.com/webhook"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-beige-primary focus:border-transparent"
                />
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-md border border-blue-200">
              <h3 className="font-medium text-blue-900 mb-2">ℹ️ Types de notifications</h3>
              <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                <li>Nouveau devis créé</li>
                <li>Nouveau contact reçu</li>
                <li>Statut devis modifié (envoyé, accepté, refusé)</li>
                <li>Nouveau projet publié</li>
                <li>Erreur système critique</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
