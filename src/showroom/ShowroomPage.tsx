import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search, ArrowRight, Layers, Monitor, BarChart3,
  Factory, Car, ShoppingBag, Heart, GraduationCap, Building2,
  UtensilsCrossed, Briefcase, Plane, ChevronDown,
  Globe, Sparkles, Shield, Code2, X,
} from 'lucide-react';
import {
  DEMOS, INDUSTRY_GROUPS, STATUS_OPTIONS, DESIGN_DIRECTIONS,
  type DemoEntry, type DemoStatus,
} from './data/demoRegistry';

/* ── STB brand tokens, matched from samtechbuilds.com ── */
const STB = {
  bg: '#080b14',
  bgDeep: '#05070d',
  card: '#0a101d',
  panel: 'rgba(19,28,46,0.65)',
  border: '#253047',
  purple: '#a78bfa',
  purpleSolid: '#8b5cf6',
  teal: '#38d9c8',
  gradientText: 'linear-gradient(100deg, #a78bfa 10%, #38d9c8 90%)',
  gradientBtn: 'linear-gradient(135deg, #7c4df0, #6a3ddb)',
} as const;

const sora = { fontFamily: "'Sora', 'Inter', system-ui, sans-serif" } as const;

/* ── icon map for industry groups ── */
const GROUP_ICONS: Record<string, React.ReactNode> = {
  'Automotive & Mobility': <Car className="w-5 h-5" />,
  'Manufacturing & Trade': <Factory className="w-5 h-5" />,
  'Retail & Commerce': <ShoppingBag className="w-5 h-5" />,
  'Healthcare': <Heart className="w-5 h-5" />,
  'Education': <GraduationCap className="w-5 h-5" />,
  'Real Estate & Construction': <Building2 className="w-5 h-5" />,
  'Food & Hospitality': <UtensilsCrossed className="w-5 h-5" />,
  'Professional & Operations': <Briefcase className="w-5 h-5" />,
  'Travel': <Plane className="w-5 h-5" />,
};

/* ── large watermark icons for demo card headers ── */
const GROUP_ICONS_LARGE: Record<string, React.ReactNode> = {
  'Automotive & Mobility': <Car className="w-24 h-24" strokeWidth={1} />,
  'Manufacturing & Trade': <Factory className="w-24 h-24" strokeWidth={1} />,
  'Retail & Commerce': <ShoppingBag className="w-24 h-24" strokeWidth={1} />,
  'Healthcare': <Heart className="w-24 h-24" strokeWidth={1} />,
  'Education': <GraduationCap className="w-24 h-24" strokeWidth={1} />,
  'Real Estate & Construction': <Building2 className="w-24 h-24" strokeWidth={1} />,
  'Food & Hospitality': <UtensilsCrossed className="w-24 h-24" strokeWidth={1} />,
  'Professional & Operations': <Briefcase className="w-24 h-24" strokeWidth={1} />,
  'Travel': <Plane className="w-24 h-24" strokeWidth={1} />,
};

/* ── status badge styling, STB dot+label convention ── */
function statusStyle(s: DemoStatus) {
  switch (s) {
    case 'ready': return { text: STB.teal, bg: 'rgba(56,217,200,0.1)', border: 'rgba(56,217,200,0.3)' };
    case 'needs-redesign': return { text: '#f59e0b', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)' };
    case 'in-development': return { text: STB.purple, bg: 'rgba(167,139,250,0.1)', border: 'rgba(167,139,250,0.3)' };
    case 'planned': return { text: '#8b93a7', bg: 'rgba(139,147,167,0.08)', border: 'rgba(139,147,167,0.2)' };
  }
}

