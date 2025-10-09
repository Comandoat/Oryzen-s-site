'use client';

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { useEffect, useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import type { Database } from '@/lib/database.types';

type Project = {
  id: string;
  title: string;
  category: string;
  client_name: string | null;
  featured_image_url: string | null;
  published: boolean | null;
  is_featured: boolean | null;
  short_description: string | null;
};

type ProjectMedia = {
  id: string;
  url: string;
  alt_text: string | null;
  is_featured: boolean | null;
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [viewFilter, setViewFilter] = useState<'all' | 'published' | 'draft'>('all');

  const supabase = createClientComponentClient<Database>();

  useEffect(() => { loadProjects(); }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase.from('projects').select('id, title, category, client_name, featured_image_url, published, is_featured, short_description').order('created_at', { ascending: false });
      if (error) throw error;
      setProjects(data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const togglePublished = async (id: string, published: boolean) => {
    try {
      const { error } = await supabase.from('projects').update({ published, published_at: published ? new Date().toISOString() : null }).eq('id', id);
      if (error) throw error;
      setSuccess(`Projet ${published ? 'publié' : 'dépublié'} !`);
      await loadProjects();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const filteredProjects = projects.filter(p => {
    if (viewFilter === 'published') return p.published;
    if (viewFilter === 'draft') return !p.published;
    return true;
  });

  if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="text-dark-primary">Chargement...</div></div>;

  return (
    <div className="min-h-screen bg-beige-light p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-dark-primary">Gestion Portfolio</h1>
            <p className="text-dark-light mt-2">Gérez vos projets avec galerie d'images</p>
          </div>
          <button onClick={() => { setEditingProject(null); setShowModal(true); }} className="px-6 py-3 bg-dark-primary text-beige-primary rounded-md hover:bg-dark-light transition">+ Nouveau Projet</button>
        </div>

        {error && <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-800 rounded-md">{error}</div>}
        {success && <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-800 rounded-md">{success}</div>}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Projets" value={projects.length} icon="🎨" />
          <StatCard title="Publiés" value={projects.filter(p => p.published).length} icon="✅" />
          <StatCard title="Brouillons" value={projects.filter(p => !p.published).length} icon="✏️" />
          <StatCard title="Featured" value={projects.filter(p => p.is_featured).length} icon="⭐" />
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-6 border border-beige-primary">
          <div className="flex items-center gap-4 mb-6">
            <button onClick={() => setViewFilter('all')} className={`px-4 py-2 rounded-md transition ${viewFilter === 'all' ? 'bg-dark-primary text-beige-primary' : 'bg-beige-primary text-dark-primary hover:bg-beige-light'}`}>Tous ({projects.length})</button>
            <button onClick={() => setViewFilter('published')} className={`px-4 py-2 rounded-md transition ${viewFilter === 'published' ? 'bg-dark-primary text-beige-primary' : 'bg-beige-primary text-dark-primary hover:bg-beige-light'}`}>Publiés ({projects.filter(p => p.published).length})</button>
            <button onClick={() => setViewFilter('draft')} className={`px-4 py-2 rounded-md transition ${viewFilter === 'draft' ? 'bg-dark-primary text-beige-primary' : 'bg-beige-primary text-dark-primary hover:bg-beige-light'}`}>Brouillons ({projects.filter(p => !p.published).length})</button>
          </div>

          {filteredProjects.length === 0 ? (
            <p className="text-center text-dark-light py-12">Aucun projet. Créez-en un !</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map(project => (
                <div key={project.id} className="bg-white border border-beige-primary rounded-lg overflow-hidden hover:shadow-lg transition">
                  <div className="relative h-48 bg-beige-light">
                    {project.featured_image_url ? (
                      <img src={project.featured_image_url} alt={project.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex items-center justify-center h-full text-6xl">🎨</div>
                    )}
                    <div className="absolute top-2 right-2 flex gap-2">
                      {project.is_featured && <span className="px-2 py-1 bg-yellow-500 text-white rounded text-xs font-medium">⭐ Featured</span>}
                      {project.published ? (
                        <span className="px-2 py-1 bg-green-500 text-white rounded text-xs font-medium">✓ Publié</span>
                      ) : (
                        <span className="px-2 py-1 bg-gray-500 text-white rounded text-xs font-medium">Brouillon</span>
                      )}
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${project.category === 'web' ? 'bg-blue-100 text-blue-800' : project.category === 'ai' ? 'bg-purple-100 text-purple-800' : project.category === 'marketing' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'}`}>{project.category}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-dark-primary mb-2">{project.title}</h3>
                    {project.client_name && <p className="text-dark-light text-sm mb-2">Client: {project.client_name}</p>}
                    {project.short_description && <p className="text-dark-light text-sm line-clamp-2 mb-4">{project.short_description}</p>}
                    <div className="flex gap-2">
                      <button onClick={() => togglePublished(project.id, !project.published)} className={`flex-1 px-3 py-2 rounded-md text-sm transition ${project.published ? 'bg-gray-100 text-gray-800 hover:bg-gray-200' : 'bg-green-100 text-green-800 hover:bg-green-200'}`}>{project.published ? 'Dépublier' : 'Publier'}</button>
                      <button onClick={() => { setEditingProject(project); setShowModal(true); }} className="flex-1 px-3 py-2 bg-dark-primary text-beige-primary rounded-md text-sm hover:bg-dark-light transition">Éditer</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showModal && <ProjectModal project={editingProject} onClose={() => { setShowModal(false); setEditingProject(null); }} onSuccess={() => { setShowModal(false); setEditingProject(null); loadProjects(); setSuccess(editingProject ? 'Projet mis à jour !' : 'Projet créé !'); setTimeout(() => setSuccess(''), 3000); }} />}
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

function ProjectModal({ project, onClose, onSuccess }: { project: Project | null; onClose: () => void; onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    title: project?.title || '',
    category: project?.category || 'web',
    client_name: project?.client_name || '',
    short_description: project?.short_description || '',
    published: project?.published ?? false,
    is_featured: project?.is_featured ?? false,
  });
  const [images, setImages] = useState<ProjectMedia[]>([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const supabase = createClientComponentClient<Database>();

  useEffect(() => {
    if (project) loadProjectMedia();
  }, [project]);

  const loadProjectMedia = async () => {
    if (!project) return;
    try {
      const { data, error } = await supabase.from('project_media').select('id, url, alt_text, is_featured').eq('project_id', project.id).order('display_order', { ascending: true });
      if (error) throw error;
      setImages(data || []);
    } catch (err: any) {
      console.error('Load media error:', err);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    if (!project) {
      setError('Sauvegardez d\'abord le projet avant d\'uploader des images');
      return;
    }

    try {
      setUploading(true);
      const file = e.target.files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `${project.id}/${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage.from('projects').upload(fileName, file);
      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage.from('projects').getPublicUrl(fileName);

      const { error: insertError } = await supabase.from('project_media').insert({
        project_id: project.id,
        url: publicUrl,
        media_type: 'image',
        display_order: images.length,
      });
      if (insertError) throw insertError;

      await loadProjectMedia();
      setError('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const deleteImage = async (imageId: string, url: string) => {
    if (!confirm('Supprimer cette image ?')) return;
    try {
      const { error } = await supabase.from('project_media').delete().eq('id', imageId);
      if (error) throw error;

      const path = url.split('/projects/')[1];
      if (path) await supabase.storage.from('projects').remove([path]);

      await loadProjectMedia();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!formData.title) {
      setError('Titre requis');
      return;
    }

    try {
      setSubmitting(true);
      const slug = formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const data: any = {
        title: formData.title,
        slug,
        category: formData.category,
        client_name: formData.client_name || null,
        short_description: formData.short_description || null,
        description: formData.short_description || '',
        published: formData.published,
        is_featured: formData.is_featured,
      };

      if (project) {
        const { error } = await supabase.from('projects').update(data).eq('id', project.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('projects').insert(data);
        if (error) throw error;
      }
      onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const deleteProject = async () => {
    if (!project || !confirm('Supprimer définitivement ce projet et toutes ses images ?')) return;
    try {
      const { error } = await supabase.from('projects').delete().eq('id', project.id);
      if (error) throw error;
      onSuccess();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-beige-primary">
          <h2 className="text-2xl font-bold text-dark-primary">{project ? 'Éditer Projet' : 'Nouveau Projet'}</h2>
          <button onClick={onClose} className="text-dark-light hover:text-dark-primary transition text-2xl">×</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && <div className="p-3 bg-red-100 border border-red-400 text-red-800 rounded-md text-sm">{error}</div>}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-primary mb-2">Titre *</label>
              <input type="text" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className="w-full px-4 py-2 border border-beige-primary rounded-md focus:ring-2 focus:ring-dark-primary" required />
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
            <label className="block text-sm font-medium text-dark-primary mb-2">Client</label>
            <input type="text" value={formData.client_name} onChange={e => setFormData({ ...formData, client_name: e.target.value })} className="w-full px-4 py-2 border border-beige-primary rounded-md focus:ring-2 focus:ring-dark-primary" placeholder="Optionnel" />
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-primary mb-2">Description Courte</label>
            <textarea value={formData.short_description} onChange={e => setFormData({ ...formData, short_description: e.target.value })} rows={3} className="w-full px-4 py-2 border border-beige-primary rounded-md focus:ring-2 focus:ring-dark-primary" placeholder="Résumé du projet" />
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={formData.published} onChange={e => setFormData({ ...formData, published: e.target.checked })} className="w-5 h-5 text-dark-primary" />
              <span className="text-dark-primary">Publié (visible sur le site)</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={formData.is_featured} onChange={e => setFormData({ ...formData, is_featured: e.target.checked })} className="w-5 h-5 text-dark-primary" />
              <span className="text-dark-primary">⭐ Featured</span>
            </label>
          </div>

          {project && (
            <div className="border-t border-beige-primary pt-6">
              <h3 className="text-lg font-semibold text-dark-primary mb-4">📸 Galerie Images</h3>
              <div className="mb-4">
                <label className="block text-sm font-medium text-dark-primary mb-2">Ajouter des images</label>
                <input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} className="w-full px-4 py-2 border border-beige-primary rounded-md" />
                {uploading && <p className="text-sm text-dark-light mt-2">Upload en cours...</p>}
              </div>

              {images.length > 0 && (
                <div className="grid grid-cols-4 gap-4">
                  {images.map((img, idx) => (
                    <div key={img.id} className="relative group">
                      <img src={img.url} alt={img.alt_text || ''} onClick={() => { setLightboxIndex(idx); setLightboxOpen(true); }} className="w-full h-32 object-cover rounded-md cursor-pointer hover:opacity-80 transition" />
                      <button type="button" onClick={() => deleteImage(img.id, img.url)} className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition">🗑️</button>
                    </div>
                  ))}
                </div>
              )}

              <Lightbox open={lightboxOpen} close={() => setLightboxOpen(false)} index={lightboxIndex} slides={images.map(img => ({ src: img.url, alt: img.alt_text || '' }))} />
            </div>
          )}

          <div className="flex justify-between pt-4 border-t border-beige-primary">
            {project && (
              <button type="button" onClick={deleteProject} className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition">🗑️ Supprimer Projet</button>
            )}
            <div className="flex gap-3 ml-auto">
              <button type="button" onClick={onClose} className="px-6 py-2 bg-beige-primary text-dark-primary rounded-md hover:bg-beige-light transition">Annuler</button>
              <button type="submit" disabled={submitting} className="px-6 py-2 bg-dark-primary text-beige-primary rounded-md hover:bg-dark-light transition disabled:opacity-50">{submitting ? 'Enregistrement...' : project ? 'Mettre à jour' : 'Créer'}</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
