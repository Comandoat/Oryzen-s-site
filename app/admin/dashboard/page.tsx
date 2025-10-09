import { Suspense } from 'react';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { Card } from '@/components/ui/Card';

// Composants Stats Cards
async function StatsCards() {
  const stats = await getDashboardStats();

  const cards = [
    {
      title: 'Visiteurs (30j)',
      value: stats.visitors.total.toLocaleString('fr-FR'),
      change: stats.visitors.change,
      changeType: stats.visitors.changeType,
      icon: '👥'
    },
    {
      title: 'Devis générés',
      value: stats.quotes.total.toString(),
      change: stats.quotes.change,
      changeType: stats.quotes.changeType,
      icon: '📝'
    },
    {
      title: 'Taux conversion',
      value: `${stats.conversion.rate}%`,
      change: stats.conversion.change,
      changeType: stats.conversion.changeType,
      icon: '📈'
    },
    {
      title: 'CA prévisionnel',
      value: `${stats.revenue.total}€`,
      change: stats.revenue.change,
      changeType: stats.revenue.changeType,
      icon: '💰'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <Card key={index} variant="default" className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-dark-light mb-1">{card.title}</p>
              <p className="text-2xl font-bold text-dark-primary">{card.value}</p>
              <p
                className={`text-sm mt-1 ${
                  card.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {card.change}
              </p>
            </div>
            <div className="text-4xl">{card.icon}</div>
          </div>
        </Card>
      ))}
    </div>
  );
}

// Composant activité récente
async function RecentActivity() {
  const recentQuotes = await getRecentQuotes();
  const recentContacts = await getRecentContacts();

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-dark-primary mb-4">Activité récente</h3>
      <div className="space-y-4">
        {recentQuotes.slice(0, 5).map((quote: any) => (
          <div key={quote.id} className="flex items-center justify-between border-b border-beige-primary pb-3">
            <div>
              <p className="font-medium text-dark-primary">{quote.client_name}</p>
              <p className="text-sm text-dark-light">{quote.project_type}</p>
            </div>
            <div className="text-right">
              <p className="font-medium text-dark-primary">
                {(quote.estimated_price / 100).toLocaleString('fr-FR')}€
              </p>
              <p className="text-xs text-dark-lighter">
                {new Date(quote.created_at).toLocaleDateString('fr-FR')}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

// Récupération stats dashboard
async function getDashboardStats() {
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  // Visiteurs 30 derniers jours
  const { data: visitorsData } = await supabaseAdmin
    .from('visitor_sessions')
    .select('id, created_at')
    .gte('created_at', thirtyDaysAgo.toISOString());

  // Devis générés
  const { data: quotesData } = await supabaseAdmin
    .from('quotes')
    .select('id, estimated_price, status, created_at')
    .gte('created_at', thirtyDaysAgo.toISOString());

  // Calculs
  const totalVisitors = visitorsData?.length || 0;
  const totalQuotes = quotesData?.length || 0;
  const conversionRate = totalVisitors > 0 ? ((totalQuotes / totalVisitors) * 100).toFixed(1) : '0.0';
  const potentialRevenue = quotesData?.reduce((sum, quote) => sum + quote.estimated_price / 100, 0) || 0;

  return {
    visitors: {
      total: totalVisitors,
      change: '+12%',
      changeType: 'positive' as const
    },
    quotes: {
      total: totalQuotes,
      change: '+8%',
      changeType: 'positive' as const
    },
    conversion: {
      rate: conversionRate,
      change: '+2.1%',
      changeType: 'positive' as const
    },
    revenue: {
      total: Math.round(potentialRevenue).toLocaleString('fr-FR'),
      change: '+25%',
      changeType: 'positive' as const
    }
  };
}

async function getRecentQuotes() {
  const { data } = await supabaseAdmin
    .from('quotes')
    .select('id, client_name, project_type, estimated_price, created_at')
    .order('created_at', { ascending: false })
    .limit(5);

  return data || [];
}

async function getRecentContacts() {
  const { data } = await supabaseAdmin
    .from('contact_submissions')
    .select('id, name, email, type, created_at')
    .order('created_at', { ascending: false })
    .limit(5);

  return data || [];
}

// Skeleton loading
function StatsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[...Array(4)].map((_, i) => (
        <Card key={i} className="p-6 animate-pulse">
          <div className="h-20 bg-beige-light rounded" />
        </Card>
      ))}
    </div>
  );
}

function ActivitySkeleton() {
  return (
    <Card className="p-6 animate-pulse">
      <div className="h-6 bg-beige-light rounded w-1/3 mb-4" />
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 bg-beige-light rounded" />
        ))}
      </div>
    </Card>
  );
}

// Page principale
export default async function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-dark-primary">Dashboard</h1>
        <div className="text-sm text-dark-light">
          Dernière mise à jour: {new Date().toLocaleString('fr-FR')}
        </div>
      </div>

      {/* Stats Cards */}
      <Suspense fallback={<StatsSkeleton />}>
        <StatsCards />
      </Suspense>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <Suspense fallback={<ActivitySkeleton />}>
          <RecentActivity />
        </Suspense>

        {/* Quick Actions */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-dark-primary mb-4">Actions rapides</h3>
          <div className="grid grid-cols-2 gap-4">
            <a
              href="/admin/quotes"
              className="flex flex-col items-center justify-center p-6 bg-beige-primary rounded-md hover:bg-beige-light transition-colors"
            >
              <span className="text-3xl mb-2">📝</span>
              <span className="text-sm font-medium text-dark-primary">Voir devis</span>
            </a>
            <a
              href="/admin/analytics"
              className="flex flex-col items-center justify-center p-6 bg-beige-primary rounded-md hover:bg-beige-light transition-colors"
            >
              <span className="text-3xl mb-2">📈</span>
              <span className="text-sm font-medium text-dark-primary">Analytics</span>
            </a>
            <a
              href="/admin/services"
              className="flex flex-col items-center justify-center p-6 bg-beige-primary rounded-md hover:bg-beige-light transition-colors"
            >
              <span className="text-3xl mb-2">🛠️</span>
              <span className="text-sm font-medium text-dark-primary">Services</span>
            </a>
            <a
              href="/admin/projects"
              className="flex flex-col items-center justify-center p-6 bg-beige-primary rounded-md hover:bg-beige-light transition-colors"
            >
              <span className="text-3xl mb-2">🎨</span>
              <span className="text-sm font-medium text-dark-primary">Portfolio</span>
            </a>
          </div>
        </Card>
      </div>
    </div>
  );
}
