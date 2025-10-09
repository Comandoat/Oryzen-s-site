import { Card } from '@/components/ui/Card';

export default function ContentPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-dark-primary">Gestion Contenu</h1>
      
      <Card className="p-12 text-center">
        <div className="text-6xl mb-4">📄</div>
        <h2 className="text-2xl font-semibold text-dark-primary mb-2">
          Configuration Site
        </h2>
        <p className="text-dark-light mb-6">
          Paramètres généraux, SEO, pricing, contenu dynamique homepage.
        </p>
        <div className="text-sm text-dark-lighter">
          📋 À implémenter : Interface settings avec catégories (General, SEO, Pricing, Notifications)
        </div>
      </Card>
    </div>
  );
}
