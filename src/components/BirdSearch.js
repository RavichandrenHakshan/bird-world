'use client';

import { useMemo, useState } from 'react';
import { Filter, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import BirdCard from '@/components/BirdCard';
import { CONSERVATION_STATUSES } from '@/config/site';

export default function BirdSearch({
  initialBirds = [],
  categories = [],
  habitats = [],
  initialFilters = {},
}) {
  const [query, setQuery] = useState(initialFilters.q || '');
  const [category, setCategory] = useState(initialFilters.category || '');
  const [habitat, setHabitat] = useState(initialFilters.habitat || '');
  const [status, setStatus] = useState(initialFilters.status || '');
  const [family, setFamily] = useState(initialFilters.family || '');
  const [country, setCountry] = useState(initialFilters.country || '');
  const [sriLankaOnly, setSriLankaOnly] = useState(Boolean(initialFilters.sriLanka));
  const [endemicOnly, setEndemicOnly] = useState(Boolean(initialFilters.endemic));

  const families = useMemo(() => {
    const unique = Array.from(new Set(initialBirds.map((b) => b.family_name))).sort();
    return unique;
  }, [initialBirds]);

  const countries = useMemo(() => {
    const set = new Set();
    initialBirds.forEach((b) => (b.countries || []).forEach((c) => set.add(c)));
    return Array.from(set).sort();
  }, [initialBirds]);

  const filteredBirds = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return initialBirds.filter((bird) => {
      if (needle) {
        const countriesText = (bird.countries || []).join(' ').toLowerCase();
        const matches =
          bird.common_name.toLowerCase().includes(needle) ||
          bird.scientific_name.toLowerCase().includes(needle) ||
          (bird.sinhala_name || '').toLowerCase().includes(needle) ||
          (bird.tamil_name || '').toLowerCase().includes(needle) ||
          bird.family_name.toLowerCase().includes(needle) ||
          bird.habitat_summary.toLowerCase().includes(needle) ||
          bird.habitat_slug.toLowerCase().includes(needle) ||
          bird.location_summary.toLowerCase().includes(needle) ||
          countriesText.includes(needle);
        if (!matches) return false;
      }

      if (category && bird.category_slug !== category) return false;
      if (habitat && bird.habitat_slug !== habitat) return false;
      if (status && bird.conservation_status.toLowerCase() !== status.toLowerCase()) {
        return false;
      }
      if (family && bird.family_name.toLowerCase() !== family.toLowerCase()) {
        return false;
      }
      if (country) {
        const cLow = country.toLowerCase();
        const inCountries = (bird.countries || []).some(
          (c) => c.toLowerCase() === cLow
        );
        if (!inCountries && !bird.location_summary.toLowerCase().includes(cLow)) {
          return false;
        }
      }
      if (sriLankaOnly && !bird.is_sri_lanka) return false;
      if (endemicOnly && !bird.is_endemic_sri_lanka) return false;

      return true;
    });
  }, [initialBirds, query, category, habitat, status, family, country, sriLankaOnly, endemicOnly]);

  const hasActiveFilters = Boolean(
    query || category || habitat || status || family || country || sriLankaOnly || endemicOnly
  );

  function resetAll() {
    setQuery('');
    setCategory('');
    setHabitat('');
    setStatus('');
    setFamily('');
    setCountry('');
    setSriLankaOnly(false);
    setEndemicOnly(false);
  }

  return (
    <div className="space-y-8">
      {/* Search & Multi-Filter Panel */}
      <div className="bw-search-panel p-5 sm:p-6 space-y-5">
        {/* Main Search Bar */}
        <div className="relative">
          <Search className="w-5 h-5 text-forest-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by common name, scientific name, Sinhala/Tamil name, bird family, country, or habitat..."
            aria-label="Search birds"
            className="bw-search-input pl-12 pr-4 py-3.5 text-sm sm:text-base"
          />
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label htmlFor="filter-category" className="block text-[11px] font-bold uppercase tracking-wider text-forest-700 mb-1.5">
              Category
            </label>
            <select
              id="filter-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bw-filter-select"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-habitat" className="block text-[11px] font-bold uppercase tracking-wider text-forest-700 mb-1.5">
              Habitat
            </label>
            <select
              id="filter-habitat"
              value={habitat}
              onChange={(e) => setHabitat(e.target.value)}
              className="bw-filter-select"
            >
              <option value="">All Habitats</option>
              {habitats.map((h) => (
                <option key={h.slug} value={h.slug}>
                  {h.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-family" className="block text-[11px] font-bold uppercase tracking-wider text-forest-700 mb-1.5">
              Bird Family
            </label>
            <select
              id="filter-family"
              value={family}
              onChange={(e) => setFamily(e.target.value)}
              className="bw-filter-select"
            >
              <option value="">All Families</option>
              {families.map((fam) => (
                <option key={fam} value={fam}>
                  {fam}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-country" className="block text-[11px] font-bold uppercase tracking-wider text-forest-700 mb-1.5">
              Country / Region
            </label>
            <select
              id="filter-country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="bw-filter-select"
            >
              <option value="">All Countries</option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-status" className="block text-[11px] font-bold uppercase tracking-wider text-forest-700 mb-1.5">
              Conservation Status
            </label>
            <select
              id="filter-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="bw-filter-select"
            >
              <option value="">All IUCN Statuses</option>
              {CONSERVATION_STATUSES.map((s) => (
                <option key={s.code} value={s.label}>
                  {s.label} ({s.code})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Toggle Chips & Reset */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-forest-900/10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-700">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Quick Filters:
            </span>
            <button
              type="button"
              onClick={() => setSriLankaOnly((v) => !v)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                sriLankaOnly
                  ? 'bg-forest-900 text-white border-forest-900'
                  : 'bg-cream-100 text-forest-800 border-forest-900/15 hover:bg-forest-50'
              }`}
            >
              Found in Sri Lanka
            </button>
            <button
              type="button"
              onClick={() => {
                const next = !endemicOnly;
                setEndemicOnly(next);
                if (next) setSriLankaOnly(true);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                endemicOnly
                  ? 'bg-ochre-500 text-white border-ochre-500'
                  : 'bg-cream-100 text-forest-800 border-forest-900/15 hover:bg-forest-50'
              }`}
            >
              Sri Lanka Endemic Only
            </button>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold text-forest-700">
              Showing <strong className="text-forest-950">{filteredBirds.length}</strong> of{' '}
              {initialBirds.length} species
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-700 hover:text-forest-950 underline underline-offset-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filteredBirds.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredBirds.map((bird) => (
            <BirdCard key={bird.slug} bird={bird} />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-forest-900/10 rounded-3xl p-12 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-forest-50 text-forest-700 mx-auto flex items-center justify-center">
            <Filter className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-forest-950">
            No matching bird species found
          </h3>
          <p className="text-sm text-forest-700 max-w-md mx-auto">
            Try clearing one of your active filters or searching by a broader family,
            habitat, or country name.
          </p>
          <button type="button" onClick={resetAll} className="bw-btn-primary">
            <RotateCcw className="w-4 h-4" />
            Show All Species
          </button>
        </div>
      )}
    </div>
  );
}
