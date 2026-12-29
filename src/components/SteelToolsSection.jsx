import React, { useState } from 'react';
import { Calculator, FlaskConical, ArrowRight } from 'lucide-react';

const DENSITY_OPTIONS = [
  { label: 'SS 304 / 304L / 321 (7.93 g/cm³)', value: 7.93 },
  { label: 'SS 316 / 316L / 310S (7.98 g/cm³)', value: 7.98 },
  { label: 'Duplex S32205 / S32750 (7.80 g/cm³)', value: 7.80 },
  { label: 'Carbon / Mild Steel (7.85 g/cm³)', value: 7.85 },
];

const NB_PRESETS = [
  { label: 'Custom OD', od: null },
  { label: '1/2" NB (21.3 mm)', od: 21.3 },
  { label: '1" NB (33.4 mm)', od: 33.4 },
  { label: '1.5" NB (48.3 mm)', od: 48.3 },
  { label: '2" NB (60.3 mm)', od: 60.3 },
  { label: '3" NB (88.9 mm)', od: 88.9 },
  { label: '4" NB (114.3 mm)', od: 114.3 },
  { label: '6" NB (168.3 mm)', od: 168.3 },
  { label: '8" NB (219.1 mm)', od: 219.1 },
];

const GRADE_COMPOSITION = [
  {
    grade: 'SS 304',
    c: '0.08 max',
    cr: '18.0 – 20.0',
    ni: '8.0 – 10.5',
    mo: '—',
    mn: '2.00',
    si: '0.75',
    use: 'General industrial piping, food & architectural',
  },
  {
    grade: 'SS 304L',
    c: '0.03 max',
    cr: '18.0 – 20.0',
    ni: '8.0 – 12.0',
    mo: '—',
    mn: '2.00',
    si: '0.75',
    use: 'Heavy welded structures & chemical lines',
  },
  {
    grade: 'SS 316',
    c: '0.08 max',
    cr: '16.0 – 18.0',
    ni: '10.0 – 14.0',
    mo: '2.0 – 3.0',
    mn: '2.00',
    si: '0.75',
    use: 'Coastal marine, chemical & chloride resistance',
  },
  {
    grade: 'SS 316L',
    c: '0.03 max',
    cr: '16.0 – 18.0',
    ni: '10.0 – 14.0',
    mo: '2.0 – 3.0',
    mn: '2.00',
    si: '0.75',
    use: 'Pharma, BPE sanitary, desalination & welded marine',
  },
  {
    grade: 'SS 309 / 309S',
    c: '0.08 max',
    cr: '22.0 – 24.0',
    ni: '12.0 – 15.0',
    mo: '—',
    mn: '2.00',
    si: '1.00',
    use: 'High-temperature furnace & heat-treatment parts',
  },
  {
    grade: 'SS 310 / 310S',
    c: '0.08 max',
    cr: '24.0 – 26.0',
    ni: '19.0 – 22.0',
    mo: '—',
    mn: '2.00',
    si: '1.50',
    use: 'Extreme heat resistance up to 1100°C boilers',
  },
  {
    grade: 'SS 321 / 321H',
    c: '0.08 max',
    cr: '17.0 – 19.0',
    ni: '9.0 – 12.0',
    mo: 'Ti: 5×C min',
    mn: '2.00',
    si: '0.75',
    use: 'Titanium-stabilized exhaust & refinery piping',
  },
  {
    grade: 'SS 904L',
    c: '0.02 max',
    cr: '19.0 – 23.0',
    ni: '23.0 – 28.0',
    mo: '4.0 – 5.0',
    mn: '2.00',
    si: '1.00',
    use: 'Severe sulfuric / phosphoric acid processing',
  },
  {
    grade: 'Duplex S32205',
    c: '0.03 max',
    cr: '22.0 – 23.0',
    ni: '4.5 – 6.5',
    mo: '3.0 – 3.5',
    mn: '2.00',
    si: '1.00',
    use: 'High-strength offshore & seawater heat exchangers',
  },
];

