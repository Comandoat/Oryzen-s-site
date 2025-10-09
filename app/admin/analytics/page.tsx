import { Card } from '@/components/ui/Card';

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-dark-primary">Analytics</h1>
      
      <Card className="p-12 text-center">
        <div className="text-6xl mb-4">📈</div>
        <h2 className="text-2xl font-semibold text-dark-primary mb-2">
          Analytics Avancées
        </h2>
        <p className="text-dark-light mb-6">
          Dashboard analytics avec graphiques, funnel conversion, et rapports détaillés.
        </p>
        <div className="text-sm text-dark-lighter">
          📋 À implémenter : Voir BACKEND.md section "Analytics Dashboard Avancé"
        </div>
      </Card>
    </div>
  );
}
