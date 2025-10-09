import { Card } from '@/components/ui/Card';

export default function SystemPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-dark-primary">Système</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-8 text-center">
          <div className="text-5xl mb-3">💾</div>
          <h3 className="text-xl font-semibold text-dark-primary mb-2">Backups</h3>
          <p className="text-sm text-dark-light">
            Sauvegardes & restauration base de données
          </p>
        </Card>
        
        <Card className="p-8 text-center">
          <div className="text-5xl mb-3">📋</div>
          <h3 className="text-xl font-semibold text-dark-primary mb-2">Logs</h3>
          <p className="text-sm text-dark-light">
            Logs admin, système, erreurs
          </p>
        </Card>
        
        <Card className="p-8 text-center">
          <div className="text-5xl mb-3">👤</div>
          <h3 className="text-xl font-semibold text-dark-primary mb-2">Users Admin</h3>
          <p className="text-sm text-dark-light">
            Gestion profils administrateurs
          </p>
        </Card>
        
        <Card className="p-8 text-center">
          <div className="text-5xl mb-3">📊</div>
          <h3 className="text-xl font-semibold text-dark-primary mb-2">Monitoring</h3>
          <p className="text-sm text-dark-light">
            Performances, alertes, santé système
          </p>
        </Card>
      </div>
      
      <Card className="p-6">
        <div className="text-sm text-dark-lighter text-center">
          📋 À implémenter : Voir BACKEND.md section "Configuration Site & Système"
        </div>
      </Card>
    </div>
  );
}