export default function SteelToolsSection({ onOpenQuote }) {
  const [density, setDensity] = useState(7.93);
  const [od, setOd] = useState(60.3);
  const [wt, setWt] = useState(3.91);
  const [lengthM, setLengthM] = useState(6);
  const [qty, setQty] = useState(10);

  const validOd = Math.max(0, Number(od) || 0);
  const validWt = Math.max(0, Number(wt) || 0);
  const validLen = Math.max(0, Number(lengthM) || 0);
  const validQty = Math.max(0, Number(qty) || 0);

  // Formula: (OD - WT) * WT * PI * density / 1000 = kg/m
  const kgPerMeter =
    validOd > validWt && validWt > 0
      ? ((validOd - validWt) * validWt * Math.PI * density) / 1000
      : 0;
  const kgPerPiece = kgPerMeter * validLen;
  const totalKg = kgPerPiece * validQty;
  const totalMt = totalKg / 1000;

  return (
    <section className="section-offwhite" aria-label="Steel engineering tools">
      <div className="container">
        <h2 className="gradient-title section-heading">
          Pipe Weight Calculator &amp; Grade Contents
        </h2>
        <p className="section-sub section-sub-dark">
          Calculate exact stainless steel pipe weights by OD, wall thickness, and length, and
          verify chemical composition across stocked ASTM grades.
        </p>

        {/* PIPE WEIGHT CALCULATOR */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 18,
            padding: '28px 26px',
            boxShadow: '0 10px 28px rgba(13,15,84,0.08)',
            border: '1px solid #e5e8f0',
            marginBottom: 40,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 18,
            }}
          >
            <div className="quote-circle" style={{ marginBottom: 0 }}>
              <Calculator size={20} />
            </div>
            <div>
              <h3 style={{ margin: 0, color: '#0d0f54', fontSize: '1.3rem' }}>
                SS Pipe Weight Calculator
              </h3>
              <div style={{ fontSize: '0.86rem', color: '#5a607a' }}>
                Formula: (OD − Wall Thickness) × Wall Thickness × π × Density ÷ 1000
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: 14,
              marginBottom: 22,
            }}
          >
            <div className="form-field">
              <label htmlFor="calc-grade">Material / Density</label>
              <select
                id="calc-grade"
                className="form-input"
                value={density}
                onChange={(e) => setDensity(Number(e.target.value))}
              >
                {DENSITY_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="calc-nb">Quick NB Size Preset</label>
              <select
                id="calc-nb"
                className="form-input"
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (val > 0) setOd(val);
                }}
                defaultValue=""
              >
                {NB_PRESETS.map((p) => (
                  <option key={p.label} value={p.od || ''}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="calc-od">Outer Diameter (mm)</label>
              <input
                id="calc-od"
                type="number"
                step="0.1"
                min="1"
                className="form-input"
                value={od}
                onChange={(e) => setOd(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="calc-wt">Wall Thickness (mm)</label>
              <input
                id="calc-wt"
                type="number"
                step="0.05"
                min="0.1"
                className="form-input"
                value={wt}
                onChange={(e) => setWt(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="calc-len">Length per Piece (m)</label>
              <input
                id="calc-len"
                type="number"
                step="0.5"
                min="0.1"
                className="form-input"
                value={lengthM}
                onChange={(e) => setLengthM(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="calc-qty">Quantity (Pieces)</label>
              <input
                id="calc-qty"
                type="number"
                min="1"
                className="form-input"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
              />
            </div>
          </div>

          <div
            style={{
              background: '#0d0f54',
              color: '#ffffff',
              borderRadius: 14,
              padding: '20px 22px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
              gap: 16,
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.72)' }}>
                Weight per Meter
              </div>
              <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#dca63c' }}>
                {kgPerMeter.toFixed(2)} kg/m
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.72)' }}>
                Weight per Piece ({validLen}m)
              </div>
              <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff' }}>
                {kgPerPiece.toFixed(2)} kg
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.72)' }}>
                Total Weight ({validQty} pcs)
              </div>
              <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#2bb5a0' }}>
                {totalKg.toFixed(2)} kg{' '}
                <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                  ({totalMt.toFixed(3)} MT)
                </span>
              </div>
            </div>
            {onOpenQuote && (
              <div style={{ textAlign: 'right' }}>
                <button
                  type="button"
                  className="btn-gold"
                  style={{ width: '100%' }}
                  onClick={() =>
                    onOpenQuote(
                      `SS Pipe (OD ${validOd}mm × WT ${validWt}mm × ${validLen}m × ${validQty} pcs ≈ ${totalKg.toFixed(
                        1
                      )} kg)`
                    )
                  }
                >
                  Quote This Size <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* GRADE CONTENTS / CHEMICAL COMPOSITION TABLE */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 18,
            padding: '28px 26px',
            boxShadow: '0 10px 28px rgba(13,15,84,0.08)',
            border: '1px solid #e5e8f0',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 18,
            }}
          >
            <div className="quote-circle" style={{ marginBottom: 0 }}>
              <FlaskConical size={20} />
            </div>
            <div>
              <h3 style={{ margin: 0, color: '#0d0f54', fontSize: '1.3rem' }}>
                Stainless Steel Grade Contents (Chemical Composition %)
              </h3>
              <div style={{ fontSize: '0.86rem', color: '#5a607a' }}>
                Standard elemental composition limits per ASTM A240 / A312 verified via 100% PMI
                testing
              </div>
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="spec-table">
              <thead>
                <tr>
                  <th style={{ width: '13%' }}>Grade</th>
                  <th style={{ width: '10%' }}>C %</th>
                  <th style={{ width: '12%' }}>Cr %</th>
                  <th style={{ width: '12%' }}>Ni %</th>
                  <th style={{ width: '11%' }}>Mo / Ti %</th>
                  <th style={{ width: '9%' }}>Mn Max</th>
                  <th style={{ width: '9%' }}>Si Max</th>
                  <th style={{ width: '24%' }}>Primary Application</th>
                </tr>
              </thead>
              <tbody>
                {GRADE_COMPOSITION.map((row) => (
                  <tr key={row.grade}>
                    <td style={{ fontWeight: 800, color: '#0d0f54' }}>{row.grade}</td>
                    <td>{row.c}</td>
                    <td>{row.cr}</td>
                    <td>{row.ni}</td>
                    <td>{row.mo}</td>
                    <td>{row.mn}</td>
                    <td>{row.si}</td>
                    <td style={{ color: '#5a607a' }}>{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
