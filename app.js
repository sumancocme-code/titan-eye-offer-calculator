(function () {
  const { OFFER_CATEGORIES, OFFERS } = window.TITAN_OFFERS;
  const { calculateOffer, formatINR, buildShareText } = window.TitanCalculator;

  const STORAGE_KEY = 'titan_eye_offer_quotes_v1';

  const QUICK_PICKS = [
    { id: 'hb-bogo-pal-core', label: 'PAL Core Buy 2' },
    { id: 'hb-bogo-sv', label: 'BOGO SV' },
    { id: 'hb-pal-core-sv', label: 'PAL Core + SV' },
    { id: 'hb-pal-premium-single', label: 'PAL Prem Single' },
    { id: 'ib-buy-2-complete', label: 'IB Buy 2' },
    { id: 'hb-spec-hb-sg', label: 'HB Spec + SG' },
    { id: 'bg-buy-2', label: 'B&G Buy 2' },
    { id: 'cl-offer', label: 'CL Offer' }
  ];

  const state = {
    activeTab: 'calculator',
    selectedOfferId: 'hb-bogo-pal-core',
    activeCategory: 'ALL',
    isSampleData: false,
    values: createEmptyValues(),
    lastResult: null
  };

  function createEmptyValues() {
    return {
      p1: { name: '', frame: '', lens: '', tint: '', price: '', isPhotoFusionX: false },
      p2: { name: '', frame: '', lens: '', tint: '', price: '', isPhotoFusionX: false },
      extra: { label: '', type: 'flat', value: '' }
    };
  }

  // DOM References
  const quickPills = document.getElementById('quickPills');
  const offerSelect = document.getElementById('offerSelect');
  const offerSearchInput = document.getElementById('offerSearchInput');
  const offerMatchCount = document.getElementById('offerMatchCount');
  const offerCountBadge = document.getElementById('offerCountBadge');
  const historyCountBadge = document.getElementById('historyCountBadge');
  const offerSourceTag = document.getElementById('offerSourceTag');

  const benefitPreview = document.getElementById('benefitPreview');
  const conditionsDetails = document.getElementById('conditionsDetails');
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

  const extraDiscDetails = document.getElementById('extraDiscDetails');
  const extraActivePill = document.getElementById('extraActivePill');
  const extraLabelInput = document.getElementById('extraLabelInput');
  const extraTypeSelect = document.getElementById('extraTypeSelect');
  const extraValueInput = document.getElementById('extraValueInput');
  const extraValueLabel = document.getElementById('extraValueLabel');

  const sampleBtn = document.getElementById('sampleBtn');
  const swapBtn = document.getElementById('swapBtn');
  const resetBtn = document.getElementById('resetBtn');

  const summarySection = document.getElementById('summarySection');
  const printMetaBanner = document.getElementById('printMetaBanner');
  const calcStatusChip = document.getElementById('calcStatusChip');
  const finalPayableValue = document.getElementById('finalPayableValue');
  const totalMrpDisplay = document.getElementById('totalMrpDisplay');
  const savingsPill = document.getElementById('savingsPill');
  const savingsBarSaved = document.getElementById('savingsBarSaved');
  const barPaidLabel = document.getElementById('barPaidLabel');
  const barSaveLabel = document.getElementById('barSaveLabel');

  const miniCards = document.getElementById('miniCards');
  const p2MiniCard = document.getElementById('p2MiniCard');
  const p1NetVal = document.getElementById('p1NetVal');
  const p1SubVal = document.getElementById('p1SubVal');
  const p2NetVal = document.getElementById('p2NetVal');
  const p2SubVal = document.getElementById('p2SubVal');
  const breakdownBody = document.getElementById('breakdownBody');
  const extraDiscountRow = document.getElementById('extraDiscountRow');
  const extraRowLabel = document.getElementById('extraRowLabel');
  const extraRowAmt = document.getElementById('extraRowAmt');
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

  const mobileStickyBar = document.getElementById('mobileStickyBar');
  const mobilePayableVal = document.getElementById('mobilePayableVal');
  const mobileSaveVal = document.getElementById('mobileSaveVal');
  const mobileWaBtn = document.getElementById('mobileWaBtn');
  const mobileJumpBtn = document.getElementById('mobileJumpBtn');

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
  function updateMobileBarVisibility() {
    mobileStickyBar.classList.toggle('visible', state.activeTab === 'calculator');
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `tab-${tabName}`);
    });
    updateMobileBarVisibility();
  }

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // ==================== QUICK PICKS ====================
  function renderQuickPills() {
    quickPills.innerHTML = QUICK_PICKS.map(
      (q) => `
      <button type="button" class="quick-pill ${state.selectedOfferId === q.id ? 'active' : ''}" data-quick-id="${escapeHtml(q.id)}">
        ${escapeHtml(q.label)}
      </button>
    `
    ).join('');

    quickPills.querySelectorAll('.quick-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectOfferById(btn.dataset.quickId);
      });
    });
  }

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

    offerMatchCount.textContent =
      filtered.length === OFFERS.length
        ? `${OFFERS.length} offers`
        : `${filtered.length} of ${OFFERS.length} matches`;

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
      renderQuickPills();
      renderOfferDetailsAndInputs();
      recalculate();
    }
  }

  // ==================== DYNAMIC INPUT FIELDS ====================
  function makeTextField(side, fieldName, label, placeholder) {
    const id = `${side}_${fieldName}`;
    const value = state.values[side][fieldName] || '';
    return `
      <div class="field">
        <label for="${id}">${escapeHtml(label)}<span class="hint-pill">Optional</span></label>
        <input
          id="${id}"
          class="text-mini-input"
          type="text"
          placeholder="${escapeHtml(placeholder)}"
          value="${escapeHtml(value)}"
          data-side="${side}"
          data-field="${fieldName}"
        />
      </div>
    `;
  }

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
            enterkeyhint="next"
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
      parts.push(
        makeTextField(
          side,
          'name',
          'Frame / Model Note',
          side === 'p1' ? 'e.g. Titan Titanium' : 'e.g. Fastrack'
        )
      );
      if (rule.showFrameInput !== false) {
        parts.push(
          `<div class="field-pair-row">` +
            makeRupeeField(
              side,
              'frame',
              'Frame Value',
              '0',
              rule.frameDiscountPct === 0 ? 'No disc' : ''
            ) +
            makeRupeeField(side, 'lens', 'Lens Value', '0', '') +
            `</div>`
        );
      } else {
        parts.push(makeRupeeField(side, 'lens', 'Lens Value', '0', ''));
      }
      if (rule.showTint) {
        parts.push(makeRupeeField(side, 'tint', 'Tint Charge (Optional)', '0', 'No discount'));
      }
      if (rule.showPhotoFusionX) {
        const pfxLabel = rule.photoFusionXLabel || 'PhotofusionX Lens';
        parts.push(makeCheckboxField(side, pfxLabel));
      }
    } else {
      const label = side === 'p1' ? rule.p1PriceLabel || 'Product Value' : rule.p2PriceLabel || 'Product Value';
      parts.push(
        makeTextField(
          side,
          'name',
          'Product / Brand Note',
          'e.g. Ray-Ban / Acuvue'
        )
      );
      parts.push(makeRupeeField(side, 'price', label, '0', ''));
    }

    return parts.join('');
  }

  function bindInputListeners(container) {
    container.querySelectorAll('input').forEach((input) => {
      const eventName = input.type === 'checkbox' ? 'change' : 'input';
      input.addEventListener(eventName, () => {
        const { side, field } = input.dataset;
        state.isSampleData = false;
        if (input.type === 'checkbox') {
          state.values[side][field] = input.checked;
        } else {
          state.values[side][field] = input.value;
        }
        recalculate();
      });

      if (input.type === 'number') {
        // Prevent mouse wheel scroll from accidentally altering prices
        input.addEventListener('wheel', () => input.blur(), { passive: true });
        input.addEventListener('focus', () => {
          if (input.value) input.select();
        });
      }
    });
  }

  function renderOfferDetailsAndInputs() {
    const offer = getSelectedOffer();
    const rule = offer.rule;

    offerSourceTag.textContent = offer.source || 'Offer Master';
    benefitPreview.textContent = `Benefit: ${offer.benefit.replace(/\n/g, ' • ')}`;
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

  // ==================== SAMPLE VALUES ====================
  function fillExampleForCurrentOffer() {
    const offer = getSelectedOffer();
    const rule = offer.rule;
    state.values = createEmptyValues();

    if (rule.type === 'spectacle_pair') {
      if (rule.showFrameInput === false) {
        state.values.p1 = { name: 'Customer Frame', frame: '', lens: '8500', tint: '', price: '', isPhotoFusionX: false };
        state.values.p2 = { name: 'Customer Frame', frame: '', lens: '6000', tint: '', price: '', isPhotoFusionX: false };
      } else if (offer.id === 'hb-bogo-pal-core') {
        state.values.p1 = { name: 'Titan Edge', frame: '4500', lens: '12500', tint: '600', price: '', isPhotoFusionX: true };
        state.values.p2 = { name: 'Titan Neo', frame: '3000', lens: '9500', tint: '0', price: '', isPhotoFusionX: true };
      } else if (offer.id === 'hb-bogo-sv') {
        state.values.p1 = { name: 'Titan Metal', frame: '2800', lens: '4200', tint: '', price: '', isPhotoFusionX: true };
        state.values.p2 = { name: 'Fastrack', frame: '2000', lens: '3500', tint: '', price: '', isPhotoFusionX: false };
      } else {
        state.values.p1 = { name: 'Titan Frame', frame: '3500', lens: '9000', tint: '', price: '', isPhotoFusionX: false };
        state.values.p2 = { name: 'Fastrack', frame: '2500', lens: '5500', tint: '', price: '', isPhotoFusionX: false };
      }
    } else if (rule.type === 'single_spectacle_lens_pct') {
      state.values.p1 = { name: 'Titan Rimless', frame: '5500', lens: '18000', tint: '500', price: '', isPhotoFusionX: false };
    } else if (rule.type === 'two_products_total_pct') {
      if (rule.p1Mode === 'spectacle') {
        state.values.p1 = { name: 'Titan Spectacle', frame: '3000', lens: '5500', tint: '400', price: '', isPhotoFusionX: false };
      } else {
        state.values.p1 = { name: 'Pack 1 / Item 1', frame: '', lens: '', tint: '', price: '4200', isPhotoFusionX: false };
      }
      if (rule.p2Mode === 'spectacle') {
        state.values.p2 = { name: 'IB Spectacle', frame: '4500', lens: '6500', tint: '', price: '', isPhotoFusionX: false };
      } else {
        state.values.p2 = { name: 'Sunglass / Item 2', frame: '', lens: '', tint: '', price: '5000', isPhotoFusionX: false };
      }
    } else {
      state.values.p1 = { name: offer.name.replace(' Offer', ''), frame: '', lens: '', tint: '', price: '6500', isPhotoFusionX: false };
    }

    syncExtraInputs();
    state.isSampleData = true;
    renderOfferDetailsAndInputs();
    recalculate();
    showToast('Loaded sample values for this offer.');
  }

  // ==================== CALCULATION & RENDER ====================
  function badgeClass(line) {
    if (line.discountPct >= 100) return 'free';
    if (line.discountPct > 0) return 'pct';
    return 'none';
  }

  function syncExtraInputs() {
    extraLabelInput.value = state.values.extra.label || '';
    extraTypeSelect.value = state.values.extra.type || 'flat';
    extraValueInput.value = state.values.extra.value || '';
    extraValueLabel.textContent = state.values.extra.type === 'pct' ? 'Percent (%)' : 'Amount (₹)';
  }

  function recalculate() {
    const offer = getSelectedOffer();
    const res = calculateOffer(offer, state.values);
    state.lastResult = res;

    finalPayableValue.textContent = formatINR(res.finalPayable);
    totalMrpDisplay.textContent = `MRP ${formatINR(res.totalMRP)}`;
    savingsPill.textContent = `You Save ${formatINR(res.totalDiscount)} (${res.effectiveDiscountPct}%)`;

    // Visual paid vs saved bar
    const savePct = res.totalMRP > 0 ? Math.min(100, Math.max(0, res.effectiveDiscountPct)) : 0;
    const paidPct = res.totalMRP > 0 ? Math.round((100 - savePct) * 10) / 10 : 0;
    savingsBarSaved.style.width = `${savePct}%`;
    barPaidLabel.textContent = `Pay ${paidPct}%`;
    barSaveLabel.textContent = `Save ${savePct}%`;

    // Mobile sticky bar
    mobilePayableVal.textContent = formatINR(res.finalPayable);
    mobileSaveVal.textContent = `Save ${formatINR(res.totalDiscount)}`;

    // Print meta banner
    const ref = customerRefInput.value.trim();
    const nowStr = new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
    printMetaBanner.textContent = `Offer: ${offer.name}${ref ? ` | Customer: ${ref}` : ''} | Date: ${nowStr}`;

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
    p1SubVal.innerHTML = `<span>MRP ${formatINR(res.p1Gross)}</span><span>• Disc ${formatINR(res.p1Discount)}</span>`;
    p2NetVal.textContent = formatINR(res.p2Net);
    p2SubVal.innerHTML = `<span>MRP ${formatINR(res.p2Gross)}</span><span>• Disc ${formatINR(res.p2Discount)}</span>`;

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

    if (res.extraDiscount > 0) {
      extraDiscountRow.hidden = false;
      extraActivePill.hidden = false;
      extraRowLabel.textContent = res.extraLabel;
      extraRowAmt.textContent = `-${formatINR(res.extraDiscount)}`;
    } else {
      extraDiscountRow.hidden = true;
      extraActivePill.hidden = !(Number(state.values.extra.value) > 0);
    }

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
          <td data-label="1st Product">${escapeHtml(o.firstProductRule)}</td>
          <td data-label="2nd Product">${escapeHtml(o.secondProductRule)}</td>
          <td data-label="Benefit" style="white-space:pre-line;">${escapeHtml(o.benefit)}</td>
          <td class="master-action-cell"><button type="button" class="use-offer-btn" data-offer-id="${escapeHtml(o.id)}">Calculate</button></td>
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
    const prevOffer = getSelectedOffer();
    const nextOffer = OFFERS.find((o) => o.id === id);
    if (
      state.isSampleData ||
      (prevOffer && nextOffer && prevOffer.rule.p1Mode !== nextOffer.rule.p1Mode)
    ) {
      state.values.p1.name = '';
      state.values.p2.name = '';
      if (state.isSampleData) {
        state.values = createEmptyValues();
        state.isSampleData = false;
        extraDiscDetails.open = false;
        syncExtraInputs();
      }
    }
    state.selectedOfferId = id;
    offerSearchInput.value = '';
    populateOfferSelect('');
    offerSelect.value = id;
    renderQuickPills();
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
        const loaded = JSON.parse(JSON.stringify(q.values));
        state.values = {
          p1: { ...createEmptyValues().p1, ...(loaded.p1 || {}) },
          p2: { ...createEmptyValues().p2, ...(loaded.p2 || {}) },
          extra: { ...createEmptyValues().extra, ...(loaded.extra || {}) }
        };
        if (state.values.extra.value) extraDiscDetails.open = true;
        syncExtraInputs();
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
    selectOfferById(offerSelect.value);
  });

  extraLabelInput.addEventListener('input', () => {
    state.values.extra.label = extraLabelInput.value;
    recalculate();
  });

  extraTypeSelect.addEventListener('change', () => {
    state.values.extra.type = extraTypeSelect.value;
    extraValueLabel.textContent = extraTypeSelect.value === 'pct' ? 'Percent (%)' : 'Amount (₹)';
    recalculate();
  });

  extraValueInput.addEventListener('input', () => {
    state.values.extra.value = extraValueInput.value;
    recalculate();
  });
  extraValueInput.addEventListener('wheel', () => extraValueInput.blur(), { passive: true });

  customerRefInput.addEventListener('input', recalculate);

  sampleBtn.addEventListener('click', fillExampleForCurrentOffer);

  swapBtn.addEventListener('click', () => {
    const temp = state.values.p1;
    state.values.p1 = state.values.p2;
    state.values.p2 = temp;
    renderOfferDetailsAndInputs();
    recalculate();
    showToast('Swapped Product 1 and Product 2 values.');
  });

  resetBtn.addEventListener('click', () => {
    state.values = createEmptyValues();
    state.isSampleData = false;
    customerRefInput.value = '';
    extraDiscDetails.open = false;
    syncExtraInputs();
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

  let isAtSummary = false;

  mobileWaBtn.addEventListener('click', () => {
    whatsappBtn.click();
  });

  mobileJumpBtn.addEventListener('click', () => {
    if (isAtSummary) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      summarySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        isAtSummary = entries[0].isIntersecting;
        mobileJumpBtn.textContent = isAtSummary ? '↑ Top' : 'Details ↓';
      },
      { threshold: 0.15 }
    );
    observer.observe(summarySection);
  }
  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY < 160 && isAtSummary) {
        isAtSummary = false;
        mobileJumpBtn.textContent = 'Details ↓';
      }
    },
    { passive: true }
  );

  // Collapse the full Excel-style Offer Conditions table on small phone screens
  // so price inputs appear immediately (quick benefit preview stays visible above it).
  if (window.innerWidth <= 768 && conditionsDetails) {
    conditionsDetails.open = false;
  }

  masterSearchInput.addEventListener('input', renderMasterTable);

  clearHistoryBtn.addEventListener('click', () => {
    saveQuotes([]);
    renderHistory();
    showToast('All saved quotes cleared.');
  });

  // ==================== INIT ====================
  offerCountBadge.textContent = OFFERS.length;
  renderQuickPills();
  populateOfferSelect('');
  syncExtraInputs();
  renderOfferDetailsAndInputs();
  recalculate();
  renderCategoryChips();
  renderMasterTable();
  renderHistory();
  updateMobileBarVisibility();
})();
