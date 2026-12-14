import { acuJpy, fmtNum, type Settings } from './calc';
import { sources } from './data';

function NumField({ label, hint, value, onChange, unit, optional, step }: { label: string; hint?: string; value: number | null; onChange: (v: number | null) => void; unit: string; optional?: boolean; step?: number }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <span className="field-input">
        <input type="number" inputMode="decimal" min={0} step={step} value={value ?? ''} placeholder={optional ? 'なし' : ''}
          onChange={e => onChange(e.target.value === '' ? (optional ? null : 0) : Number(e.target.value))} />
        <em>{unit}</em>
      </span>
      {hint && <small>{hint}</small>}
    </label>
  );
}

export function SettingsPanel({ settings, onChange, onClose, onReset }: { settings: Settings; onChange: (s: Settings) => void; onClose: () => void; onReset: () => void }) {
  const set = <K extends keyof Settings>(k: K, v: Settings[K]) => onChange({ ...settings, [k]: v });
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="前提条件" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <h2>前提条件・料金</h2>
          <button className="btn ghost small" onClick={onClose}>閉じる</button>
        </div>
        <h3>Devinの料金</h3>
        <div className="fields">
          <NumField label="ACU単価" unit="USD / ACU" step={0.05} value={settings.acuPriceUsd} onChange={v => set('acuPriceUsd', v ?? 0)} hint={`= ${fmtNum(acuJpy(settings))}円 / ACU`} />
          <NumField label="為替" unit="円 / USD" value={settings.usdJpy} onChange={v => set('usdJpy', v ?? 0)} />
          <NumField label="Teamsプラン月額" unit="USD / 月・部署" value={settings.teamsMonthlyUsd} onChange={v => set('teamsMonthlyUsd', v ?? 0)} hint="クレジットとして充当。利用がこれを超えると従量" />
          <NumField label="Enterprise最低年額" unit="円 / 年" step={1000000} value={settings.enterpriseMinYearJpy} onChange={v => set('enterpriseMinYearJpy', v ?? 0)} hint="超過分は利用量に応じて加算" />
          <NumField label="Enterpriseに切り替えるSTEP" unit="STEP" step={1} value={settings.enterpriseStep} onChange={v => set('enterpriseStep', Math.min(4, Math.max(1, Math.round(v ?? 2))))} hint="1〜3（4にするとTeamsのまま）" />
        </div>
        <p className="note">
          Teamsプラン $80/月（前払いクレジットとしてチームで共有）は<a href={sources.teams.url} target="_blank" rel="noreferrer">Devin Docs</a>の公開価格です。CyberAgentグループは現在Teamsプランで利用しています。
          Enterpriseの最低年額（4,000万円弱）は提案側の想定値で、実際は契約ごとに決まります（<a href={sources.enterprise.url} target="_blank" rel="noreferrer">Devin Docs</a>）。
          利用量の換算 $2.00/ACU は旧Teamプランの公開単価（<a href={sources.pricing.url} target="_blank" rel="noreferrer">TechCrunch 2025年4月</a>）を仮置きしています。為替は2026年12月14日時点の約161円。
        </p>
        <h3>効果の換算</h3>
        <div className="fields">
          <NumField label="エンジニアの時間単価" unit="円 / 時間" value={settings.hourlyJpy} onChange={v => set('hourlyJpy', v ?? 0)} hint="人件費＋間接費の仮置き" />
          <NumField label="レビュー・運用の追加工数" unit="時間 / 部署・月" value={settings.overheadHours} onChange={v => set('overheadHours', v ?? 0)} hint="削減時間から差し引く" />
        </div>
        <h3>Skills・Memoryの蓄積効果（STEPを1つ進むごと）</h3>
        <div className="fields">
          <NumField label="1件あたりACUの削減" unit="% / STEP" value={settings.learnAcuPct} onChange={v => set('learnAcuPct', v ?? 0)} hint="たまったSkills・Memoryで試行錯誤が減る" />
          <NumField label="削減率の上乗せ" unit="pt / STEP" value={settings.learnReductionPts} onChange={v => set('learnReductionPts', v ?? 0)} hint="型が整い、任せられる範囲が広がる" />
        </div>
        <div className="modal-foot">
          <button className="btn ghost" onClick={() => { if (confirm('入力値と展開状態を初期値に戻します。よろしいですか？')) onReset(); }}>すべて初期値に戻す</button>
          <button className="btn primary" onClick={onClose}>反映して閉じる</button>
        </div>
      </div>
    </div>
  );
}
