import React, { useState } from 'react'
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom'

const DEFAULT_LANG = 'en'

const ICONS = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
  crown: <><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z"/><path d="M5 20h14"/></>,
  card: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></>,
  receipt: <><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1z"/><path d="M8 7h8M8 11h8"/></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
  search: <><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></>,
  logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></>,
  check: <path d="m20 6-11 11-5-5"/>, chevron: <path d="m9 18 6-6-6-6"/>,
  globe: <><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/></>,
  spark: <path d="m12 2 1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2z"/>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
  more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
}
function Icon({ name, size = 18, className = '' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>{ICONS[name] || ICONS.grid}</svg>
}

const C = {
  en: {
    explore: 'Explore member area', asAdmin: 'Enter as admin', signIn: 'Sign in', signOut: 'Sign out',
    tagline: 'Membership & subscriptions', hero1: 'Membership,', hero2: 'done right.',
    heroDesc: 'Plans, upgrades, billing history and role-based access — a complete membership platform, ready to explore.',
    f1: 'Flexible plans', f1d: 'Free, monthly and yearly tiers with seamless switching.',
    f2: 'Billing made simple', f2d: 'Invoices, proration and payment status in one clean place.',
    f3: 'Role-based access', f3d: 'Members manage their account. Admins see everything.',
    anyPwd: 'Any password works in this demo', oneClick: 'One-click demo', member: 'Member', admin: 'Admin',
    myAccount: 'My account', adminConsole: 'Admin console', settings: 'Settings', search: 'Search…',
    currentPlan: 'Current plan', plansBilling: 'Plans & billing', invoiceHistory: 'Invoice history',
    switchPlan: 'Switch plan', billingNote: 'Billing simulator — connect your Stripe account for live payments. Upgrades are prorated; downgrades take effect at period end.',
    invoice: 'Invoice', date: 'Date', plan: 'Plan', amount: 'Amount', status: 'Status',
    accountSettings: 'Account settings', name: 'Name', email: 'Email', role: 'Role', password: 'Password', reset: 'Reset (demo)',
    totalMembers: 'Total members', activeSubs: 'Active subscriptions', members: 'Members',
    free: 'Free', monthly: 'Monthly', yearly: 'Yearly', forever: '/forever', perMo: '/mo', perYr: '/yr',
    mostPopular: 'MOST POPULAR', paid: 'Paid', demo: 'DEMO', live: 'LIVE',
    noSignup: 'No sign-up', fullBilling: 'Full billing system', roles: 'Role-based access',
    fFree1: '3 projects', fFree2: 'Community support', fFree3: 'Basic analytics',
    fMonth1: 'Unlimited projects', fMonth2: 'Email support', fMonth3: 'Advanced analytics', fMonth4: 'Custom branding',
    fYear1: 'Everything in Monthly', fYear2: 'Priority support', fYear3: 'API access', fYear4: 'Team members (5)', fYear5: 'Save 2 months',
    b1: 'Unlimited projects', b1d: 'Create as many projects as you need.', b2: 'Priority support', b2d: 'Answers from our team within 4 hours.',
    b3: 'Advanced analytics', b3d: 'Deep insights into your usage and growth.', b4: 'Team collaboration', b4d: 'Invite up to 5 members with role-based access.',
    accountOverview: 'Manage your membership and billing', systemData: 'Platform-wide membership data',
  },
  zh: {
    explore: '体验会员中心', asAdmin: '以管理员身份进入', signIn: '登录', signOut: '退出登录',
    tagline: '会员与订阅平台', hero1: '会员系统，', hero2: '一步到位。',
    heroDesc: '套餐、升级、账单历史与角色权限——一个完整可玩的会员平台，立即探索。',
    f1: '灵活套餐', f1d: '免费、月付、年付三档，无缝切换。',
    f2: '账单清晰', f2d: '发票、按比例计费与支付状态，一处搞定。',
    f3: '角色权限', f3d: '会员管理自己的账户，管理员纵览全局。',
    anyPwd: '演示模式下任意密码均可登录', oneClick: '一键体验', member: '普通会员', admin: '管理员',
    myAccount: '我的账户', adminConsole: '管理后台', settings: '设置', search: '搜索…',
    currentPlan: '当前套餐', plansBilling: '套餐与账单', invoiceHistory: '账单历史',
    switchPlan: '切换套餐', billingNote: '账单模拟——接入 Stripe 账户即可开启真实支付。升级按天折算，降级在周期结束时生效。',
    invoice: '账单', date: '日期', plan: '套餐', amount: '金额', status: '状态',
    accountSettings: '账户设置', name: '姓名', email: '邮箱', role: '角色', password: '密码', reset: '重置（演示）',
    totalMembers: '会员总数', activeSubs: '有效订阅', members: '会员',
    free: '免费版', monthly: '月付版', yearly: '年付版', forever: '/永久', perMo: '/月', perYr: '/年',
    mostPopular: '最受欢迎', paid: '已支付', demo: '演示', live: '实时',
    noSignup: '无需注册', fullBilling: '完整计费系统', roles: '角色权限',
    fFree1: '3 个项目', fFree2: '社区支持', fFree3: '基础数据分析',
    fMonth1: '无限项目', fMonth2: '邮件支持', fMonth3: '高级数据分析', fMonth4: '自定义品牌',
    fYear1: '包含月付版全部功能', fYear2: '优先支持', fYear3: 'API 接口', fYear4: '团队成员（5 人）', fYear5: '省 2 个月费用',
    b1: '无限项目', b1d: '按需创建项目，数量不限。', b2: '优先支持', b2d: '4 小时内获得团队回复。',
    b3: '高级数据分析', b3d: '深入了解使用情况与增长趋势。', b4: '团队协作', b4d: '邀请最多 5 位成员，支持角色权限。',
    accountOverview: '管理你的会员与账单', systemData: '全平台会员数据',
  },
}

const SEED = {
  users: [
    { id: 'u1', name: 'Alex Morgan', email: 'alex@demo.com', role: 'member', plan: 'monthly' },
    { id: 'u2', name: 'Jordan Lee', email: 'jordan@demo.com', role: 'admin', plan: 'yearly' },
  ],
  plans: [
    { id: 'free', k: 'free', price: 0, period: 'forever', features: ['fFree1','fFree2','fFree3'], featured: false },
    { id: 'monthly', k: 'monthly', price: 19, period: 'perMo', features: ['fMonth1','fMonth2','fMonth3','fMonth4'], featured: false },
    { id: 'yearly', k: 'yearly', price: 190, period: 'perYr', features: ['fYear1','fYear2','fYear3','fYear4','fYear5'], featured: true },
  ],
  invoices: [
    { id: 'INV-2026-014', date: '2026-06-01', amount: 19, plan: 'monthly' },
    { id: 'INV-2026-013', date: '2026-05-01', amount: 19, plan: 'monthly' },
    { id: 'INV-2026-012', date: '2026-04-01', amount: 19, plan: 'monthly' },
  ],
  benefits: [ ['spark','b1','b1d'], ['bell','b2','b2d'], ['grid','b3','b3d'], ['users','b4','b4d'] ],
}
function loadSession() { try { return JSON.parse(localStorage.getItem('mb_session') || 'null') } catch { return null } }
function loadLang() { try { return localStorage.getItem('mb_lang') || DEFAULT_LANG } catch { return DEFAULT_LANG } }
function Avatar({ name, color = '#C9A961' }) {
  const initials = name.split(' ').map(x => x[0]).slice(0, 2).join('')
  return <span className="inline-flex items-center justify-center rounded-full font-semibold flex-none" style={{ background: color, color: '#0F172A', width: 34, height: 34, fontSize: 12 }}>{initials}</span>
}
function LangToggle({ lang, setLang }) {
  return <button onClick={() => setLang(lang === 'en' ? 'zh' : 'en')} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-amber-300 transition"><Icon name="globe" size={15}/>{lang === 'en' ? '中文' : 'EN'}</button>
}
function Sidebar({ session, t, lang, setLang, onLogout }) {
  const items = [
    { k: 'grid', label: t.myAccount, to: '/app' }, { k: 'crown', label: t.plansBilling, to: '/app' },
    { k: 'receipt', label: t.invoiceHistory, to: '/app' },
    ...(session.role === 'admin' ? [{ k: 'users', label: t.adminConsole, to: '/admin' }] : []),
    { k: 'settings', label: t.settings, to: '/app' },
  ]
  return (
    <aside className="w-60 flex-none min-h-screen flex flex-col" style={{ background: '#0B1424' }}>
      <Link to="/" className="flex items-center gap-3 px-6 py-6 border-b border-white/5">
        <span className="w-9 h-9 rounded-lg flex items-center justify-center" style={{background:'linear-gradient(135deg,#E8CE8A,#B08D3F)'}}><Icon name="crown" size={19} className="text-[#1A1206]"/></span>
        <span className="font-display text-white text-[18px] font-semibold tracking-tight">Member<span className="mb-gold">Hub</span></span>
      </Link>
      <nav className="flex-1 px-3 py-6 space-y-1">
        <div className="px-3 mb-3 text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase">Account</div>
        {items.map((it, i) => <Link key={i} to={it.to} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${i === 0 ? 'mb-nav-active' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}><Icon name={it.k} size={17}/>{it.label}</Link>)}
      </nav>
      <div className="px-5 pb-4"><div className="rounded-xl border p-3.5" style={{borderColor:'rgba(201,169,97,.25)',background:'rgba(201,169,97,.06)'}}><div className="flex items-center gap-2 text-amber-300/90 text-[11px] font-semibold tracking-wide uppercase"><Icon name="spark" size={13}/>{t.live} {t.demo}</div><p className="text-slate-400 text-[11px] leading-relaxed mt-1.5">{lang === 'zh' ? '可交互演示，试试切换套餐。' : 'Interactive demo — try switching plans.'}</p></div></div>
      <div className="px-4 py-4 border-t border-white/5 flex items-center gap-3"><Avatar name={session.name}/>
        <div className="flex-1 min-w-0"><div className="text-white text-xs font-medium truncate">{session.name}</div><div className="text-slate-500 text-[10px] truncate">{session.email}</div></div>
        <button onClick={onLogout} className="text-slate-500 hover:text-white transition"><Icon name="logout" size={17}/></button>
      </div>
    </aside>
  )
}
function Topbar({ t, lang, setLang }) {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="relative w-72"><Icon name="search" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
        <input placeholder={t.search} className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm outline-none focus:border-amber-500 focus:bg-white transition"/></div>
      <div className="flex items-center gap-2"><LangToggle lang={lang} setLang={setLang}/>
        <button className="relative p-2 rounded-lg text-slate-400 hover:bg-slate-100"><Icon name="bell" size={18}/><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-amber-500 rounded-full"/></button>
        <span className="mx-1 w-px h-6 bg-slate-200"/><Avatar name="Alex Morgan"/></div>
    </header>
  )
}
function PlanCard({ p, t, current, onChange }) {
  return (
    <div className={`relative rounded-xl border-2 p-6 flex flex-col ${p.featured ? 'mb-featured' : 'bg-white border-slate-200'}`}>
      {p.featured && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider mb-gold-bg whitespace-nowrap">{t.mostPopular}</div>}
      <div className="font-display text-lg font-semibold" style={{color:p.featured?'#fff':'#0F172A'}}>{t[p.k]}</div>
      <div className="mt-3 flex items-baseline gap-1"><span className="font-display text-4xl font-semibold" style={{color:p.featured?'#fff':'#0F172A'}}>${p.price}</span><span className="text-sm" style={{color:p.featured?'rgba(255,255,255,.6)':'#94A3B8'}}>{t[p.period]}</span></div>
      <ul className="mt-6 space-y-3 flex-1">{p.features.map(f => <li key={f} className="flex items-start gap-2.5 text-sm" style={{color:p.featured?'rgba(255,255,255,.85)':'#475569'}}><Icon name="check" size={16} className="mt-0.5 flex-none" style={{color:p.featured?'#E8CE8A':'#B08D3F'}}/>{t[f]}</li>)}</ul>
      <button onClick={() => onChange(p.id)} disabled={current} className={`mt-7 w-full py-2.5 rounded-lg text-sm font-semibold transition ${current ? 'cursor-default' : p.featured ? 'mb-gold-bg hover:opacity-90' : 'border border-slate-300 text-slate-700 hover:border-amber-500'}`} style={current ? {background:p.featured?'rgba(255,255,255,.12)':'#F1F5F9',color:p.featured?'rgba(255,255,255,.6)':'#94A3B8'} : {}}>{current ? (p.featured?'✓ ':'') + t.currentPlan : t.switchPlan}</button>
    </div>
  )
}
function Landing({ onDemo, t, lang, setLang }) {
  return (
    <div className="mb-landing min-h-screen">
      <header className="max-w-6xl mx-auto px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3"><span className="w-9 h-9 rounded-lg flex items-center justify-center" style={{background:'linear-gradient(135deg,#E8CE8A,#B08D3F)'}}><Icon name="crown" size={19} className="text-[#1A1206]"/></span><span className="font-display text-lg font-semibold text-white">Member<span className="mb-gold">Hub</span></span></div>
        <div className="flex items-center gap-3"><LangToggle lang={lang} setLang={setLang}/><Link to="/login" className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-amber-300">{t.signIn}</Link>
          <button onClick={() => onDemo('member')} className="mb-gold-bg px-5 py-2 rounded-lg text-[#1A1206] text-sm font-semibold hover:opacity-90 transition">{t.explore}</button></div>
      </header>
      <main className="max-w-6xl mx-auto px-8 pt-16 pb-24">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-amber-300/80 text-[11px] font-semibold tracking-[0.2em] uppercase"><span className="w-6 h-px mb-gold-bg"/>{t.tagline}<span className="w-6 h-px mb-gold-bg"/></div>
          <h1 className="mt-7 font-display text-[60px] leading-[1.06] font-semibold tracking-tight text-white">{t.hero1}<br/><span className="mb-serif mb-gold">{t.hero2}</span></h1>
          <p className="mt-6 text-[17px] text-slate-400 leading-relaxed max-w-2xl mx-auto">{t.heroDesc}</p>
          <div className="mt-9 flex justify-center gap-3"><button onClick={() => onDemo('member')} className="mb-gold-bg px-7 py-3.5 rounded-lg text-[#1A1206] font-semibold hover:opacity-90 transition flex items-center gap-2">{t.explore}<Icon name="chevron" size={16}/></button>
            <button onClick={() => onDemo('admin')} className="px-7 py-3.5 rounded-lg border border-white/20 text-white font-medium hover:border-amber-400/50 transition">{t.asAdmin}</button></div>
          <div className="mt-9 flex justify-center gap-6 text-xs text-slate-500"><span className="flex items-center gap-2"><Icon name="check" size={14} className="text-amber-400"/>{t.noSignup}</span><span className="flex items-center gap-2"><Icon name="check" size={14} className="text-amber-400"/>{t.fullBilling}</span><span className="flex items-center gap-2"><Icon name="check" size={14} className="text-amber-400"/>{t.roles}</span></div>
        </div>
        <div className="mt-20 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">{SEED.plans.map(p => <PlanCard key={p.id} p={p} t={t} current={false} onChange={() => onDemo('member')}/>)}</div>
        <div className="mt-20 border-t border-white/10 pt-14 grid md:grid-cols-4 gap-8">{SEED.benefits.map(([ic, tt, dd]) => <div key={tt}><span className="w-10 h-10 rounded-lg flex items-center justify-center border" style={{borderColor:'rgba(201,169,97,.3)',color:'#E8CE8A'}}><Icon name={ic} size={19}/></span><h3 className="mt-4 font-display text-base font-semibold text-white">{t[tt]}</h3><p className="mt-2 text-sm text-slate-400 leading-relaxed">{t[dd]}</p></div>)}</div>
      </main>
    </div>
  )
}
function Login({ onLogin, onDemo, t, lang, setLang }) {
  const [email, setEmail] = useState('')
  function submit(e) { e.preventDefault(); const u = SEED.users.find(x => x.email === email.toLowerCase()); if (u) onLogin(u) }
  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:flex flex-col justify-between p-12 text-white" style={{background:'#0B1424'}}>
        <Link to="/" className="flex items-center gap-3"><span className="w-9 h-9 rounded-lg flex items-center justify-center" style={{background:'linear-gradient(135deg,#E8CE8A,#B08D3F)'}}><Icon name="crown" size={19} className="text-[#1A1206]"/></span><span className="font-display text-lg font-semibold">MemberHub</span></Link>
        <div><div className="w-12 h-px mb-gold-bg mb-6"/><h2 className="font-display text-4xl leading-tight font-semibold">{t.hero1}<br/>{t.hero2}</h2><p className="mt-5 text-slate-400 leading-relaxed max-w-md">{t.heroDesc}</p></div>
        <div className="text-xs text-slate-600">© 2026 MemberHub · {t.demo}</div>
      </div>
      <div className="flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-sm"><div className="flex justify-end mb-6"><LangToggle lang={lang} setLang={setLang}/></div>
          <h1 className="font-display text-3xl font-semibold text-slate-900">{t.signIn}</h1><p className="mt-2 text-sm text-slate-500">{t.anyPwd}</p>
          <form onSubmit={submit} className="mt-8 space-y-4">
            <div><label className="text-xs font-medium text-slate-600">{t.email}</label><input value={email} onChange={e => setEmail(e.target.value)} placeholder="alex@demo.com" className="mt-1.5 w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-amber-500"/></div>
            <div><label className="text-xs font-medium text-slate-600">{t.password}</label><input type="password" placeholder="••••••••" className="mt-1.5 w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-amber-500"/></div>
            <button className="mb-gold-bg w-full py-3 rounded-lg text-[#1A1206] font-semibold hover:opacity-90 transition">{t.signIn}</button>
          </form>
          <div className="mt-8 pt-6 border-t border-slate-100 text-center"><p className="text-xs text-slate-400 mb-3">{t.oneClick}</p><div className="flex gap-3"><button onClick={() => onDemo('member')} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:border-amber-500">{t.member}</button><button onClick={() => onDemo('admin')} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:border-amber-500">{t.admin}</button></div></div>
        </div>
      </div>
    </div>
  )
}
function Dashboard({ session, t, lang }) {
  const [plan, setPlan] = useState(session.plan)
  const [tab, setTab] = useState('billing')
  const current = SEED.plans.find(p => p.id === plan) || SEED.plans[1]
  function changePlan(id) { setPlan(id); session.plan = id; localStorage.setItem('mb_session', JSON.stringify(session)) }
  return (
    <div>
      <div className="mb-7"><h1 className="font-display text-[30px] font-semibold tracking-tight text-slate-900">{t.myAccount}</h1><p className="text-sm text-slate-500 mt-1">{t.accountOverview}</p></div>
      <div className="mb-6 rounded-xl border p-5 flex items-center justify-between flex-wrap gap-4" style={{background:'linear-gradient(100deg,#0B1424,#16243C)',borderColor:'rgba(201,169,97,.25)'}}>
        <div className="flex items-center gap-4"><span className="w-12 h-12 rounded-xl flex items-center justify-center" style={{background:'rgba(201,169,97,.15)'}}><Icon name="crown" size={24} className="text-amber-300"/></span><div><div className="text-slate-400 text-xs">{t.currentPlan}</div><div className="font-display text-white text-xl font-semibold mt-0.5">{t[current.k]} <span className="text-amber-300/80 text-sm font-normal">· ${current.price}{t[current.period]}</span></div></div></div>
        <span className="flex items-center gap-1.5 text-amber-300 text-[11px] font-medium"><span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse"/>{t.live}</span>
      </div>
      <div className="flex gap-1 border-b border-slate-200 mb-6">{[['billing',t.plansBilling],['invoices',t.invoiceHistory],['settings',t.settings]].map(([k,l]) => <button key={k} onClick={() => setTab(k)} className={`px-5 py-3 text-sm font-medium -mb-px transition ${tab === k ? 'mb-tab-active' : 'text-slate-500 hover:text-slate-800'}`}>{l}</button>)}</div>
      {tab === 'billing' && (
        <div>
          <div className="grid md:grid-cols-3 gap-5">{SEED.plans.map(p => <PlanCard key={p.id} p={p} t={t} current={plan === p.id} onChange={changePlan}/>)}</div>
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-sm text-amber-900 flex items-start gap-3"><Icon name="receipt" size={18} className="flex-none mt-0.5 text-amber-600"/>{t.billingNote}</div>
        </div>
      )}
      {tab === 'invoices' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden"><table className="w-full text-sm"><thead className="bg-slate-50 text-slate-500"><tr>{[t.invoice,t.date,t.plan,t.amount,t.status].map(h => <th key={h} className="text-left font-medium px-6 py-3">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-50">{SEED.invoices.map(i => <tr key={i.id} className="hover:bg-slate-50/60"><td className="px-6 py-4 font-medium text-slate-800 font-mono text-xs">{i.id}</td><td className="px-6 py-4 text-slate-500">{i.date}</td><td className="px-6 py-4 text-slate-700">{t[SEED.plans.find(p=>p.id===i.plan)?.k || 'monthly']}</td><td className="px-6 py-4 font-display font-semibold text-slate-900">${i.amount}</td><td className="px-6 py-4"><span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700">{t.paid}</span></td></tr>)}</tbody></table></div>
      )}
      {tab === 'settings' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 max-w-lg"><h3 className="font-display text-base font-semibold text-slate-900">{t.accountSettings}</h3>
          <div className="mt-5 space-y-4 text-sm"><div className="flex justify-between py-2 border-b border-slate-100"><span className="text-slate-500">{t.name}</span><span className="font-medium text-slate-800">{session.name}</span></div>
            <div className="flex justify-between py-2 border-b border-slate-100"><span className="text-slate-500">{t.email}</span><span className="font-medium text-slate-800">{session.email}</span></div>
            <div className="flex justify-between py-2 border-b border-slate-100"><span className="text-slate-500">{t.role}</span><span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-amber-50 text-amber-700">{session.role === 'admin' ? t.admin : t.member}</span></div>
            <div className="flex justify-between py-2"><span className="text-slate-500">{t.password}</span><button className="text-amber-700 font-medium">{t.reset}</button></div></div>
        </div>
      )}
    </div>
  )
}
function Admin({ t, lang }) {
  return (
    <div>
      <div className="mb-7"><h1 className="font-display text-[30px] font-semibold tracking-tight text-slate-900">{t.adminConsole}</h1><p className="text-sm text-slate-500 mt-1">{t.systemData}</p></div>
      <div className="grid sm:grid-cols-3 gap-5">[[t.totalMembers,'1,284'], [t.activeSubs,'892'], ['MRR','$9,640']].map(([l,v]) => <div key={l} className="bg-white rounded-xl border border-slate-200 p-5"><div className="text-[13px] text-slate-500">{l}</div><div className="mt-2 font-display text-3xl font-semibold text-slate-900 tabular-nums">{v}</div></div>)}</div>
      <div className="mt-6 bg-white rounded-xl border border-slate-200 overflow-hidden"><div className="px-6 py-5 border-b border-slate-100"><h3 className="font-display text-base font-semibold">{t.members}</h3></div>
        <table className="w-full text-sm"><thead className="bg-slate-50 text-slate-500"><tr>{[t.name,t.email,t.plan,t.role].map(h => <th key={h} className="text-left font-medium px-6 py-3">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-50">{SEED.users.map(u => <tr key={u.id} className="hover:bg-slate-50/60"><td className="px-6 py-4 flex items-center gap-3"><Avatar name={u.name}/><span className="font-medium text-slate-800">{u.name}</span></td><td className="px-6 py-4 text-slate-500">{u.email}</td><td className="px-6 py-4"><span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-amber-50 text-amber-700">{t[SEED.plans.find(p=>p.id===u.plan)?.k || 'monthly']}</span></td><td className="px-6 py-4"><span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600">{u.role === 'admin' ? t.admin : t.member}</span></td></tr>)}</tbody></table></div>
    </div>
  )
}
export default function App() {
  const [session, setSession] = useState(loadSession)
  const [lang, setLangState] = useState(loadLang)
  const navigate = useNavigate()
  const t = C[lang]
  function setLang(v) { setLangState(v); try { localStorage.setItem('mb_lang', v) } catch {} }
  function login(u) { setSession(u); localStorage.setItem('mb_session', JSON.stringify(u)); navigate('/app') }
  function demo(role) { login(SEED.users.find(u => u.role === role) || SEED.users[0]) }
  function logout() { setSession(null); localStorage.removeItem('mb_session'); navigate('/') }
  const shell = (page) => <div className="flex min-h-screen bg-slate-50"><Sidebar session={session} t={t} lang={lang} setLang={setLang} onLogout={logout}/><div className="flex-1 min-w-0"><Topbar t={t} lang={lang} setLang={setLang}/><main className="p-8">{page}</main></div></div>
  return (
    <Routes>
      <Route path="/" element={<Landing onDemo={demo} t={t} lang={lang} setLang={setLang}/>} />
      <Route path="/login" element={<Login onLogin={login} onDemo={demo} t={t} lang={lang} setLang={setLang}/>} />
      <Route path="/app" element={session ? shell(<Dashboard session={session} t={t} lang={lang}/>) : <Navigate to="/login"/>} />
      <Route path="/admin" element={session?.role === 'admin' ? shell(<Admin t={t} lang={lang}/>) : <Navigate to="/login"/>} />
      <Route path="*" element={<Navigate to="/"/>} />
    </Routes>
  )
}
