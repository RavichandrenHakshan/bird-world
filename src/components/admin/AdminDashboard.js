'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Bird,
  Camera,
  CheckCircle2,
  Database,
  Edit3,
  ExternalLink,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Plus,
  Trash2,
  Trees,
  Upload,
  X,
} from 'lucide-react';
import BirdFormModal from '@/components/admin/BirdFormModal';

const NAV_TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'birds', label: 'Birds Catalog', icon: Bird },
  { id: 'categories', label: 'Categories', icon: FolderKanban },
  { id: 'habitats', label: 'Habitats', icon: Trees },
  { id: 'gallery', label: 'Photo Gallery', icon: Camera },
  { id: 'content', label: 'Website Content', icon: FileText },
  { id: 'messages', label: 'Inquiries', icon: Mail },
];

export default function AdminDashboard({ user, dbMode, initialData }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [birds, setBirds] = useState(initialData.birds || []);
  const [categories, setCategories] = useState(initialData.categories || []);
  const [habitats, setHabitats] = useState(initialData.habitats || []);
  const [gallery, setGallery] = useState(initialData.gallery || []);
  const [siteContent, setSiteContent] = useState(initialData.siteContent || {});
  const [messages] = useState(initialData.messages || []);

  const [birdModal, setBirdModal] = useState({ open: false, bird: null });
  const [birdFilter, setBirdFilter] = useState('');
  const [toast, setToast] = useState('');

  // Quick inline forms for Category, Habitat, Gallery
  const [newCategory, setNewCategory] = useState({
    name: '',
    description: '',
    cover_image: '/images/birds/sri-lanka-blue-magpie.jpg',
  });
  const [newHabitat, setNewHabitat] = useState({
    name: '',
    subtitle: '',
    description: '',
    climate: '',
    elevation_range: '',
    sri_lanka_locations: '',
    cover_image: '/images/habitats/rainforests.jpg',
  });
  const [newGallery, setNewGallery] = useState({
    title: '',
    location: '',
    category: 'Sri Lankan Endemics',
    photographer: 'Bird World Archive',
    image_url: '',
    caption: '',
  });
  const [savingContent, setSavingContent] = useState(false);

  function notify(msg) {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  }

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.refresh();
  }

  /* ---- BIRD CRUD ---- */
  function handleBirdSaved(savedBird, isEditing) {
    if (isEditing) {
      setBirds((prev) => prev.map((b) => (b.id === savedBird.id ? savedBird : b)));
      notify(`Updated "${savedBird.common_name}".`);
    } else {
      setBirds((prev) => [savedBird, ...prev]);
      notify(`Added "${savedBird.common_name}" to catalog.`);
    }
    setBirdModal({ open: false, bird: null });
  }

  async function handleDeleteBird(bird) {
    if (!window.confirm(`Delete "${bird.common_name}" permanently?`)) return;
    const res = await fetch(`/api/birds/${bird.id}`, { method: 'DELETE' });
    if (res.ok) {
      setBirds((prev) => prev.filter((b) => b.id !== bird.id));
      notify(`Deleted "${bird.common_name}".`);
    }
  }

  /* ---- CATEGORY CRUD ---- */
  async function handleAddCategory(e) {
    e.preventDefault();
    if (!newCategory.name.trim()) return;
    const res = await fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCategory),
    });
    if (res.ok) {
      const { category } = await res.json();
      setCategories((prev) => [...prev, category]);
      setNewCategory({
        name: '',
        description: '',
        cover_image: '/images/birds/sri-lanka-blue-magpie.jpg',
      });
      notify(`Added category "${category.name}".`);
    }
  }

  async function handleDeleteCategory(cat) {
    if (!window.confirm(`Delete category "${cat.name}"?`)) return;
    const res = await fetch(`/api/categories?id=${cat.id}`, { method: 'DELETE' });
    if (res.ok) {
      setCategories((prev) => prev.filter((c) => c.id !== cat.id));
      notify(`Removed category "${cat.name}".`);
    }
  }

  /* ---- HABITAT CRUD ---- */
  async function handleAddHabitat(e) {
    e.preventDefault();
    if (!newHabitat.name.trim()) return;
    const res = await fetch('/api/habitats', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newHabitat),
    });
    if (res.ok) {
      const { habitat } = await res.json();
      setHabitats((prev) => [...prev, habitat]);
      setNewHabitat({
        name: '',
        subtitle: '',
        description: '',
        climate: '',
        elevation_range: '',
        sri_lanka_locations: '',
        cover_image: '/images/habitats/rainforests.jpg',
      });
      notify(`Added habitat "${habitat.name}".`);
    }
  }

  async function handleDeleteHabitat(hab) {
    if (!window.confirm(`Delete habitat "${hab.name}"?`)) return;
    const res = await fetch(`/api/habitats?id=${hab.id}`, { method: 'DELETE' });
    if (res.ok) {
      setHabitats((prev) => prev.filter((h) => h.id !== hab.id));
      notify(`Removed habitat "${hab.name}".`);
    }
  }

  /* ---- GALLERY CRUD ---- */
  async function handleGalleryUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body: fd });
    if (res.ok) {
      const { url } = await res.json();
      setNewGallery((prev) => ({ ...prev, image_url: url }));
      notify('Photograph uploaded and ready to publish.');
    }
  }

  async function handleAddGallery(e) {
    e.preventDefault();
    if (!newGallery.title.trim() || !newGallery.image_url.trim()) return;
    const res = await fetch('/api/gallery', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newGallery),
    });
    if (res.ok) {
      const { image } = await res.json();
      setGallery((prev) => [image, ...prev]);
      setNewGallery({
        title: '',
        location: '',
        category: 'Sri Lankan Endemics',
        photographer: 'Bird World Archive',
        image_url: '',
        caption: '',
      });
      notify(`Published "${image.title}" to Gallery.`);
    }
  }

  async function handleDeleteGallery(item) {
    if (!window.confirm(`Remove "${item.title}" from gallery?`)) return;
    const res = await fetch(`/api/gallery?id=${item.id}`, { method: 'DELETE' });
    if (res.ok) {
      setGallery((prev) => prev.filter((g) => g.id !== item.id));
      notify(`Removed "${item.title}".`);
    }
  }

  /* ---- WEBSITE CONTENT CMS ---- */
  async function handleSaveContent(e) {
    e.preventDefault();
    setSavingContent(true);
    try {
      const res = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(siteContent),
      });
      if (res.ok) {
        const { content } = await res.json();
        setSiteContent(content);
        notify('Website content saved successfully.');
      }
    } finally {
      setSavingContent(false);
    }
  }

  const filteredBirds = birds.filter((b) => {
    const q = birdFilter.trim().toLowerCase();
    if (!q) return true;
    return (
      b.common_name.toLowerCase().includes(q) ||
      b.scientific_name.toLowerCase().includes(q) ||
      b.family_name.toLowerCase().includes(q)
    );
  });

  const endemicCount = birds.filter((b) => b.is_endemic_sri_lanka).length;

  return (
    <div className="admin-shell">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`admin-sidebar fixed lg:static inset-y-0 left-0 z-40 transform transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo/bird-world-logo.svg"
              alt="Bird World logo"
              width={36}
              height={36}
              className="rounded-lg"
            />
            <div>
              <p className="font-serif text-base font-bold text-white leading-tight">
                Bird World
              </p>
              <p className="text-[10px] uppercase tracking-[0.16em] text-forest-300">
                Admin CMS
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-forest-200 hover:text-white"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-3.5 space-y-1 flex-1 overflow-y-auto">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setSidebarOpen(false);
                }}
                className={`admin-nav-btn ${activeTab === tab.id ? 'active' : ''}`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2.5">
          <Link
            href="/"
            className="admin-nav-btn bg-white/5 hover:bg-white/10 text-forest-100"
          >
            <ExternalLink className="w-4 h-4" />
            <span>View Public Website</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="admin-nav-btn text-rose-300 hover:bg-rose-500/20 hover:text-rose-100"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="admin-main">
        {/* Topbar */}
        <header className="admin-topbar">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-gray-200 hover:bg-gray-50"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-serif text-xl font-bold text-forest-950 capitalize">
              {NAV_TABS.find((t) => t.id === activeTab)?.label || 'Dashboard'}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-50 text-forest-800 text-xs font-semibold border border-forest-200">
              <Database className="w-3.5 h-3.5" />
              {dbMode}
            </span>
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-forest-950">{user.name}</p>
              <p className="text-[11px] text-gray-500">{user.email}</p>
            </div>
          </div>
        </header>

        {/* Notification Toast */}
        {toast && (
          <div className="mx-6 mt-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        <main className="p-6 space-y-6 flex-1">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="admin-card p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    Total Species
                  </p>
                  <p className="font-serif text-3xl font-bold text-forest-950 mt-1">
                    {birds.length}
                  </p>
                  <p className="text-xs text-emerald-700 mt-1">
                    {endemicCount} Sri Lanka endemics
                  </p>
                </div>
                <div className="admin-card p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    Categories
                  </p>
                  <p className="font-serif text-3xl font-bold text-forest-950 mt-1">
                    {categories.length}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Active ecological guilds</p>
                </div>
                <div className="admin-card p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    Habitats
                  </p>
                  <p className="font-serif text-3xl font-bold text-forest-950 mt-1">
                    {habitats.length}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Documented ecosystems</p>
                </div>
                <div className="admin-card p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    Gallery Photos
                  </p>
                  <p className="font-serif text-3xl font-bold text-forest-950 mt-1">
                    {gallery.length}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {messages.length} contact inquiries
                  </p>
                </div>
              </div>

              <div className="admin-card p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-lg font-bold text-forest-950">
                      Quick Actions
                    </h2>
                    <p className="text-xs text-gray-500">
                      Manage species profiles, upload wildlife photography, or update editorial copy.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBirdModal({ open: true, bird: null })}
                    className="admin-btn-primary"
                  >
                    <Plus className="w-4 h-4" />
                    Add New Bird
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="text-xs uppercase text-gray-500 border-b border-gray-200">
                      <tr>
                        <th className="py-2.5 pr-4">Species</th>
                        <th className="py-2.5 pr-4">Family</th>
                        <th className="py-2.5 pr-4">Region</th>
                        <th className="py-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {birds.slice(0, 6).map((b) => (
                        <tr key={b.id}>
                          <td className="py-3 pr-4 font-semibold text-forest-950">
                            {b.common_name}{' '}
                            <span className="italic font-normal text-gray-500 text-xs">
                              ({b.scientific_name})
                            </span>
                          </td>
                          <td className="py-3 pr-4 text-gray-700">{b.family_name}</td>
                          <td className="py-3 pr-4 text-gray-600">{b.location_summary}</td>
                          <td className="py-3">
                            <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-forest-50 text-forest-800">
                              {b.conservation_status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: BIRDS CRUD */}
          {activeTab === 'birds' && (
            <div className="admin-card p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <input
                  type="search"
                  value={birdFilter}
                  onChange={(e) => setBirdFilter(e.target.value)}
                  placeholder="Filter catalog by name or family..."
                  className="admin-input max-w-sm"
                />
                <button
                  type="button"
                  onClick={() => setBirdModal({ open: true, bird: null })}
                  className="admin-btn-primary"
                >
                  <Plus className="w-4 h-4" />
                  Add New Bird
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-xs uppercase text-gray-500 border-b border-gray-200">
                    <tr>
                      <th className="py-3 pr-4">Bird</th>
                      <th className="py-3 pr-4">Family &amp; Category</th>
                      <th className="py-3 pr-4">Sri Lanka</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredBirds.map((bird) => (
                      <tr key={bird.id} className="hover:bg-gray-50/70">
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={bird.image_url}
                              alt={bird.common_name}
                              className="w-12 h-10 rounded-lg object-cover bg-gray-100 shrink-0"
                            />
                            <div>
                              <p className="font-semibold text-forest-950">
                                {bird.common_name}
                              </p>
                              <p className="text-xs italic text-gray-500">
                                {bird.scientific_name}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 pr-4 text-xs text-gray-700">
                          <span className="font-semibold block">{bird.family_name}</span>
                          <span className="text-gray-500">{bird.category_slug}</span>
                        </td>
                        <td className="py-3 pr-4 text-xs">
                          {bird.is_endemic_sri_lanka ? (
                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-semibold">
                              Endemic
                            </span>
                          ) : bird.is_sri_lanka ? (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-semibold">
                              Yes
                            </span>
                          ) : (
                            <span className="text-gray-400">Global</span>
                          )}
                        </td>
                        <td className="py-3 pr-4 text-xs font-medium text-gray-700">
                          {bird.conservation_status}
                        </td>
                        <td className="py-3 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setBirdModal({ open: true, bird })}
                              className="admin-btn-outline py-1.5 px-2.5 text-xs"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteBird(bird)}
                              className="admin-btn-danger"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: CATEGORIES */}
          {activeTab === 'categories' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleAddCategory}
                className="lg:col-span-5 admin-card p-6 space-y-4 self-start"
              >
                <h2 className="font-serif text-lg font-bold text-forest-950">
                  Add Bird Category
                </h2>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Category Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newCategory.name}
                    onChange={(e) =>
                      setNewCategory({ ...newCategory, name: e.target.value })
                    }
                    className="admin-input"
                    placeholder="e.g. Nocturnal Birds"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={newCategory.description}
                    onChange={(e) =>
                      setNewCategory({ ...newCategory, description: e.target.value })
                    }
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Cover Image URL
                  </label>
                  <input
                    type="text"
                    value={newCategory.cover_image}
                    onChange={(e) =>
                      setNewCategory({ ...newCategory, cover_image: e.target.value })
                    }
                    className="admin-input"
                  />
                </div>
                <button type="submit" className="admin-btn-primary">
                  <Plus className="w-4 h-4" />
                  Add Category
                </button>
              </form>

              <div className="lg:col-span-7 admin-card p-6 space-y-3">
                <h2 className="font-serif text-lg font-bold text-forest-950">
                  Existing Categories ({categories.length})
                </h2>
                <div className="divide-y divide-gray-100">
                  {categories.map((cat) => (
                    <div
                      key={cat.id}
                      className="py-3.5 flex items-start justify-between gap-4"
                    >
                      <div className="flex items-start gap-3">
                        <img
                          src={cat.cover_image}
                          alt={cat.name}
                          className="w-12 h-10 rounded-lg object-cover shrink-0"
                        />
                        <div>
                          <p className="font-semibold text-sm text-forest-950">
                            {cat.name}
                          </p>
                          <p className="text-xs text-gray-500 line-clamp-2">
                            {cat.description}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteCategory(cat)}
                        className="admin-btn-danger shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: HABITATS */}
          {activeTab === 'habitats' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleAddHabitat}
                className="lg:col-span-5 admin-card p-6 space-y-4 self-start"
              >
                <h2 className="font-serif text-lg font-bold text-forest-950">
                  Add Habitat Ecosystem
                </h2>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Habitat Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newHabitat.name}
                    onChange={(e) =>
                      setNewHabitat({ ...newHabitat, name: e.target.value })
                    }
                    className="admin-input"
                    placeholder="e.g. Mangroves"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={newHabitat.subtitle}
                    onChange={(e) =>
                      setNewHabitat({ ...newHabitat, subtitle: e.target.value })
                    }
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={newHabitat.description}
                    onChange={(e) =>
                      setNewHabitat({ ...newHabitat, description: e.target.value })
                    }
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Sri Lankan Locations
                  </label>
                  <input
                    type="text"
                    value={newHabitat.sri_lanka_locations}
                    onChange={(e) =>
                      setNewHabitat({
                        ...newHabitat,
                        sri_lanka_locations: e.target.value,
                      })
                    }
                    className="admin-input"
                    placeholder="e.g. Muthurajawela, Negombo Lagoon"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Cover Image URL
                  </label>
                  <input
                    type="text"
                    value={newHabitat.cover_image}
                    onChange={(e) =>
                      setNewHabitat({ ...newHabitat, cover_image: e.target.value })
                    }
                    className="admin-input"
                  />
                </div>
                <button type="submit" className="admin-btn-primary">
                  <Plus className="w-4 h-4" />
                  Add Habitat
                </button>
              </form>

              <div className="lg:col-span-7 admin-card p-6 space-y-3">
                <h2 className="font-serif text-lg font-bold text-forest-950">
                  Existing Habitats ({habitats.length})
                </h2>
                <div className="divide-y divide-gray-100">
                  {habitats.map((hab) => (
                    <div
                      key={hab.id}
                      className="py-3.5 flex items-start justify-between gap-4"
                    >
                      <div className="flex items-start gap-3">
                        <img
                          src={hab.cover_image}
                          alt={hab.name}
                          className="w-12 h-10 rounded-lg object-cover shrink-0"
                        />
                        <div>
                          <p className="font-semibold text-sm text-forest-950">
                            {hab.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {hab.sri_lanka_locations || hab.subtitle}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteHabitat(hab)}
                        className="admin-btn-danger shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PHOTO GALLERY */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddGallery}
                className="admin-card p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-serif text-lg font-bold text-forest-950">
                    Add Photograph to Gallery
                  </h2>
                  <label className="admin-btn-outline cursor-pointer text-xs">
                    <Upload className="w-3.5 h-3.5" />
                    Upload Image File
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      onChange={handleGalleryUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Photo Title *"
                    value={newGallery.title}
                    onChange={(e) =>
                      setNewGallery({ ...newGallery, title: e.target.value })
                    }
                    className="admin-input"
                  />
                  <input
                    type="text"
                    placeholder="Location (e.g. Sinharaja)"
                    value={newGallery.location}
                    onChange={(e) =>
                      setNewGallery({ ...newGallery, location: e.target.value })
                    }
                    className="admin-input"
                  />
                  <input
                    type="text"
                    placeholder="Category"
                    value={newGallery.category}
                    onChange={(e) =>
                      setNewGallery({ ...newGallery, category: e.target.value })
                    }
                    className="admin-input"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Image URL or Uploaded URI *"
                    value={newGallery.image_url}
                    onChange={(e) =>
                      setNewGallery({ ...newGallery, image_url: e.target.value })
                    }
                    className="admin-input"
                  />
                </div>
                <button type="submit" className="admin-btn-primary">
                  <Plus className="w-4 h-4" />
                  Publish to Gallery
                </button>
              </form>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {gallery.map((item) => (
                  <div key={item.id} className="admin-card overflow-hidden flex flex-col">
                    <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                      <img
                        src={item.image_url}
                        alt={item.alt_text}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-3.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-forest-950 truncate">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-gray-500 truncate">
                          {item.location}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteGallery(item)}
                        className="admin-btn-danger py-1 px-2"
                        aria-label={`Delete ${item.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: WEBSITE CONTENT CMS */}
          {activeTab === 'content' && (
            <form
              onSubmit={handleSaveContent}
              className="admin-card p-6 space-y-5 max-w-3xl"
            >
              <div>
                <h2 className="font-serif text-lg font-bold text-forest-950">
                  Manage Website Content
                </h2>
                <p className="text-xs text-gray-500">
                  Updates reflect immediately on the public Homepage, About, and Contact pages.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Homepage Hero Heading
                  </label>
                  <input
                    type="text"
                    value={siteContent.hero_title || ''}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, hero_title: e.target.value })
                    }
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Homepage Hero Subtitle
                  </label>
                  <textarea
                    rows={2}
                    value={siteContent.hero_subtitle || ''}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, hero_subtitle: e.target.value })
                    }
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Sri Lanka Section Title
                  </label>
                  <input
                    type="text"
                    value={siteContent.sri_lanka_title || ''}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, sri_lanka_title: e.target.value })
                    }
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Sri Lanka Section Subtitle
                  </label>
                  <textarea
                    rows={2}
                    value={siteContent.sri_lanka_subtitle || ''}
                    onChange={(e) =>
                      setSiteContent({
                        ...siteContent,
                        sri_lanka_subtitle: e.target.value,
                      })
                    }
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    About Us Mission Statement
                  </label>
                  <textarea
                    rows={3}
                    value={siteContent.about_mission || ''}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, about_mission: e.target.value })
                    }
                    className="admin-input"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Contact Email
                    </label>
                    <input
                      type="email"
                      value={siteContent.contact_email || ''}
                      onChange={(e) =>
                        setSiteContent({ ...siteContent, contact_email: e.target.value })
                      }
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Contact Phone
                    </label>
                    <input
                      type="text"
                      value={siteContent.contact_phone || ''}
                      onChange={(e) =>
                        setSiteContent({ ...siteContent, contact_phone: e.target.value })
                      }
                      className="admin-input"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={savingContent}
                className="admin-btn-primary"
              >
                {savingContent ? 'Saving...' : 'Save Website Content'}
              </button>
            </form>
          )}

          {/* TAB 7: CONTACT INQUIRIES */}
          {activeTab === 'messages' && (
            <div className="admin-card p-6 space-y-4">
              <h2 className="font-serif text-lg font-bold text-forest-950">
                Contact Form Submissions ({messages.length})
              </h2>
              {messages.length === 0 ? (
                <p className="text-sm text-gray-500 py-8 text-center">
                  No contact inquiries received yet. Submissions from /contact appear here.
                </p>
              ) : (
                <div className="divide-y divide-gray-100">
                  {messages.map((m) => (
                    <div key={m.id} className="py-4 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-sm text-forest-950">
                          {m.subject}
                        </p>
                        <span className="text-xs text-gray-400">
                          {new Date(m.created_at).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-xs text-forest-700 font-medium">
                        From: {m.name} ({m.email})
                      </p>
                      <p className="text-sm text-gray-700 pt-1">{m.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {birdModal.open && (
        <BirdFormModal
          initialBird={birdModal.bird}
          categories={categories}
          habitats={habitats}
          onClose={() => setBirdModal({ open: false, bird: null })}
          onSaved={handleBirdSaved}
        />
      )}
    </div>
  );
}
