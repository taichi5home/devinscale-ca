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
          <NumField label="固定費（任意）" unit="円 / 月" value={settings.fixedMonthlyJpy} onChange={v => set('fixedMonthlyJpy', v)} optional hint="契約の最低利用額などがあれば" />
        </div>
        <p className="note">
          初期値は公開情報です：$2.00/ACU は旧Teamプランの公開単価（<a href={sources.pricing.url} target="_blank" rel="noreferrer">TechCrunch 2025年4月</a>）。
          現行のEnterpriseは契約ごとの単価で、公開されていません（<a href={sources.enterprise.url} target="_blank" rel="noreferrer">Devin Docs</a>）。為替は2026年12月14日時点の約161円。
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
