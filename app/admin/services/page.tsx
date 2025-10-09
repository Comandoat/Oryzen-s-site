'use client';

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { useEffect, useState } from 'react';
import { DndContext, closestCenter, DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Database } from '@/lib/database.types';

type Service = {
  id: string;
  title: string;
  category: string;
  base_price: number | null;
  display_order: number | null;
  active: boolean | null;
  is_featured: boolean | null;
  description: string;
  icon: string | null;
};

function SortableService({ service, onEdit, onToggleActive }: { service: Service; onEdit: (s: Service) => void; onToggleActive: (id: string, active: boolean) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: service.id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  const categoryColors: Record<string, string> = {
    web: 'bg-blue-100 text-blue-800',
    ai: 'bg-purple-100 text-purple-800',
    marketing: 'bg-green-100 text-green-800',
    consulting: 'bg-orange-100 text-orange-800',
  };

  return (
    <div ref={setNodeRef} style={style} className="bg-white border border-beige-primary rounded-lg p-4 flex items-center gap-4 hover:shadow-md transition">
      <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-2xl">⋮⋮</div>
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl">{service.icon || '🛠️'}</span>
          <h3 className="text-lg font-semibold text-dark-primary">{service.title}</h3>
          <span className={`px-2 py-1 rounded text-xs font-medium ${categoryColors[service.category] || 'bg-gray-100 text-gray-800'}`}>{service.category}</span>
          {service.is_featured && <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs font-medium">⭐ Featured</span>}
        </div>
        <p className="text-dark-light text-sm line-clamp-2">{service.description}</p>
        {service.base_price && <p className="text-dark-primary font-semibold mt-2">{service.base_price.toLocaleString('fr-FR')} € HT</p>}
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => onToggleActive(service.id, !service.active)} className={`px-4 py-2 rounded-md transition ${service.active ? 'bg-green-100 text-green-800 hover:bg-green-200' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
          {service.active ? '✓ Actif' : '✗ Inactif'}
        </button>
        <button onClick={() => onEdit(service)} className="px-4 py-2 bg-dark-primary text-beige-primary rounded-md hover:bg-dark-light transition">✏️ Éditer</button>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const supabase = createClientComponentClient<Database>();
  const sensors = useSensors(useSensor(PointerSensor));

  useEffect(() => { loadServices(); }, []);

  const loadServices = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase.from('services').select('id, title, category, base_price, display_order, active, is_featured, description, icon').order('display_order', { ascending: true });
      if (error) throw error;
      setServices(data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = services.findIndex(s => s.id === active.id);
    const newIndex = services.findIndex(s => s.id === over.id);
    const reordered = arrayMove(services, oldIndex, newIndex);
    setServices(reordered);

    try {
      await Promise.all(reordered.map((service, index) => supabase.from('services').update({ display_order: index }).eq('id', service.id)));
      setSuccess('Ordre mis à jour !');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err: any) {
      setError(err.message);
      await loadServices();
    }
  };

  const toggleActive = async (id: string, active: boolean) => {
    try {
      const { error } = await supabase.from('services').update({ active }).eq('id', id);
      if (error) throw error;
      setSuccess(`Service ${active ? 'activé' : 'désactivé'} !`);
      await loadServices();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const openEditModal = (service: Service | null) => {
    setEditingService(service);
    setShowModal(true);
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="text-dark-primary">Chargement...</div></div>;

  return (
    <div className="min-h-screen bg-beige-light p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-dark-primary">Gestion Services</h1>
            <p className="text-dark-light mt-2">Gérez vos offres de services - Glisser-déposer pour réorganiser</p>
          </div>
          <button onClick={() => openEditModal(null)} className="px-6 py-3 bg-dark-primary text-beige-primary rounded-md hover:bg-dark-light transition">+ Nouveau Service</button>
        </div>

        {error && <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-800 rounded-md">{error}</div>}
        {success && <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-800 rounded-md">{success}</div>}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Services" value={services.length} icon="🛠️" />
          <StatCard title="Actifs" value={services.filter(s => s.active).length} icon="✅" />
          <StatCard title="Featured" value={services.filter(s => s.is_featured).length} icon="⭐" />
          <StatCard title="Prix Moyen" value={`${Math.round(services.filter(s => s.base_price).reduce((sum, s) => sum + (s.base_price || 0), 0) / services.filter(s => s.base_price).length || 0)} €`} icon="💰" />
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-beige-primary">
          <h2 className="text-xl font-semibold text-dark-primary mb-4">📋 Liste des Services (glisser-déposer pour réorganiser)</h2>
          {services.length === 0 ? (
            <p className="text-center text-dark-light py-12">Aucun service. Créez-en un !</p>
          ) : (
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={services.map(s => s.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-3">
                  {services.map(service => <SortableService key={service.id} service={service} onEdit={openEditModal} onToggleActive={toggleActive} />)}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </div>
      </div>

      {showModal && <ServiceModal service={editingService} onClose={() => { setShowModal(false); setEditingService(null); }} onSuccess={() => { setShowModal(false); setEditingService(null); loadServices(); setSuccess(editingService ? 'Service mis à jour !' : 'Service créé !'); setTimeout(() => setSuccess(''), 3000); }} />}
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

function ServiceModal({ service, onClose, onSuccess }: { service: Service | null; onClose: () => void; onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    title: service?.title || '',
    category: service?.category || 'web',
    description: service?.description || '',
    base_price: service?.base_price?.toString() || '',
    icon: service?.icon || '🛠️',
    active: service?.active ?? true,
    is_featured: service?.is_featured ?? false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const supabase = createClientComponentClient<Database>();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!formData.title || !formData.description) {
      setError('Titre et description requis');
      return;
    }

    try {
      setSubmitting(true);
      const slug = formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const data: any = {
        title: formData.title,
        slug,
        category: formData.category,
        description: formData.description,
        base_price: formData.base_price ? parseFloat(formData.base_price) : null,
        icon: formData.icon,
        active: formData.active,
        is_featured: formData.is_featured,
      };

      if (service) {
        const { error } = await supabase.from('services').update(data).eq('id', service.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('services').insert(data);
        if (error) throw error;
      }
      onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const deleteService = async () => {
    if (!service || !confirm('Supprimer définitivement ce service ?')) return;
    try {
      const { error } = await supabase.from('services').delete().eq('id', service.id);
      if (error) throw error;
      onSuccess();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-beige-primary">
          <h2 className="text-2xl font-bold text-dark-primary">{service ? 'Éditer Service' : 'Nouveau Service'}</h2>
          <button onClick={onClose} className="text-dark-light hover:text-dark-primary transition text-2xl">×</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && <div className="p-3 bg-red-100 border border-red-400 text-red-800 rounded-md text-sm">{error}</div>}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-primary mb-2">Icône (emoji)</label>
              <input type="text" value={formData.icon} onChange={e => setFormData({ ...formData, icon: e.target.value })} className="w-full px-4 py-2 border border-beige-primary rounded-md focus:ring-2 focus:ring-dark-primary" placeholder="🛠️" />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-primary mb-2">Catégorie *</label>
              <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} className="w-full px-4 py-2 border border-beige-primary rounded-md focus:ring-2 focus:ring-dark-primary" required>
                <option value="web">Web</option>
                <option value="ai">IA</option>
                <option value="marketing">Marketing</option>
                <option value="consulting">Consulting</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-primary mb-2">Titre *</label>
            <input type="text" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className="w-full px-4 py-2 border border-beige-primary rounded-md focus:ring-2 focus:ring-dark-primary" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-primary mb-2">Description *</label>
            <textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} rows={4} className="w-full px-4 py-2 border border-beige-primary rounded-md focus:ring-2 focus:ring-dark-primary" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-primary mb-2">Prix de Base (€ HT)</label>
            <input type="number" step="0.01" value={formData.base_price} onChange={e => setFormData({ ...formData, base_price: e.target.value })} className="w-full px-4 py-2 border border-beige-primary rounded-md focus:ring-2 focus:ring-dark-primary" placeholder="Optionnel" />
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={formData.active} onChange={e => setFormData({ ...formData, active: e.target.checked })} className="w-5 h-5 text-dark-primary" />
              <span className="text-dark-primary">Actif (visible sur le site)</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={formData.is_featured} onChange={e => setFormData({ ...formData, is_featured: e.target.checked })} className="w-5 h-5 text-dark-primary" />
              <span className="text-dark-primary">⭐ Featured (mise en avant)</span>
            </label>
          </div>

          <div className="flex justify-between pt-4">
            {service && (
              <button type="button" onClick={deleteService} className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition">🗑️ Supprimer</button>
            )}
            <div className="flex gap-3 ml-auto">
              <button type="button" onClick={onClose} className="px-6 py-2 bg-beige-primary text-dark-primary rounded-md hover:bg-beige-light transition">Annuler</button>
              <button type="submit" disabled={submitting} className="px-6 py-2 bg-dark-primary text-beige-primary rounded-md hover:bg-dark-light transition disabled:opacity-50">{submitting ? 'Enregistrement...' : service ? 'Mettre à jour' : 'Créer'}</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
