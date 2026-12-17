import { getAdminSession } from '@/lib/auth';
import {
  getBirds,
  getCategories,
  getContactMessages,
  getGalleryImages,
  getHabitats,
  getSiteContent,
  hasPostgresConfig,
} from '@/lib/database';
import AdminLogin from '@/components/admin/AdminLogin';
import AdminDashboard from '@/components/admin/AdminDashboard';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await getAdminSession();

  if (!session) {
    return <AdminLogin />;
  }

  const [birds, categories, habitats, gallery, siteContent, messages] =
    await Promise.all([
      getBirds(),
      getCategories(),
      getHabitats(),
      getGalleryImages(),
      getSiteContent(),
      getContactMessages(),
    ]);

  return (
    <AdminDashboard
      user={{
        id: session.sub,
        email: session.email,
        name: session.name,
        role: session.role,
      }}
      dbMode={hasPostgresConfig() ? 'PostgreSQL Connected' : 'Demo Seed Store (Set DATABASE_URL for Postgres)'}
      initialData={{
        birds,
        categories,
        habitats,
        gallery,
        siteContent,
        messages,
      }}
    />
  );
}
