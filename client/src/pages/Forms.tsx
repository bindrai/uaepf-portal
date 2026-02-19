// Design: "Equestrian Institutional" — Playfair Display headings, DM Sans body, navy + gold
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Link } from 'wouter';
import { FORMS, FORM_CATEGORIES, FormConfig } from '@/lib/formsData';
import { CDN } from '@/lib/constants';
import { useState } from 'react';
import { Search, CreditCard, ArrowRight, UserPlus, Gavel, Heart, AlertTriangle, AlertOctagon, MessageSquareWarning, TrendingUp, Scale, BookOpen, Trophy, ShieldAlert, FileWarning, FlaskConical, ShieldCheck, Swords, FileText, MessageCircle, GraduationCap, UserCheck, Building, ArrowLeftRight, Stethoscope } from 'lucide-react';

const ICON_MAP: Record<string, any> = {
  UserPlus, Gavel, Heart, AlertTriangle, AlertOctagon, MessageSquareWarning,
  TrendingUp, Scale, BookOpen, Trophy, ShieldAlert, FileWarning, FlaskConical,
  ShieldCheck, Swords, FileText, MessageCircle, GraduationCap, UserCheck,
  Building, ArrowLeftRight, Stethoscope,
};

export default function Forms() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | 'all'>('all');

  const filtered = FORMS.filter(f => {
    const matchesSearch = !search || f.title.toLowerCase().includes(search.toLowerCase()) || f.purpose.toLowerCase().includes(search.toLowerCase());
    const matchesCat = activeCategory === 'all' || f.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  const categories = Object.entries(FORM_CATEGORIES);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FAFAF5' }}>
      <Header />

      {/* Page Header */}
      <section className="relative" style={{ minHeight: 200 }}>
        <div className="absolute inset-0">
          <img src={CDN.governanceBg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(26,43,109,0.85)' }} />
        </div>
        <div className="relative container flex flex-col justify-center" style={{ minHeight: 200, paddingTop: 40, paddingBottom: 40 }}>
          <h1 className="text-3xl mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#FAFAF5' }}>
            Governance Forms
          </h1>
          <div className="gold-rule mb-3" style={{ maxWidth: 80 }} />
          <p className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#FAFAF5AA' }}>
            All 22 HPA-compliant digital forms &middot; 13 revenue-generating &middot; 9 free submissions
          </p>
        </div>
      </section>

      <div className="container py-10">
        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#999' }} />
            <input
              type="text"
              placeholder="Search forms..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border text-sm"
              style={{ borderColor: '#D4D0C8', fontFamily: 'DM Sans, sans-serif' }}
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setActiveCategory('all')}
            className="px-3 py-1.5 text-xs border"
            style={{
              fontFamily: 'DM Sans, sans-serif',
              backgroundColor: activeCategory === 'all' ? '#1A2B6D' : 'transparent',
              color: activeCategory === 'all' ? '#FAFAF5' : '#666',
              borderColor: activeCategory === 'all' ? '#1A2B6D' : '#D4D0C8',
            }}
          >
            All ({FORMS.length})
          </button>
          {categories.map(([key, cat]) => {
            const count = FORMS.filter(f => f.category === key).length;
            return (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className="px-3 py-1.5 text-xs border"
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  backgroundColor: activeCategory === key ? '#1A2B6D' : 'transparent',
                  color: activeCategory === key ? '#FAFAF5' : '#666',
                  borderColor: activeCategory === key ? '#1A2B6D' : '#D4D0C8',
                }}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Forms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((form, idx) => (
            <FormCard key={form.id} form={form} index={idx + 1} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>No forms match your search.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

function FormCard({ form, index }: { form: FormConfig; index: number }) {
  const Icon = ICON_MAP[form.icon] || FileText;
  const cat = FORM_CATEGORIES[form.category as keyof typeof FORM_CATEGORIES];

  return (
    <Link href={`/forms/${form.id}`}>
      <div className="p-5 bg-white border transition-all hover:shadow-md h-full flex flex-col" style={{ borderColor: '#E8E4D8', cursor: 'pointer' }}>
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center" style={{ width: 36, height: 36, backgroundColor: `${cat.color}0A` }}>
              <Icon size={18} style={{ color: cat.color }} />
            </div>
            <div>
              <div className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: cat.color, fontWeight: 600 }}>
                {cat.label}
              </div>
            </div>
          </div>
          <span className="text-xs px-2 py-0.5" style={{ fontFamily: 'DM Sans, sans-serif', color: '#999', backgroundColor: '#F5F3EE' }}>
            #{index}
          </span>
        </div>

        <h3 className="text-sm font-semibold mb-2" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
          {form.title}
        </h3>
        <p className="text-xs leading-relaxed flex-1 mb-3" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
          {form.purpose}
        </p>

        <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: '#F0EDE4' }}>
          <span className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#999' }}>
            {form.hpaReference}
          </span>
          {form.fee ? (
            <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif' }}>
              <CreditCard size={12} />
              AED {form.fee.amount.toLocaleString()}
              {form.fee.conditional && ' *'}
            </span>
          ) : (
            <span className="text-xs" style={{ color: '#2D7A3A', fontFamily: 'DM Sans, sans-serif' }}>Free</span>
          )}
        </div>
      </div>
    </Link>
  );
}
