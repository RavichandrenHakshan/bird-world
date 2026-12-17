'use client';

import { useState } from 'react';
import { Loader2, Upload, X } from 'lucide-react';
import { CONSERVATION_STATUSES } from '@/config/site';

const EMPTY_BIRD = {
  common_name: '',
  scientific_name: '',
  sinhala_name: '',
  tamil_name: '',
  family_name: '',
  category_slug: 'forest-birds',
  habitat_slug: 'rainforests',
  habitat_summary: '',
  location_summary: '',
  countries: 'Sri Lanka',
  is_sri_lanka: true,
  is_endemic_sri_lanka: false,
  is_featured: false,
  conservation_status: 'Least Concern',
  summary: '',
  description: '',
  physical_characteristics: '',
  size_and_weight: '',
  diet: '',
  natural_habitat: '',
  geographic_distribution: '',
  behaviour: '',
  breeding_info: '',
  interesting_facts: '',
  image_url: '',
  image_alt: '',
  image_credit: 'Bird World Archive',
};

export default function BirdFormModal({
  initialBird = null,
  categories = [],
  habitats = [],
  onClose,
  onSaved,
}) {
  const isEditing = Boolean(initialBird?.id);
  const [form, setForm] = useState(() =>
    initialBird
      ? {
          ...EMPTY_BIRD,
          ...initialBird,
          sinhala_name: initialBird.sinhala_name || '',
          tamil_name: initialBird.tamil_name || '',
          countries: Array.isArray(initialBird.countries)
            ? initialBird.countries.join(', ')
            : initialBird.countries || '',
          interesting_facts: Array.isArray(initialBird.interesting_facts)
            ? initialBird.interesting_facts.join('\n')
            : initialBird.interesting_facts || '',
        }
      : {
          ...EMPTY_BIRD,
          category_slug: categories[0]?.slug || 'forest-birds',
          habitat_slug: habitats[0]?.slug || 'rainforests',
        }
  );
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleFileUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Upload failed.');
      } else {
        setForm((prev) => ({
          ...prev,
          image_url: data.url,
          image_alt:
            prev.image_alt ||
            `${prev.common_name || 'Bird'} wildlife photograph`,
        }));
      }
    } catch {
      setError('Image upload request failed.');
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      ...form,
      countries: form.countries
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean),
      interesting_facts: form.interesting_facts
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean),
    };

    try {
      const url = isEditing ? `/api/birds/${initialBird.id}` : '/api/birds';
      const method = isEditing ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not save bird species.');
      } else {
        onSaved(data.bird, isEditing);
      }
    } catch {
      setError('Network error while saving bird.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-forest-950">
            {isEditing ? `Edit Species: ${initialBird.common_name}` : 'Add New Bird Species'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1">
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium">
              {error}
            </div>
          )}

          {/* Core Names */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Common Name *
              </label>
              <input
                type="text"
                required
                value={form.common_name}
                onChange={(e) => setForm({ ...form, common_name: e.target.value })}
                className="admin-input"
                placeholder="e.g. Yellow-eared Bulbul"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Scientific Name *
              </label>
              <input
                type="text"
                required
                value={form.scientific_name}
                onChange={(e) => setForm({ ...form, scientific_name: e.target.value })}
                className="admin-input"
                placeholder="e.g. Pycnonotus penicillatus"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Sinhala Name (Optional)
              </label>
              <input
                type="text"
                value={form.sinhala_name}
                onChange={(e) => setForm({ ...form, sinhala_name: e.target.value })}
                className="admin-input"
                placeholder="e.g. කහ කන් කොණ්ඩයා"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Tamil Name (Optional)
              </label>
              <input
                type="text"
                value={form.tamil_name}
                onChange={(e) => setForm({ ...form, tamil_name: e.target.value })}
                className="admin-input"
                placeholder="e.g. மஞ்சள் காது சின்னான்"
              />
            </div>
          </div>

          {/* Classification */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Bird Family *
              </label>
              <input
                type="text"
                required
                value={form.family_name}
                onChange={(e) => setForm({ ...form, family_name: e.target.value })}
                className="admin-input"
                placeholder="e.g. Pycnonotidae"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Category *
              </label>
              <select
                value={form.category_slug}
                onChange={(e) => setForm({ ...form, category_slug: e.target.value })}
                className="admin-input"
              >
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Habitat *
              </label>
              <select
                value={form.habitat_slug}
                onChange={(e) => setForm({ ...form, habitat_slug: e.target.value })}
                className="admin-input"
              >
                {habitats.map((h) => (
                  <option key={h.slug} value={h.slug}>
                    {h.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Conservation Status
              </label>
              <select
                value={form.conservation_status}
                onChange={(e) => setForm({ ...form, conservation_status: e.target.value })}
                className="admin-input"
              >
                {CONSERVATION_STATUSES.map((s) => (
                  <option key={s.code} value={s.label}>
                    {s.label} ({s.code})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Photograph Upload + URL */}
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold text-gray-800">
                Bird Photograph (Upload File or Enter URL) *
              </label>
              <label className="admin-btn-outline cursor-pointer text-xs py-1.5 px-3">
                {uploading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="w-3.5 h-3.5" />
                    Upload Photo
                  </>
                )}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
              <div className="sm:col-span-2 space-y-2">
                <input
                  type="text"
                  required
                  value={form.image_url}
                  onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                  className="admin-input"
                  placeholder="/images/birds/... or https://..."
                />
                <input
                  type="text"
                  value={form.image_alt}
                  onChange={(e) => setForm({ ...form, image_alt: e.target.value })}
                  className="admin-input"
                  placeholder="Descriptive alt text for accessibility"
                />
              </div>
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-200 border border-gray-300 flex items-center justify-center text-xs text-gray-500">
                {form.image_url ? (
                  <img
                    src={form.image_url}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  'Photo Preview'
                )}
              </div>
            </div>
          </div>

          {/* Regional & Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Location Summary
              </label>
              <input
                type="text"
                value={form.location_summary}
                onChange={(e) => setForm({ ...form, location_summary: e.target.value })}
                className="admin-input"
                placeholder="e.g. Sri Lanka Central Highlands"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Habitat Summary
              </label>
              <input
                type="text"
                value={form.habitat_summary}
                onChange={(e) => setForm({ ...form, habitat_summary: e.target.value })}
                className="admin-input"
                placeholder="e.g. Cloud forests & wooded gardens"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Countries (comma separated)
              </label>
              <input
                type="text"
                value={form.countries}
                onChange={(e) => setForm({ ...form, countries: e.target.value })}
                className="admin-input"
                placeholder="Sri Lanka, India"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-1">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-800 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_sri_lanka}
                onChange={(e) => setForm({ ...form, is_sri_lanka: e.target.checked })}
                className="rounded"
              />
              Found in Sri Lanka
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-800 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_endemic_sri_lanka}
                onChange={(e) =>
                  setForm({
                    ...form,
                    is_endemic_sri_lanka: e.target.checked,
                    is_sri_lanka: e.target.checked ? true : form.is_sri_lanka,
                  })
                }
                className="rounded"
              />
              Endemic to Sri Lanka
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-800 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                className="rounded"
              />
              Featured on Homepage
            </label>
          </div>

          {/* Ornithology Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Full Description *
              </label>
              <textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="admin-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Physical Characteristics
              </label>
              <textarea
                rows={2}
                value={form.physical_characteristics}
                onChange={(e) =>
                  setForm({ ...form, physical_characteristics: e.target.value })
                }
                className="admin-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Size &amp; Weight
              </label>
              <input
                type="text"
                value={form.size_and_weight}
                onChange={(e) => setForm({ ...form, size_and_weight: e.target.value })}
                className="admin-input"
                placeholder="e.g. Length: 20 cm · Weight: 35–42 g"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Diet</label>
              <textarea
                rows={2}
                value={form.diet}
                onChange={(e) => setForm({ ...form, diet: e.target.value })}
                className="admin-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Natural Habitat
              </label>
              <textarea
                rows={2}
                value={form.natural_habitat}
                onChange={(e) => setForm({ ...form, natural_habitat: e.target.value })}
                className="admin-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Geographic Distribution
              </label>
              <textarea
                rows={2}
                value={form.geographic_distribution}
                onChange={(e) =>
                  setForm({ ...form, geographic_distribution: e.target.value })
                }
                className="admin-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Behaviour
              </label>
              <textarea
                rows={2}
                value={form.behaviour}
                onChange={(e) => setForm({ ...form, behaviour: e.target.value })}
                className="admin-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Breeding Information
              </label>
              <textarea
                rows={2}
                value={form.breeding_info}
                onChange={(e) => setForm({ ...form, breeding_info: e.target.value })}
                className="admin-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Interesting Facts (one per line)
              </label>
              <textarea
                rows={2}
                value={form.interesting_facts}
                onChange={(e) => setForm({ ...form, interesting_facts: e.target.value })}
                className="admin-input"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200 flex items-center justify-end gap-3">
            <button type="button" onClick={onClose} className="admin-btn-outline">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="admin-btn-primary">
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : isEditing ? (
                'Save Changes'
              ) : (
                'Create Species'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
