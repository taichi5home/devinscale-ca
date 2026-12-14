import { useEffect, useMemo, useRef, useState } from 'react';
import { allPairs, type Metrics } from './data';
import { DEFAULT_SETTINGS, fmtNum, fmtPct, fmtYen, planLabel, presetKeys, pricingReady, totals, type Overrides, type Settings } from './calc';
import { MatrixView } from './MatrixView';
import { MapView } from './MapView';
import { RoiView } from './RoiView';
import { SettingsPanel } from './SettingsPanel';
import { SourcesFooter } from './SourcesFooter';
import { useAnimated } from './useAnimated';

const STORE = 'devinscale-ca-v5';
const SESSION_URL = 'https://app.devin.ai/sessions/fa92d75a93a04be69f76a5a44ef2f575';

interface Stored { active: string[]; settings: Settings; overrides: Overrides }

function load(): Stored | null {
  try { const s = localStorage.getItem(STORE); return s ? JSON.parse(s) : null; } catch { return null; }
}
const emptyOverrides = (): Overrides => ({ adopted: {}, ref: {}, scale: {} });

const tabs = [
  { id: 'matrix', n: '01', label: 'ユースケース整理', sub: '持っている部署／展開できる部署' },
  { id: 'map', n: '02', label: '展開シミュレーション', sub: 'ボタンで展開イメージを確認' },
  { id: 'roi', n: '03', label: '投資対効果', sub: '3部署の効果と全社展開コスト' },
] as const;
type Tab = (typeof tabs)[number]['id'];

export default function App() {
  const stored = useMemo(load, []);
  const [tab, setTab] = useState<Tab>('matrix');
  const [active, setActive] = useState<Set<string>>(() => new Set(stored?.active ?? [...presetKeys(0)]));
  const [settings, setSettings] = useState<Settings>(() => ({ ...DEFAULT_SETTINGS, ...stored?.settings }));
  const [overrides, setOverrides] = useState<Overrides>(() => ({ ...emptyOverrides(), ...stored?.overrides }));
  const [showSettings, setShowSettings] = useState(false);
  const [flash, setFlash] = useState<Set<string>>(new Set());
  const [narration, setNarration] = useState<string>('');
  const flashTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    localStorage.setItem(STORE, JSON.stringify({ active: [...active], settings, overrides }));
  }, [active, settings, overrides]);

  const t = useMemo(() => totals(active, settings, overrides), [active, settings, overrides]);

  const applyActive = (next: Set<string>, message?: string) => {
    for (const p of allPairs) if (p.wave === 0) next.add(p.key);
    const added = [...next].filter(k => !active.has(k));
    if (added.length) {
      setFlash(new Set(added));
      window.clearTimeout(flashTimer.current);
      flashTimer.current = window.setTimeout(() => setFlash(new Set()), 1600);
    }
    if (message) {
      const before = totals(active, settings, overrides);
      const after = totals(next, settings, overrides);
      const dh = after.netHours - before.netHours;
      const dy = after.effectJpy - before.effectJpy;
      setNarration(`${message}（月間 ${dh >= 0 ? '+' : '−'}${fmtNum(Math.abs(dh))}時間／年間効果 ${dy >= 0 ? '+' : ''}${fmtYen(dy * 12)}）`);
    }
    setActive(next);
  };

  const togglePair = (key: string, label: string) => {
    const next = new Set(active);
    const on = !next.has(key);
    if (on) next.add(key); else next.delete(key);
    applyActive(next, `${label}を${on ? '展開' : '停止'}`);
  };

  const setAdopted = (key: string, m: Metrics) => setOverrides(o => ({ ...o, adopted: { ...o.adopted, [key]: m } }));

  const resetAll = () => {
    localStorage.removeItem(STORE);
    setActive(new Set(presetKeys(0)));
    setSettings(DEFAULT_SETTINGS);
    setOverrides(emptyOverrides());
    setNarration('');
  };

  const [resetN, setResetN] = useState(0);
  const initialKeys = presetKeys(0);
  const atInitial = active.size === initialKeys.size && [...initialKeys].every(k => active.has(k));
  const resetToInitial = () => {
    setResetN(n => n + 1);
    applyActive(new Set(initialKeys), '最初の3部署（導入済み）の状態に戻しました');
  };

  const ready = pricingReady(settings);

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark" aria-hidden>CA<i /></div>
          <div>
            <div className="eyebrow">CyberAgent Group × Devin</div>
            <h1>Devin グループ展開シミュレーター</h1>
          </div>
        </div>
        <div className="top-actions">
          <button className="btn ghost" onClick={resetToInitial} disabled={atInitial} title="展開した部署をすべて外し、導入済み3部署だけに戻します">↺ リセット</button>
          <button className="btn ghost" onClick={() => setShowSettings(true)}>前提条件・料金</button>
        </div>
      </header>

      <nav className="steps" aria-label="ステップ">
        {tabs.map(x => (
          <button key={x.id} className={`step ${tab === x.id ? 'on' : ''}`} onClick={() => setTab(x.id)} aria-current={tab === x.id}>
            <span className="step-n">{x.n}</span>
            <span className="step-txt"><b>{x.label}</b><small>{x.sub}</small></span>
          </button>
        ))}
      </nav>

      <section className="summary" aria-label="現在のシミュレーション">
        <Kpi label="展開部署" n={t.depts} f={n => fmtNum(n)} unit="部署" />
        <Kpi label="月間の削減時間" n={t.netHours} f={n => fmtNum(n)} unit="時間" />
        <Kpi label="年間効果額" n={t.effectJpy * 12} f={fmtYen} accent />
        <Kpi label={`Devin年間費用（${planLabel(t.plan)}）`} n={(t.costJpy ?? 0) * 12} f={fmtYen} cost onClick={() => setShowSettings(true)} />
        <Kpi label="ROI" n={t.roi ?? 0} f={n => (ready ? fmtPct(n) : '—')} />
      </section>

      <main className="content" key={`${tab}-${resetN}`}>
        {tab === 'matrix' && <MatrixView active={active} onToggle={togglePair} onNext={() => setTab('map')} />}
        {tab === 'map' && (
          <MapView active={active} flash={flash} narration={narration} settings={settings} overrides={overrides}
            onToggle={togglePair} onApply={applyActive} onNext={() => setTab('roi')} />
        )}
        {tab === 'roi' && (
          <RoiView active={active} settings={settings} overrides={overrides} setAdopted={setAdopted}
            setOverrides={setOverrides} openSettings={() => setShowSettings(true)} />
        )}
      </main>

      <SourcesFooter sessionUrl={SESSION_URL} />

      {showSettings && (
        <SettingsPanel settings={settings} onChange={setSettings} onClose={() => setShowSettings(false)} onReset={resetAll} />
      )}
    </div>
  );
}

function Kpi({ label, n, f, unit, accent, cost, onClick }: { label: string; n: number; f: (n: number) => string; unit?: string; accent?: boolean; cost?: boolean; onClick?: () => void }) {
  const Tag = onClick ? 'button' : 'div';
  const value = f(useAnimated(n));
  return (
    <Tag className={`kpi ${accent ? 'accent' : ''} ${cost ? 'cost' : ''}`} onClick={onClick}>
      <span className="kpi-label">{label}</span>
      <span className="kpi-value">{value}{unit && <small>{unit}</small>}</span>
    </Tag>
  );
}
