(function () {
  const { OFFER_CATEGORIES, OFFERS } = window.TITAN_OFFERS;
  const { calculateOffer, formatINR, buildShareText } = window.TitanCalculator;

  const STORAGE_KEY = 'titan_eye_offer_quotes_v1';

  const state = {
    selectedOfferId: 'hb-bogo-pal-core', // matches the user's screenshot!
    activeCategory: 'ALL',
    values: {
      p1: { frame: '', lens: '', tint: '', price: '', isPhotoFusionX: false },
      p2: { frame: '', lens: '', tint: '', price: '', isPhotoFusionX: false }
    },
    lastResult: null
  };

  // DOM References
  const offerSelect = document.getElementById('offerSelect');
  const offerSearchInput = document.getElementById('offerSearchInput');
  const offerCountBadge = document.getElementById('offerCountBadge');
  const historyCountBadge = document.getElementById('historyCountBadge');
  const offerSourceTag = document.getElementById('offerSourceTag');

  const condFirst = document.getElementById('condFirst');
  const condSecond = document.getElementById('condSecond');
  const condApplicable = document.getElementById('condApplicable');
  const condBenefit = document.getElementById('condBenefit');
  const condRemarks = document.getElementById('condRemarks');

  const productsGrid = document.getElementById('productsGrid');
  const product2Box = document.getElementById('product2Box');
  const p1Title = document.getElementById('p1Title');
  const p2Title = document.getElementById('p2Title');
  const p1Fields = document.getElementById('p1Fields');
  const p2Fields = document.getElementById('p2Fields');
  const offerRuleHint = document.getElementById('offerRuleHint');

  const swapBtn = document.getElementById('swapBtn');
  const resetBtn = document.getElementById('resetBtn');

  const calcStatusChip = document.getElementById('calcStatusChip');
  const finalPayableValue = document.getElementById('finalPayableValue');
  const totalMrpDisplay = document.getElementById('totalMrpDisplay');
  const savingsPill = document.getElementById('savingsPill');
  const miniCards = document.getElementById('miniCards');
  const p2MiniCard = document.getElementById('p2MiniCard');
  const p1NetVal = document.getElementById('p1NetVal');
  const p1SubVal = document.getElementById('p1SubVal');
  const p2NetVal = document.getElementById('p2NetVal');
  const p2SubVal = document.getElementById('p2SubVal');
  const breakdownBody = document.getElementById('breakdownBody');
  const footMrp = document.getElementById('footMrp');
  const footDisc = document.getElementById('footDisc');
  const footNet = document.getElementById('footNet');
  const notesBox = document.getElementById('notesBox');
  const notesList = document.getElementById('notesList');
  const customerRefInput = document.getElementById('customerRefInput');

  const saveQuoteBtn = document.getElementById('saveQuoteBtn');
  const copyBtn = document.getElementById('copyBtn');
  const whatsappBtn = document.getElementById('whatsappBtn');
  const printBtn = document.getElementById('printBtn');

  const masterSearchInput = document.getElementById('masterSearchInput');
  const categoryChips = document.getElementById('categoryChips');
  const masterTableBody = document.getElementById('masterTableBody');

  const historyList = document.getElementById('historyList');
  const clearHistoryBtn = document.getElementById('clearHistoryBtn');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  function getSelectedOffer() {
    return OFFERS.find((o) => o.id === state.selectedOfferId) || OFFERS[0];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ==================== TABS ====================
  function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `tab-${tabName}`);
    });
  }

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // ==================== OFFER DROPDOWN ====================
  function populateOfferSelect(filterText = '') {
    const q = filterText.trim().toLowerCase();
    const filtered = q
      ? OFFERS.filter((o) =>
          [o.name, o.category, o.firstProductRule, o.secondProductRule, o.applicableOn, o.benefit]
            .join(' ')
            .toLowerCase()
            .includes(q)
        )
      : OFFERS;

    offerSelect.innerHTML = '';

    if (filtered.length === 0) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = 'No matching offers found';
      offerSelect.appendChild(opt);
      return;
    }

    OFFER_CATEGORIES.forEach((cat) => {
      const items = filtered.filter((o) => o.category === cat);
      if (items.length === 0) return;
      const group = document.createElement('optgroup');
      group.label = cat;
      items.forEach((o) => {
        const opt = document.createElement('option');
        opt.value = o.id;
        opt.textContent = o.name;
        if (o.id === state.selectedOfferId) opt.selected = true;
        group.appendChild(opt);
      });
      offerSelect.appendChild(group);
    });

    if (!filtered.some((o) => o.id === state.selectedOfferId)) {
      state.selectedOfferId = filtered[0].id;
      offerSelect.value = state.selectedOfferId;
      renderOfferDetailsAndInputs();
      recalculate();
    }
  }

  // ==================== DYNAMIC INPUT FIELDS ====================
  function makeRupeeField(side, fieldName, label, placeholder, hintText) {
    const id = `${side}_${fieldName}`;
    const value = state.values[side][fieldName];
    const hint = hintText ? `<span class="hint-pill">${escapeHtml(hintText)}</span>` : '';
    return `
      <div class="field">
        <label for="${id}">${escapeHtml(label)}${hint}</label>
        <div class="rupee-input">
          <span>₹</span>
          <input
            id="${id}"
            type="number"
            inputmode="decimal"
            min="0"
            step="any"
            placeholder="${placeholder}"
            value="${escapeHtml(value)}"
            data-side="${side}"
            data-field="${fieldName}"
          />
        </div>
      </div>
    `;
  }

  function makeCheckboxField(side, label) {
    const id = `${side}_pfx`;
    const checked = state.values[side].isPhotoFusionX ? 'checked' : '';
    return `
      <label class="checkbox-row" for="${id}">
        <input type="checkbox" id="${id}" data-side="${side}" data-field="isPhotoFusionX" ${checked} />
        <span>${escapeHtml(label)}</span>
      </label>
    `;
  }

  function buildProductFieldsHtml(side, offer) {
    const rule = offer.rule;
    const mode = side === 'p1' ? rule.p1Mode : rule.p2Mode;
    const parts = [];

    if (mode === 'spectacle') {
      if (rule.showFrameInput !== false) {
        parts.push(
          makeRupeeField(
            side,
            'frame',
            `Frame Value`,
            '0',
            rule.frameDiscountPct === 0 ? 'No discount' : ''
          )
        );
      }
      parts.push(makeRupeeField(side, 'lens', 'Lens Value', '0', ''));
      if (rule.showTint) {
        parts.push(makeRupeeField(side, 'tint', 'Tint Charge (Optional)', '0', 'No discount'));
      }
      if (rule.showPhotoFusionX) {
        parts.push(makeCheckboxField(side, 'PhotofusionX / Photochromatic Lens'));
      }
    } else {
      const label = side === 'p1' ? rule.p1PriceLabel || 'Product Value' : rule.p2PriceLabel || 'Product Value';
      parts.push(makeRupeeField(side, 'price', label, '0', ''));
    }

    return parts.join('');
  }

  function bindInputListeners(container) {
    container.querySelectorAll('input').forEach((input) => {
      const eventName = input.type === 'checkbox' ? 'change' : 'input';
      input.addEventListener(eventName, () => {
        const { side, field } = input.dataset;
        if (input.type === 'checkbox') {
          state.values[side][field] = input.checked;
        } else {
          state.values[side][field] = input.value;
        }
        recalculate();
      });
    });
  }

  function renderOfferDetailsAndInputs() {
    const offer = getSelectedOffer();
    const rule = offer.rule;

    offerSourceTag.textContent = offer.source || 'Offer Master';
    condFirst.textContent = offer.firstProductRule;
    condSecond.textContent = offer.secondProductRule;
    condApplicable.textContent = offer.applicableOn;
    condBenefit.textContent = offer.benefit;
    condRemarks.textContent = offer.remarks || '—';

    const hasBoth = rule.type === 'spectacle_pair' || rule.type === 'two_products_total_pct';

    p1Title.textContent = rule.p1Label || '1st Product';
    p1Fields.innerHTML = buildProductFieldsHtml('p1', offer);
    bindInputListeners(p1Fields);

    if (hasBoth) {
      product2Box.hidden = false;
      productsGrid.classList.remove('single-mode');
      p2MiniCard.hidden = false;
      miniCards.classList.remove('single-mini');
      swapBtn.hidden = false;

      p2Title.textContent = rule.p2Label || '2nd Product';
      p2Fields.innerHTML = buildProductFieldsHtml('p2', offer);
      bindInputListeners(p2Fields);
    } else {
      product2Box.hidden = true;
      productsGrid.classList.add('single-mode');
      p2MiniCard.hidden = true;
      miniCards.classList.add('single-mini');
      swapBtn.hidden = true;
      p2Fields.innerHTML = '';
    }

    if (rule.photoFusionXNote) {
      offerRuleHint.textContent = `Rule tip: ${rule.photoFusionXNote}`;
      offerRuleHint.hidden = false;
    } else if (rule.type === 'spectacle_pair' && rule.showFrameInput === false) {
      offerRuleHint.textContent = 'Rule tip: Customer frames are excluded — enter lens values for both pairs.';
      offerRuleHint.hidden = false;
    } else if (rule.type === 'two_products_total_pct') {
      offerRuleHint.textContent = `Rule tip: Total eligible value of Product 1 is compared against Product 2; ${rule.productDiscountPct}% OFF applies on the lower/equal value product.`;
      offerRuleHint.hidden = false;
    } else {
      offerRuleHint.hidden = true;
    }
  }

  // ==================== CALCULATION & RENDER ====================
  function badgeClass(line) {
    if (line.discountPct >= 100) return 'free';
    if (line.discountPct > 0) return 'pct';
    return 'none';
  }

  function recalculate() {
    const offer = getSelectedOffer();
    const res = calculateOffer(offer, state.values);
    state.lastResult = res;

    finalPayableValue.textContent = formatINR(res.finalPayable);
    totalMrpDisplay.textContent = `MRP ${formatINR(res.totalMRP)}`;
    savingsPill.textContent = `You Save ${formatINR(res.totalDiscount)} (${res.effectiveDiscountPct}%)`;

    if (res.isComplete) {
      calcStatusChip.textContent = 'Offer Calculated';
      calcStatusChip.classList.add('ready');
    } else if (res.totalMRP > 0) {
      calcStatusChip.textContent = 'Add 2nd product';
      calcStatusChip.classList.remove('ready');
    } else {
      calcStatusChip.textContent = 'Enter values';
      calcStatusChip.classList.remove('ready');
    }

    p1NetVal.textContent = formatINR(res.p1Net);
    p1SubVal.textContent = `MRP ${formatINR(res.p1Gross)} • Disc ${formatINR(res.p1Discount)}`;
    p2NetVal.textContent = formatINR(res.p2Net);
    p2SubVal.textContent = `MRP ${formatINR(res.p2Gross)} • Disc ${formatINR(res.p2Discount)}`;

    breakdownBody.innerHTML = res.lines
      .map(
        (line) => `
        <tr>
          <td>
            <span class="item-cell-name">${escapeHtml(line.item)}</span>
            ${line.mrp > 0 ? `<span class="disc-badge ${badgeClass(line)}">${escapeHtml(line.tag)}</span>` : ''}
          </td>
          <td class="num">${formatINR(line.mrp)}</td>
          <td class="num ${line.discount > 0 ? 'disc-cell' : ''}">${line.discount > 0 ? '-' + formatINR(line.discount) : '₹0'}</td>
          <td class="num"><strong>${formatINR(line.net)}</strong></td>
        </tr>
      `
      )
      .join('');

    footMrp.textContent = formatINR(res.totalMRP);
    footDisc.textContent = res.totalDiscount > 0 ? `-${formatINR(res.totalDiscount)}` : '₹0';
    footNet.textContent = formatINR(res.finalPayable);

    if (res.notes.length > 0 && res.totalMRP > 0) {
      notesList.innerHTML = res.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join('');
      notesBox.hidden = false;
    } else {
      notesBox.hidden = true;
    }
  }

  // ==================== MASTER TABLE ====================
  function renderCategoryChips() {
    const cats = ['ALL', ...OFFER_CATEGORIES];
    categoryChips.innerHTML = cats
      .map(
        (cat) => `
        <button type="button" class="filter-chip ${state.activeCategory === cat ? 'active' : ''}" data-cat="${escapeHtml(cat)}">
          ${cat === 'ALL' ? `All (${OFFERS.length})` : escapeHtml(cat)}
        </button>
      `
      )
      .join('');

    categoryChips.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.activeCategory = chip.dataset.cat;
        renderCategoryChips();
        renderMasterTable();
      });
    });
  }

  function renderMasterTable() {
    const q = masterSearchInput.value.trim().toLowerCase();
    const rows = OFFERS.filter((o) => {
      const catOk = state.activeCategory === 'ALL' || o.category === state.activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return [o.name, o.category, o.firstProductRule, o.secondProductRule, o.applicableOn, o.benefit]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    if (rows.length === 0) {
      masterTableBody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#64748b;padding:28px;">No offers match your filter.</td></tr>`;
      return;
    }

    masterTableBody.innerHTML = rows
      .map(
        (o) => `
        <tr data-offer-id="${escapeHtml(o.id)}">
          <td><strong>${escapeHtml(o.name)}</strong></td>
          <td><span class="cat-pill">${escapeHtml(o.category)}</span></td>
          <td>${escapeHtml(o.firstProductRule)}</td>
          <td>${escapeHtml(o.secondProductRule)}</td>
          <td style="white-space:pre-line;">${escapeHtml(o.benefit)}</td>
          <td><button type="button" class="use-offer-btn" data-offer-id="${escapeHtml(o.id)}">Calculate</button></td>
        </tr>
      `
      )
      .join('');

    masterTableBody.querySelectorAll('tr[data-offer-id]').forEach((row) => {
      row.addEventListener('click', () => {
        selectOfferById(row.dataset.offerId);
        switchTab('calculator');
      });
    });
  }

  function selectOfferById(id) {
    state.selectedOfferId = id;
    offerSearchInput.value = '';
    populateOfferSelect('');
    offerSelect.value = id;
    renderOfferDetailsAndInputs();
    recalculate();
  }

  // ==================== HISTORY / SAVED QUOTES ====================
  function loadQuotes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveQuotes(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore storage quota errors
    }
    historyCountBadge.textContent = list.length;
  }

  function renderHistory() {
    const quotes = loadQuotes();
    historyCountBadge.textContent = quotes.length;

    if (quotes.length === 0) {
      historyList.innerHTML = `<div class="history-empty">No saved quotes yet. Calculate an offer and click <strong>Save Quote</strong> to keep it here for quick reference.</div>`;
      return;
    }

    historyList.innerHTML = quotes
      .map(
        (q) => `
        <div class="history-item">
          <div class="history-meta">
            <span class="history-offer">${escapeHtml(q.offerName)}${q.customerRef ? ` — ${escapeHtml(q.customerRef)}` : ''}</span>
            <span class="history-sub">${escapeHtml(q.savedAt)} &bull; MRP ${formatINR(q.totalMRP)}</span>
          </div>
          <div class="history-amounts">
            <div class="history-final">${formatINR(q.finalPayable)}</div>
            <div class="history-save">Saved ${formatINR(q.totalDiscount)} (${q.effectiveDiscountPct}%)</div>
          </div>
          <div class="history-actions">
            <button type="button" class="btn-ghost-sm" data-load-id="${escapeHtml(q.id)}">Open</button>
            <button type="button" class="btn-ghost-sm danger-text" data-del-id="${escapeHtml(q.id)}">Delete</button>
          </div>
        </div>
      `
      )
      .join('');

    historyList.querySelectorAll('[data-load-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = loadQuotes().find((item) => item.id === btn.dataset.loadId);
        if (!q) return;
        state.values = JSON.parse(JSON.stringify(q.values));
        customerRefInput.value = q.customerRef || '';
        selectOfferById(q.offerId);
        switchTab('calculator');
        showToast('Quote loaded into calculator.');
      });
    });

    historyList.querySelectorAll('[data-del-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = loadQuotes().filter((item) => item.id !== btn.dataset.delId);
        saveQuotes(next);
        renderHistory();
      });
    });
  }

  // ==================== EVENTS ====================
  offerSearchInput.addEventListener('input', () => {
    populateOfferSelect(offerSearchInput.value);
  });

  offerSelect.addEventListener('change', () => {
    if (!offerSelect.value) return;
    state.selectedOfferId = offerSelect.value;
    renderOfferDetailsAndInputs();
    recalculate();
  });

  swapBtn.addEventListener('click', () => {
    const temp = state.values.p1;
    state.values.p1 = state.values.p2;
    state.values.p2 = temp;
    renderOfferDetailsAndInputs();
    recalculate();
    showToast('Swapped Product 1 and Product 2 values.');
  });

  resetBtn.addEventListener('click', () => {
    state.values = {
      p1: { frame: '', lens: '', tint: '', price: '', isPhotoFusionX: false },
      p2: { frame: '', lens: '', tint: '', price: '', isPhotoFusionX: false }
    };
    customerRefInput.value = '';
    renderOfferDetailsAndInputs();
    recalculate();
    showToast('Values cleared.');
  });

  saveQuoteBtn.addEventListener('click', () => {
    const offer = getSelectedOffer();
    const res = state.lastResult;
    if (!res || res.totalMRP <= 0) {
      showToast('Enter product values before saving.');
      return;
    }
    const quotes = loadQuotes();
    const now = new Date();
    quotes.unshift({
      id: String(Date.now()),
      offerId: offer.id,
      offerName: offer.name,
      customerRef: customerRefInput.value.trim(),
      savedAt: now.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      totalMRP: res.totalMRP,
      totalDiscount: res.totalDiscount,
      finalPayable: res.finalPayable,
      effectiveDiscountPct: res.effectiveDiscountPct,
      values: JSON.parse(JSON.stringify(state.values))
    });
    saveQuotes(quotes.slice(0, 50));
    renderHistory();
    showToast('Quote saved to Saved Quotes!');
  });

  function getFormattedShareText() {
    const offer = getSelectedOffer();
    const res = state.lastResult;
    let text = buildShareText(offer, res);
    const ref = customerRefInput.value.trim();
    if (ref) {
      text = `Customer / Ref: ${ref}\n` + text;
    }
    return text;
  }

  copyBtn.addEventListener('click', async () => {
    const res = state.lastResult;
    if (!res || res.totalMRP <= 0) {
      showToast('Enter product values first.');
      return;
    }
    const text = getFormattedShareText();
    try {
      await navigator.clipboard.writeText(text);
      showToast('Estimate summary copied to clipboard!');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast('Estimate summary copied!');
    }
  });

  whatsappBtn.addEventListener('click', () => {
    const res = state.lastResult;
    if (!res || res.totalMRP <= 0) {
      showToast('Enter product values first.');
      return;
    }
    const text = getFormattedShareText();
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  printBtn.addEventListener('click', () => {
    window.print();
  });

  masterSearchInput.addEventListener('input', renderMasterTable);

  clearHistoryBtn.addEventListener('click', () => {
    saveQuotes([]);
    renderHistory();
    showToast('All saved quotes cleared.');
  });

  // ==================== INIT ====================
  offerCountBadge.textContent = OFFERS.length;
  populateOfferSelect('');
  renderOfferDetailsAndInputs();
  recalculate();
  renderCategoryChips();
  renderMasterTable();
  renderHistory();
})();