/* ── demo card ── */
function DemoCard({ demo }: { demo: DemoEntry }) {
  const hasRoute = demo.status !== 'planned';
  const st = statusStyle(demo.status);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-0.5"
      style={{ background: STB.card, border: `1px solid ${STB.border}`, borderRadius: '16px' }}
    >
      {/* visual header band */}
      <div
        className="h-32 sm:h-36 relative overflow-hidden flex items-end p-4"
        style={{ background: demo.iconBg }}
      >
        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
          backgroundSize: '16px 16px',
        }} />
        <div className="absolute -right-4 -bottom-6 text-white/10 group-hover:text-white/15 transition-colors">
          {GROUP_ICONS_LARGE[demo.group] ?? null}
        </div>
        <div className="relative z-10">
          <span className="text-xs font-medium tracking-widest uppercase text-white/60">{demo.industry}</span>
          <h3 className="text-xl font-semibold text-white mt-0.5 tracking-tight" style={sora}>{demo.name}</h3>
        </div>
      </div>

      {/* body */}
      <div className="flex-1 p-4 flex flex-col">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span
            className="text-xs font-medium px-2.5 py-1 inline-flex items-center gap-1.5"
            style={{ color: st.text, backgroundColor: st.bg, border: `1px solid ${st.border}`, borderRadius: '999px' }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: st.text }} />
            {demo.statusLabel}
          </span>
          <span
            className="text-xs font-medium px-2.5 py-1"
            style={{ color: '#c4b5fd', backgroundColor: 'rgba(167,139,250,0.06)', border: `1px solid ${STB.border}`, borderRadius: '999px' }}
          >
            {demo.direction}
          </span>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed flex-1">{demo.description}</p>

        {/* tags */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {demo.tags.slice(0, 3).map(t => (
            <span
              key={t}
              className="text-[11px] font-medium px-2 py-0.5"
              style={{ color: '#8b93a7', backgroundColor: 'rgba(255,255,255,0.03)', border: `1px solid ${STB.border}`, borderRadius: '999px' }}
            >
              {t}
            </span>
          ))}
          {demo.tags.length > 3 && (
            <span className="text-[11px] text-slate-500 pt-0.5">+{demo.tags.length - 3}</span>
          )}
        </div>

        {/* action */}
        <div className="mt-4 pt-3" style={{ borderTop: `1px solid ${STB.border}` }}>
          {hasRoute && demo.external ? (
            <a
              href={demo.route}
              className="inline-flex items-center gap-2 text-sm font-semibold transition-colors"
              style={{ color: STB.purple }}
            >
              Explore Demo <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          ) : hasRoute ? (
            <Link
              to={demo.route}
              className="inline-flex items-center gap-2 text-sm font-semibold transition-colors"
              style={{ color: STB.purple }}
            >
              Explore Demo <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ) : (
            <span className="inline-flex items-center gap-2 text-sm text-slate-500 cursor-default">
              Coming Soon
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════
   SHOWROOM PAGE
   ═══════════════════════════════════════════════════ */
export function ShowroomPage() {
  const [search, setSearch] = useState('');
  const [groupFilter, setGroupFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<DemoStatus | 'all'>('all');
  const [mobileMenu, setMobileMenu] = useState(false);

  const filtered = useMemo(() => {
    let list = [...DEMOS];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.industry.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    if (groupFilter !== 'all') list = list.filter(d => d.group === groupFilter);
    if (statusFilter !== 'all') list = list.filter(d => d.status === statusFilter);
    return list;
  }, [search, groupFilter, statusFilter]);

  const counts = {
    total: DEMOS.length,
    ready: DEMOS.filter(d => d.status === 'ready').length,
    redesign: DEMOS.filter(d => d.status === 'needs-redesign').length,
    development: DEMOS.filter(d => d.status === 'in-development').length,
    planned: DEMOS.filter(d => d.status === 'planned').length,
    industries: INDUSTRY_GROUPS.length,
  };

  const hasFilters = search.trim() || groupFilter !== 'all' || statusFilter !== 'all';

  const inputStyle = {
    backgroundColor: STB.card,
    border: `1px solid ${STB.border}`,
    color: '#f5f7ff',
  } as const;

  return (
    <div className="min-h-screen" style={{ backgroundColor: STB.bg, fontFamily: "'Inter', system-ui, sans-serif" }}>

      {/* ══════ HEADER ══════ */}
      <header className="sticky top-0 z-50 backdrop-blur-md" style={{ backgroundColor: 'rgba(8,11,20,0.85)', borderBottom: `1px solid ${STB.border}` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* brand — real STB logo mark + wordmark, matching samtechbuilds.com */}
            <div className="flex items-center gap-2.5">
              <img src="/stb-logo.png" alt="Sam Tech Builds" className="w-9 h-9 shrink-0" />
              <div className="hidden sm:block">
                <span className="text-sm text-white">
                  Sam{' '}
                  <b style={{
                    backgroundImage: STB.gradientText, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
                  }}>Tech Builds</b>
                </span>
                <span className="text-slate-600 mx-1.5">·</span>
                <span className="text-sm text-slate-500">Industry Demo Showroom</span>
              </div>
              <span className="sm:hidden text-sm text-white">
                Sam{' '}
                <b style={{
                  backgroundImage: STB.gradientText, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
                }}>Tech Builds</b>
              </span>
            </div>

            {/* desktop nav — single CTA, no duplicate Contact link (contact lives on the portfolio) */}
            <nav className="hidden md:flex items-center gap-6">
              <a href="#industries" className="text-sm text-slate-400 hover:text-white transition-colors">Industries</a>
              <a href="#solutions" className="text-sm text-slate-400 hover:text-white transition-colors">Solutions</a>
              <a href="#philosophy" className="text-sm text-slate-400 hover:text-white transition-colors">Our Approach</a>
              <a
                href="#contact"
                className="text-sm font-semibold text-white px-4 py-2 hover:opacity-90 transition-opacity"
                style={{ background: STB.gradientBtn, borderRadius: '999px' }}
              >
                Get in Touch
              </a>
            </nav>

            {/* mobile hamburger */}
            <button className="md:hidden p-2 text-slate-300" onClick={() => setMobileMenu(!mobileMenu)}>
              {mobileMenu ? <X className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>
          </div>

          {/* mobile nav */}
          {mobileMenu && (
            <div className="md:hidden py-4 flex flex-col gap-3" style={{ borderTop: `1px solid ${STB.border}` }}>
              <a href="#industries" className="text-sm text-slate-400 py-1" onClick={() => setMobileMenu(false)}>Industries</a>
              <a href="#solutions" className="text-sm text-slate-400 py-1" onClick={() => setMobileMenu(false)}>Solutions</a>
              <a href="#philosophy" className="text-sm text-slate-400 py-1" onClick={() => setMobileMenu(false)}>Our Approach</a>
              <a href="#contact" className="text-sm text-slate-400 py-1" onClick={() => setMobileMenu(false)}>Get in Touch</a>
            </div>
          )}
        </div>
      </header>

      {/* ══════ HERO ══════ */}
      <section className="relative overflow-hidden" style={{ backgroundColor: STB.bg }}>
        {/* radial purple glow, matching samtechbuilds.com hero */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 900px 500px at 75% 0%, rgba(124,77,240,0.18), transparent 60%)',
        }} />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(90deg, #fff 1px, transparent 1px), linear-gradient(180deg, #fff 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl">
            <div
              className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase px-3 py-1.5 mb-6"
              style={{ color: STB.purple, backgroundColor: 'rgba(167,139,250,0.08)', border: '1px solid rgba(167,139,250,0.25)', borderRadius: '999px' }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: STB.teal }} />
              STB Industry Demo Platform
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]" style={{ ...sora, color: '#f5f7ff' }}>
              Explore What's Possible<br />
              <span style={{
                backgroundImage: STB.gradientText,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}>
                for Your Business.
              </span>
            </h1>
            <p className="mt-6 text-lg text-slate-400 leading-relaxed max-w-xl">
              From automotive commerce to industrial operations, discover how the right digital platform can transform everyday business.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#industries"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white px-5 py-2.5 hover:opacity-90 transition-opacity"
                style={{ background: STB.gradientBtn, borderRadius: '999px' }}
              >
                Browse Demos <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#philosophy"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 px-5 py-2.5 hover:text-white transition-colors"
                style={{ border: `1px solid ${STB.border}`, borderRadius: '999px' }}
              >
                Our Approach
              </a>
            </div>
          </div>

          {/* stats strip */}
          <div className="mt-16 pt-8 grid grid-cols-2 sm:grid-cols-4 gap-8" style={{ borderTop: `1px solid ${STB.border}` }}>
            <div>
              <div className="text-3xl font-bold text-white" style={sora}>{counts.total}</div>
              <div className="text-sm text-slate-500 mt-1">Industry Demos</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white" style={sora}>{counts.industries}</div>
              <div className="text-sm text-slate-500 mt-1">Industry Sectors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white" style={sora}>{counts.redesign + counts.ready}</div>
              <div className="text-sm text-slate-500 mt-1">Available to Explore</div>
            </div>
            <div>
              <div className="text-3xl font-bold" style={{ ...sora, color: STB.teal }}>8</div>
              <div className="text-sm text-slate-500 mt-1">Design Directions</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════ INDUSTRIES DISCOVERY ══════ */}
      <section id="industries" className="py-16 sm:py-24" style={{ backgroundColor: STB.bg }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* section header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div className="max-w-xl">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ ...sora, color: '#f5f7ff' }}>
                Industry-Specific Digital Platforms
              </h2>
              <p className="mt-3 text-base text-slate-400 leading-relaxed">
                Each demo is purpose-built for its industry — with its own brand identity, user workflows, data models and interface design.
              </p>
            </div>
            <p className="font-mono text-xs tracking-wider uppercase shrink-0" style={{ color: STB.teal }}>{counts.total} demos · {counts.industries} sectors</p>
          </div>

          {/* search & filters */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search demos by name, industry or feature..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm placeholder:text-slate-500 focus:outline-none transition-colors"
                style={{ ...inputStyle, borderRadius: '10px' }}
              />
            </div>
            <select
              value={groupFilter}
              onChange={e => setGroupFilter(e.target.value)}
              className="text-sm px-3 py-2.5 focus:outline-none cursor-pointer"
              style={{ ...inputStyle, borderRadius: '10px' }}
            >
              <option value="all">All Industries</option>
              {INDUSTRY_GROUPS.map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value as DemoStatus | 'all')}
              className="text-sm px-3 py-2.5 focus:outline-none cursor-pointer"
              style={{ ...inputStyle, borderRadius: '10px' }}
            >
              {STATUS_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            {hasFilters && (
              <button
                onClick={() => { setSearch(''); setGroupFilter('all'); setStatusFilter('all'); }}
                className="text-sm hover:text-white transition-colors underline underline-offset-2"
                style={{ color: STB.purple }}
              >
                Clear filters
              </button>
            )}
          </div>

          {/* results count */}
          <div className="text-sm text-slate-500 mb-6">
            Showing {filtered.length} of {DEMOS.length} demos
            {hasFilters && ' (filtered)'}
          </div>

          {/* grouped display if no filters, flat grid if filtered */}
          {!hasFilters ? (
            <div className="space-y-16">
              {INDUSTRY_GROUPS.map(group => {
                const groupDemos = DEMOS.filter(d => d.group === group);
                return (
                  <div key={group}>
                    <div className="flex items-center gap-3 mb-6">
                      <div
                        className="w-9 h-9 flex items-center justify-center shrink-0"
                        style={{ backgroundColor: STB.card, border: `1px solid ${STB.border}`, color: STB.purple, borderRadius: '10px' }}
                      >
                        {GROUP_ICONS[group]}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight" style={{ ...sora, color: '#f5f7ff' }}>{group}</h3>
                        <p className="text-xs text-slate-500">{groupDemos.length} demo{groupDemos.length !== 1 ? 's' : ''}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {groupDemos.map(demo => <DemoCard key={demo.id} demo={demo} />)}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.length > 0 ? (
                filtered.map(demo => <DemoCard key={demo.id} demo={demo} />)
              ) : (
                <div className="col-span-full py-16 text-center">
                  <Search className="w-10 h-10 text-slate-700 mx-auto mb-4" />
                  <p className="text-slate-400">No demos match your search.</p>
                  <button
                    onClick={() => { setSearch(''); setGroupFilter('all'); setStatusFilter('all'); }}
                    className="mt-3 text-sm underline underline-offset-2"
                    style={{ color: STB.purple }}
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ══════ SOLUTIONS — ledger rows, not boxed cards, so it reads differently from the demo grid above ══════ */}
      <section id="solutions" className="py-16 sm:py-24" style={{ backgroundColor: STB.bgDeep, borderTop: `1px solid ${STB.border}`, borderBottom: `1px solid ${STB.border}` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[0.7fr_1.3fr] gap-10 lg:gap-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight" style={{ ...sora, color: '#f5f7ff' }}>
                What We Build
              </h2>
              <p className="mt-4 text-base text-slate-400 leading-relaxed max-w-sm">
                Digital platforms tailored to how businesses actually work — not generic templates adapted after the fact.
              </p>
            </div>
            <div style={{ borderTop: `1px solid ${STB.border}`, borderBottom: `1px solid ${STB.border}` }}>
              {[
                { icon: <Globe className="w-5 h-5" />, title: 'Websites & Portals', desc: 'Company websites, customer portals and industry-specific online experiences.' },
                { icon: <ShoppingBag className="w-5 h-5" />, title: 'E-commerce Platforms', desc: 'Product catalogues, ordering systems, payment workflows and fulfilment management.' },
                { icon: <Monitor className="w-5 h-5" />, title: 'Business Applications', desc: 'Internal tools, CRM, inventory management, scheduling and operational dashboards.' },
                { icon: <BarChart3 className="w-5 h-5" />, title: 'Dashboards & Analytics', desc: 'Reporting interfaces, KPI tracking, data visualisation and business intelligence.' },
              ].map((item, i) => (
                <div
                  key={item.title}
                  className="flex items-start gap-5 py-6"
                  style={i > 0 ? { borderTop: `1px solid ${STB.border}` } : undefined}
                >
                  <span className="font-mono text-xs pt-1 w-5 shrink-0" style={{ color: STB.teal }}>{String(i + 1).padStart(2, '0')}</span>
                  <div
                    className="w-10 h-10 flex items-center justify-center shrink-0"
                    style={{ backgroundColor: STB.card, border: `1px solid ${STB.border}`, color: STB.purple, borderRadius: '10px' }}
                  >
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-white">{item.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════ PHILOSOPHY — statement + horizontal fact strip, distinct from both grids above ══════ */}
      <section id="philosophy" className="py-16 sm:py-24" style={{ backgroundColor: STB.bg }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-2xl sm:text-3xl text-white font-medium leading-snug max-w-3xl" style={sora}>
            We don't apply the same template to every business. <span className="text-slate-500 font-normal" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>Our design framework selects the right visual direction based on the industry, its customers and their workflows — then builds with production-ready React and TypeScript.</span>
          </p>

          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-8 pt-10" style={{ borderTop: `1px solid ${STB.border}` }}>
            {[
              { icon: <Layers className="w-4 h-4" />, stat: 'Industry-first', label: 'Every project starts with studying the sector, not a template library' },
              { icon: <Sparkles className="w-4 h-4" />, stat: '8', label: 'Design directions, each matched to the industries they suit best' },
              { icon: <Shield className="w-4 h-4" />, stat: '8', label: 'Quality pillars spanning brand, interaction, content and accessibility' },
              { icon: <Code2 className="w-4 h-4" />, stat: '100%', label: 'Production-ready code — React, TypeScript, Tailwind CSS' },
            ].map(item => (
              <div key={item.label}>
                <div className="flex items-center gap-2 mb-3" style={{ color: STB.purple }}>{item.icon}</div>
                <p className="text-2xl font-bold text-white mb-1.5" style={sora}>{item.stat}</p>
                <p className="text-sm text-slate-400 leading-relaxed">{item.label}</p>
              </div>
            ))}
          </div>

          {/* ── the 8 directions, named and matched to industries ── */}
          <div className="mt-14 pt-10" style={{ borderTop: `1px solid ${STB.border}` }}>
            <p className="font-mono text-xs tracking-wider uppercase mb-6" style={{ color: STB.teal }}>The Eight Directions</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ backgroundColor: STB.border }}>
              {DESIGN_DIRECTIONS.map((d) => {
                const usedBy = DEMOS.filter((demo) => demo.direction === d.name).length;
                return (
                  <div key={d.name} className="p-5 hover:bg-white/[0.02] transition-colors" style={{ backgroundColor: STB.bg }}>
                    <p className="text-sm font-semibold text-white mb-1.5">{d.name}</p>
                    <p className="text-xs text-slate-500 leading-relaxed mb-3">{d.bestFor}</p>
                    <p className="font-mono text-[10px] uppercase tracking-wider" style={{ color: STB.teal }}>
                      {usedBy} demo{usedBy !== 1 ? 's' : ''}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ══════ CONTACT — a slim closing band, not a duplicate form. Contact itself lives on the
           STB portfolio once this is integrated, so this just hands off to it. ══════ */}
      <section id="contact" className="py-16 sm:py-20" style={{ backgroundColor: STB.bgDeep }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <div
                className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase px-3 py-1.5 mb-4"
                style={{ color: STB.purple, backgroundColor: 'rgba(167,139,250,0.08)', border: '1px solid rgba(167,139,250,0.25)', borderRadius: '999px' }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: STB.teal }} />
                Get Started
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ ...sora, color: '#f5f7ff' }}>
                Let's Build Something for Your Industry.
              </h2>
              <p className="mt-4 text-base text-slate-400 leading-relaxed max-w-md">
                Every demo here is a starting point. Reach out through the STB portfolio to talk through what your business actually needs.
              </p>
              <p className="mt-6 text-xs text-slate-600">
                This is a demonstration portfolio. All business names, products and data shown in individual demos are fictional.
              </p>
            </div>
            <a
              href="https://www.samtechbuilds.com/#contact"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-white px-6 py-3.5 hover:opacity-90 transition-opacity shrink-0"
              style={{ background: STB.gradientBtn, borderRadius: '999px' }}
            >
              Start Your Project <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ══════ FOOTER ══════ */}
      <footer className="py-12" style={{ backgroundColor: STB.bg, borderTop: `1px solid ${STB.border}` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/stb-logo.png" alt="Sam Tech Builds" className="w-7 h-7" />
                <span className="text-sm text-white">
                  Sam{' '}
                  <b style={{
                    backgroundImage: STB.gradientText, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
                  }}>Tech Builds</b>
                </span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                Digital experiences built around real businesses.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Platform</h4>
              <div className="space-y-2">
                <a href="#industries" className="block text-sm text-slate-500 hover:text-slate-300 transition-colors">Industry Demos</a>
                <a href="#solutions" className="block text-sm text-slate-500 hover:text-slate-300 transition-colors">Solutions</a>
                <a href="#philosophy" className="block text-sm text-slate-500 hover:text-slate-300 transition-colors">Our Approach</a>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Industries</h4>
              <div className="space-y-2">
                {INDUSTRY_GROUPS.slice(0, 5).map(g => (
                  <span key={g} className="block text-sm text-slate-500">{g}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Connect</h4>
              <div className="space-y-2">
                <span className="block text-sm text-slate-500">contact@samtechbuilds.com</span>
                <span className="block text-sm text-slate-500">www.samtechbuilds.com</span>
              </div>
            </div>
          </div>
          <div className="pt-8 flex flex-col sm:flex-row justify-between gap-4" style={{ borderTop: `1px solid ${STB.border}` }}>
            <p className="text-xs text-slate-600">
              © 2026 Sam Tech Builds. All industry demos contain fictional data for demonstration purposes only.
            </p>
            <p className="text-xs text-slate-600">
              STB Signature Experience™ — Digital Experiences Built Around Real Businesses.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
