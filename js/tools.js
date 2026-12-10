/* Công cụ học tập: Máy tính phân tử khối, phần trăm khối lượng và công thức đơn giản nhất. */
(function () {
  const ATOMIC_MASS = {
    H: 1, Li: 7, C: 12, N: 14, O: 16, F: 19,
    Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5,
    K: 39, Ca: 40, Cr: 52, Mn: 55, Fe: 56, Cu: 64, Zn: 65,
    Br: 80, Ag: 108, I: 127, Ba: 137
  };

  const SUBSCRIPT_MAP = {
    '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4',
    '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9'
  };

  function normalizeFormula(raw) {
    return String(raw ?? '')
      .trim()
      .replace(/[₀-₉]/g, ch => SUBSCRIPT_MAP[ch] || ch)
      .replace(/\s+/g, '');
  }

  function gcd(a, b) {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y > 1e-9) {
      const t = y;
      y = x % y;
      x = t;
    }
    return x;
  }

  function parseSegment(segment) {
    let i = 0;
    const n = segment.length;

    function readNumber(defaultVal = 1) {
      const start = i;
      while (i < n && /[0-9]/.test(segment[i])) i += 1;
      if (i === start) return defaultVal;
      return Number(segment.slice(start, i));
    }

    function parseGroup() {
      const counts = {};
      while (i < n) {
        const ch = segment[i];
        if (ch === ')' || ch === ']') {
          i += 1;
          return counts;
        }
        if (ch === '(' || ch === '[') {
          i += 1;
          const inner = parseGroup();
          const mult = readNumber(1);
          Object.entries(inner).forEach(([el, cnt]) => {
            counts[el] = (counts[el] || 0) + cnt * mult;
          });
          continue;
        }
        if (/[A-Z]/.test(ch)) {
          let sym = ch;
          i += 1;
          while (i < n && /[a-z]/.test(segment[i])) {
            sym += segment[i];
            i += 1;
          }
          if (!(sym in ATOMIC_MASS)) {
            throw new Error(`Không nhận ra nguyên tố ${sym}`);
          }
          const cnt = readNumber(1);
          counts[sym] = (counts[sym] || 0) + cnt;
          continue;
        }
        throw new Error(`Kí tự không hợp lệ: "${ch}"`);
      }
      return counts;
    }

    const total = parseGroup();
    if (i < n) throw new Error('Dấu ngoặc chưa khớp.');
    return total;
  }

  function splitHydrateParts(formula) {
    const parts = [];
    let current = '';
    for (let i = 0; i < formula.length; i += 1) {
      const ch = formula[i];
      const isDot = ch === '·' || ch === '*' || (ch === '.' && !(/[0-9]/.test(formula[i - 1] || '') && /[0-9]/.test(formula[i + 1] || '')));
      if (isDot) {
        parts.push(current);
        current = '';
      } else {
        current += ch;
      }
    }
    parts.push(current);
    return parts;
  }

  function parseFormula(raw) {
    const normalized = normalizeFormula(raw);
    if (!normalized) return null;

    const parts = splitHydrateParts(normalized);
    if (parts.some(p => !p)) {
      throw new Error('Công thức chưa đầy đủ quanh dấu chấm ngậm nước.');
    }

    const totals = {};
    parts.forEach(part => {
      const match = part.match(/^(\d+(?:[.,]\d+)?)(.*)$/);
      let coef = 1;
      let body = part;
      if (match && match[2]) {
        coef = Number(match[1].replace(',', '.'));
        body = match[2];
      }
      const openCount = (body.match(/[([]/g) || []).length;
      const closeCount = (body.match(/[)\]]/g) || []).length;
      if (openCount !== closeCount) throw new Error('Dấu ngoặc đóng mở chưa khớp.');
      const segCounts = parseSegment(body);
      Object.entries(segCounts).forEach(([el, cnt]) => {
        totals[el] = (totals[el] || 0) + cnt * coef;
      });
    });

    let molarMass = 0;
    let totalAtoms = 0;
    let allIntegers = true;
    const elements = Object.entries(totals).map(([symbol, count]) => {
      const roundedCount = Math.round(count * 1000) / 1000;
      if (!Number.isInteger(roundedCount)) allIntegers = false;
      const mass = roundedCount * ATOMIC_MASS[symbol];
      molarMass += mass;
      totalAtoms += roundedCount;
      return { symbol, count: roundedCount, mass };
    });

    elements.forEach(item => {
      item.percent = molarMass > 0 ? (item.mass / molarMass) * 100 : 0;
    });

    let empirical = '';
    if (allIntegers && elements.length > 0) {
      const divisor = elements.reduce((acc, item) => gcd(acc, item.count), elements[0].count);
      empirical = elements
        .map(item => {
          const n = item.count / divisor;
          return n === 1 ? item.symbol : `${item.symbol}${n}`;
        })
        .join('');
    }

    return {
      molarMass: Math.round(molarMass * 1000) / 1000,
      totalAtoms: Math.round(totalAtoms * 1000) / 1000,
      allIntegers,
      empirical,
      elements
    };
  }

  function formatNum(value, decimals = 1) {
    if (Number.isInteger(value)) return String(value);
    return Number(value).toFixed(decimals).replace('.', ',');
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  }

  function renderMolarCalculator(container) {
    if (!container) return;
    const examples = ['H₂SO₄', 'C₆H₁₂O₆', 'CuSO4·5H2O', 'Ca(OH)2', 'C₃H₉N'];
    container.innerHTML = `
      <section class="molar-calc" aria-labelledby="molar-calc-title">
        <header class="molar-calc__head">
          <div>
            <p class="eyebrow">Công cụ tính nhanh</p>
            <h2 id="molar-calc-title">Máy tính phân tử khối &amp; % khối lượng</h2>
          </div>
          <p>Nhập công thức hóa học (hỗ trợ ngoặc <code>()</code>, tinh thể ngậm nước <code>·</code> và chỉ số dưới).</p>
        </header>
        <div class="molar-calc__controls">
          <label class="molar-calc__input">
            <span>Công thức</span>
            <input type="text" id="molar-formula-input" value="C6H12O6" placeholder="Ví dụ: CuSO4·5H2O hoặc Ca(OH)2" autocomplete="off">
          </label>
          <div class="molar-calc__examples" aria-label="Ví dụ nhanh">
            ${examples.map(ex => `<button type="button" class="chip-btn" data-molar-sample="${escapeHtml(ex)}">${escapeHtml(ex)}</button>`).join('')}
          </div>
        </div>
        <div id="molar-calc-output" class="molar-calc__output" aria-live="polite"></div>
      </section>`;

    const input = container.querySelector('#molar-formula-input');
    const output = container.querySelector('#molar-calc-output');

    function update() {
      const raw = input.value;
      if (!String(raw || '').trim()) {
        output.innerHTML = '<p class="molar-calc__hint">Hãy nhập công thức để xem phân tử khối và phần trăm từng nguyên tố.</p>';
        return;
      }
      try {
        const res = parseFormula(raw);
        if (!res) return;
        const rows = res.elements.map(el => `
          <tr>
            <td><strong>${escapeHtml(el.symbol)}</strong></td>
            <td>${formatNum(el.count, 2)}</td>
            <td>${formatNum(el.mass, 2)}</td>
            <td>${el.percent.toFixed(1).replace('.', ',')}%</td>
          </tr>`).join('');
        output.innerHTML = `
          <div class="molar-summary">
            <div><span>Phân tử khối (M)</span><strong>${formatNum(res.molarMass, 2)} g/mol</strong></div>
            <div><span>Tổng số nguyên tử</span><strong>${formatNum(res.totalAtoms, 2)}</strong></div>
            <div><span>CTĐGN</span><strong>${res.empirical ? escapeHtml(res.empirical) : '—'}</strong></div>
          </div>
          <div class="molar-table-wrap">
            <table class="molar-table">
              <thead><tr><th>Nguyên tố</th><th>Số nguyên tử</th><th>Khối lượng</th><th>% khối lượng</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>`;
      } catch (error) {
        output.innerHTML = `<p class="molar-calc__error" role="alert">${escapeHtml(error.message)}</p>`;
      }
    }

    input.addEventListener('input', update);
    container.addEventListener('click', event => {
      const sampleBtn = event.target.closest('[data-molar-sample]');
      if (!sampleBtn) return;
      input.value = sampleBtn.dataset.molarSample;
      update();
    });
    update();
  }

  window.ChemTools = { renderMolarCalculator, parseFormula };
})();
