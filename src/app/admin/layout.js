import '@/styles/admin.css';

export const metadata = {
  title: 'Admin Dashboard — Bird World CMS',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <div className="min-h-screen">{children}</div>;
}
