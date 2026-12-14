import type { Settings } from './calc';

function NumField({ label, hint, value, onChange, unit, optional }: { label: string; hint?: string; value: number | null; onChange: (v: number | null) => void; unit: string; optional?: boolean }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <span className="field-input">
        <input type="number" inputMode="decimal" min={0} value={value ?? ''} placeholder={optional ? '未入力' : ''}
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
        <p className="muted">ご提案で使う契約条件を入力してください。使わない項目は空欄のままで構いません。入力するまで費用とROIは「—」で表示します。</p>
        <div className="fields">
          <NumField label="従量単価" unit="円 / ACU" value={settings.acuPriceJpy} onChange={v => set('acuPriceJpy', v)} optional hint="1件あたりのACUは「投資対効果」タブで編集" />
          <NumField label="固定費（全社）" unit="円 / 月" value={settings.fixedMonthlyJpy} onChange={v => set('fixedMonthlyJpy', v)} optional hint="年間契約額などを月額で" />
          <NumField label="部署あたりの月額" unit="円 / 部署・月" value={settings.perDeptMonthlyJpy} onChange={v => set('perDeptMonthlyJpy', v)} optional hint="席・環境など展開部署数に比例する費用" />
        </div>
        <h3>効果の換算</h3>
        <div className="fields">
          <NumField label="エンジニアの時間単価" unit="円 / 時間" value={settings.hourlyJpy} onChange={v => set('hourlyJpy', v ?? 0)} hint="人件費＋間接費の仮置き" />
          <NumField label="レビュー・運用の追加工数" unit="時間 / 部署・月" value={settings.overheadHours} onChange={v => set('overheadHours', v ?? 0)} hint="Devinの成果物レビューや設定にかかる人手。削減時間から差し引く" />
        </div>
        <div className="modal-foot">
          <button className="btn ghost" onClick={() => { if (confirm('入力値と展開状態を初期値に戻します。よろしいですか？')) onReset(); }}>すべて初期値に戻す</button>
          <button className="btn primary" onClick={onClose}>反映して閉じる</button>
        </div>
      </div>
    </div>
  );
}
