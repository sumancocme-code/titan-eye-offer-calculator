/**
 * Titan Eye+ Offer Calculation Engine
 * Pure functions usable in both browser and Node.js.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.TitanCalculator = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  function toNumber(val) {
    if (typeof val === 'string') {
      const cleaned = val.replace(/[₹,\s]/g, '');
      const n = Number(cleaned);
      if (!Number.isFinite(n) || n < 0) return 0;
      return Math.round(n * 100) / 100;
    }
    const n = Number(val);
    if (!Number.isFinite(n) || n < 0) return 0;
    return Math.round(n * 100) / 100;
  }

  function roundCurrency(val) {
    return Math.round((Number(val) + Number.EPSILON) * 100) / 100;
  }

  function formatINR(val) {
    const num = roundCurrency(val || 0);
    const hasFraction = Math.abs(num - Math.trunc(num)) > 0.001;
    return '₹' + num.toLocaleString('en-IN', {
      minimumFractionDigits: hasFraction ? 2 : 0,
      maximumFractionDigits: hasFraction ? 2 : 0
    });
  }

  function pctBadge(pct) {
    if (pct >= 100) return 'FREE (100% OFF)';
    if (pct > 0) return `${pct}% OFF`;
    return 'NO DISCOUNT';
  }

  /**
   * Decide which side (1 or 2) gets the "lower/equal" discount.
   * When equal (and > 0), discount applies to the 2nd item by retail convention.
   */
  function pickLowerSide(v1, v2) {
    if (v1 <= 0 && v2 <= 0) return 0;
    if (v1 < v2) return 1;
    return 2; // v2 <= v1
  }

  /**
   * Main calculation entry point.
   * @param {object} offer - Entry from OFFERS
   * @param {object} input - { p1: {...}, p2: {...}, extra: { type: 'flat'|'pct', value: number, label: string } }
   * @returns {object} Detailed breakdown including line items, totals, notes, and share text
   */
  function calculateOffer(offer, input) {
    const rule = offer.rule;
    const p1In = (input && input.p1) || {};
    const p2In = (input && input.p2) || {};
    const extraIn = (input && input.extra) || {};

    const p1Name = (p1In.name || '').trim();
    const p2Name = (p2In.name || '').trim();

    const p1Frame = toNumber(p1In.frame);
    const p1Lens = toNumber(p1In.lens);
    const p1Tint = toNumber(p1In.tint);
    const p1Price = toNumber(p1In.price);
    const p1Pfx = Boolean(p1In.isPhotoFusionX);

    const p2Frame = toNumber(p2In.frame);
    const p2Lens = toNumber(p2In.lens);
    const p2Tint = toNumber(p2In.tint);
    const p2Price = toNumber(p2In.price);
    const p2Pfx = Boolean(p2In.isPhotoFusionX);

    const p1FrameLabel = p1Name ? `Frame 1 (${p1Name})` : 'Frame 1';
    const p2FrameLabel = p2Name ? `Frame 2 (${p2Name})` : 'Frame 2';
    const p1LensBase = p1Pfx ? 'Lens 1 (PhotofusionX)' : 'Lens 1';
    const p2LensBase = p2Pfx ? 'Lens 2 (PhotofusionX)' : 'Lens 2';
    const p1SingleLabel = p1Name || rule.p1PriceLabel || '1st Product';
    const p2SingleLabel = p2Name || rule.p2PriceLabel || '2nd Product';

    const lines = [];
    const notes = [];

    let p1Gross = 0;
    let p2Gross = 0;
    let p1Discount = 0;
    let p2Discount = 0;

    if (rule.type === 'spectacle_pair') {
      const showFrames = rule.showFrameInput !== false;
      const f1 = showFrames ? p1Frame : 0;
      const f2 = showFrames ? p2Frame : 0;
      const l1 = p1Lens;
      const l2 = p2Lens;
      const t1 = rule.showTint ? p1Tint : 0;
      const t2 = rule.showTint ? p2Tint : 0;

      // Frame comparison
      if (showFrames) {
        const lowerFrameSide = pickLowerSide(f1, f2);
        const fDiscPct = rule.frameDiscountPct || 0;
        const f1Disc = lowerFrameSide === 1 && fDiscPct > 0 ? roundCurrency(f1 * fDiscPct / 100) : 0;
        const f2Disc = lowerFrameSide === 2 && fDiscPct > 0 ? roundCurrency(f2 * fDiscPct / 100) : 0;

        p1Gross += f1;
        p2Gross += f2;
        p1Discount += f1Disc;
        p2Discount += f2Disc;

        lines.push({
          group: '1st Product',
          item: p1FrameLabel,
          mrp: f1,
          discountPct: lowerFrameSide === 1 ? fDiscPct : 0,
          discount: f1Disc,
          net: roundCurrency(f1 - f1Disc),
          tag: lowerFrameSide === 1 && f1 > 0 ? pctBadge(fDiscPct) : (f1 > 0 ? 'NO DISCOUNT' : '—')
        });
        lines.push({
          group: '2nd Product',
          item: p2FrameLabel,
          mrp: f2,
          discountPct: lowerFrameSide === 2 ? fDiscPct : 0,
          discount: f2Disc,
          net: roundCurrency(f2 - f2Disc),
          tag: lowerFrameSide === 2 && f2 > 0 ? pctBadge(fDiscPct) : (f2 > 0 ? 'NO DISCOUNT' : '—')
        });

        if (f1 > 0 && f2 > 0 && fDiscPct > 0) {
          if (f1 === f2) {
            notes.push(`Both frames are equal (${formatINR(f1)}) — frame offer (${pctBadge(fDiscPct)}) applied to Frame 2.`);
          } else {
            notes.push(`Frame ${lowerFrameSide} (${formatINR(lowerFrameSide === 1 ? f1 : f2)}) is lower — receives ${pctBadge(fDiscPct)}.`);
          }
        }
      } else if (p1Frame > 0 || p2Frame > 0) {
        notes.push('Customer frames are not charged under this lens-only offer.');
      }

      // Lens comparison
      const lowerLensSide = pickLowerSide(l1, l2);
      const baseLensPct = rule.lensDiscountPct || 0;
      let l1Pct = 0;
      let l2Pct = 0;

      if (lowerLensSide === 1 && l1 > 0) {
        l1Pct = baseLensPct;
        if (rule.photoFusionXRule === 'half_if_pfx' && p1Pfx) {
          l1Pct = 50;
          notes.push('Lens 1 is marked PhotofusionX — discount capped at 50% OFF (no FREE).');
        }
      } else if (lowerLensSide === 2 && l2 > 0) {
        l2Pct = baseLensPct;
        if (rule.photoFusionXRule === 'half_if_pfx' && p2Pfx) {
          l2Pct = 50;
          notes.push('Lens 2 is marked PhotofusionX — discount capped at 50% OFF (no FREE).');
        }
      }

      if (rule.photoFusionXRule === 'free_allowed' && (p1Pfx || p2Pfx)) {
        notes.push('PhotofusionX / Photochromatic lenses qualify as FREE on the lower/equal value pair under this offer.');
      } else if (rule.photoFusionXRule === 'half_if_pfx') {
        if (lowerLensSide === 1 && !p1Pfx && p2Pfx && l2 > 0) {
          notes.push('PhotofusionX is on the higher-value Lens 2 (no discount), while lower-value regular Lens 1 gets FREE.');
        } else if (lowerLensSide === 2 && !p2Pfx && p1Pfx && l1 > 0) {
          notes.push('PhotofusionX is on the higher-value Lens 1 (no discount), while lower-value regular Lens 2 gets FREE.');
        }
      }

      const l1Disc = roundCurrency(l1 * l1Pct / 100);
      const l2Disc = roundCurrency(l2 * l2Pct / 100);

      p1Gross += l1;
      p2Gross += l2;
      p1Discount += l1Disc;
      p2Discount += l2Disc;

      lines.push({
        group: '1st Product',
        item: p1LensBase,
        mrp: l1,
        discountPct: l1Pct,
        discount: l1Disc,
        net: roundCurrency(l1 - l1Disc),
        tag: l1 > 0 ? pctBadge(l1Pct) : '—'
      });
      lines.push({
        group: '2nd Product',
        item: p2LensBase,
        mrp: l2,
        discountPct: l2Pct,
        discount: l2Disc,
        net: roundCurrency(l2 - l2Disc),
        tag: l2 > 0 ? pctBadge(l2Pct) : '—'
      });

      if (l1 > 0 && l2 > 0 && baseLensPct > 0) {
        const chosenPct = lowerLensSide === 1 ? l1Pct : l2Pct;
        if (l1 === l2) {
          notes.push(`Both lenses are equal (${formatINR(l1)}) — lens offer (${pctBadge(chosenPct)}) applied to Lens 2.`);
        } else {
          notes.push(`Lens ${lowerLensSide} (${formatINR(lowerLensSide === 1 ? l1 : l2)}) is lower — receives ${pctBadge(chosenPct)}.`);
        }
      }

      // Tint charges (never discounted)
      if (t1 > 0) {
        p1Gross += t1;
        lines.push({
          group: '1st Product',
          item: 'Tint Charge 1',
          mrp: t1,
          discountPct: 0,
          discount: 0,
          net: t1,
          tag: 'NO DISCOUNT'
        });
      }
      if (t2 > 0) {
        p2Gross += t2;
        lines.push({
          group: '2nd Product',
          item: 'Tint Charge 2',
          mrp: t2,
          discountPct: 0,
          discount: 0,
          net: t2,
          tag: 'NO DISCOUNT'
        });
      }
      if (t1 > 0 || t2 > 0) {
        notes.push('No discount is applied on tint charges.');
      }
    } else if (rule.type === 'single_spectacle_lens_pct') {
      const f1 = p1Frame;
      const l1 = p1Lens;
      const t1 = rule.showTint ? p1Tint : 0;
      const lPct = rule.lensDiscountPct || 0;
      const lDisc = roundCurrency(l1 * lPct / 100);

      p1Gross = f1 + l1 + t1;
      p1Discount = lDisc;

      lines.push({
        group: 'Product',
        item: p1Name ? `Frame (${p1Name})` : 'Frame',
        mrp: f1,
        discountPct: 0,
        discount: 0,
        net: f1,
        tag: f1 > 0 ? 'NO DISCOUNT' : '—'
      });
      lines.push({
        group: 'Product',
        item: 'Lens',
        mrp: l1,
        discountPct: lPct,
        discount: lDisc,
        net: roundCurrency(l1 - lDisc),
        tag: l1 > 0 ? pctBadge(lPct) : '—'
      });
      if (t1 > 0) {
        lines.push({
          group: 'Product',
          item: 'Tint Charge',
          mrp: t1,
          discountPct: 0,
          discount: 0,
          net: t1,
          tag: 'NO DISCOUNT'
        });
        notes.push('No discount is applied on frame or tint charges.');
      } else {
        notes.push(`Flat ${lPct}% OFF applied on lens only — no discount on frame.`);
      }
    } else if (rule.type === 'two_products_total_pct') {
      const discPct = rule.productDiscountPct || 0;
      const p1Eligible = rule.p1Mode === 'spectacle' ? roundCurrency(p1Frame + p1Lens) : p1Price;
      const p2Eligible = rule.p2Mode === 'spectacle' ? roundCurrency(p2Frame + p2Lens) : p2Price;
      const t1 = rule.p1Mode === 'spectacle' && rule.showTint ? p1Tint : 0;
      const t2 = rule.p2Mode === 'spectacle' && rule.showTint ? p2Tint : 0;

      const lowerSide = pickLowerSide(p1Eligible, p2Eligible);
      const d1 = lowerSide === 1 && p1Eligible > 0 ? roundCurrency(p1Eligible * discPct / 100) : 0;
      const d2 = lowerSide === 2 && p2Eligible > 0 ? roundCurrency(p2Eligible * discPct / 100) : 0;

      p1Gross = roundCurrency(p1Eligible + t1);
      p2Gross = roundCurrency(p2Eligible + t2);
      p1Discount = d1;
      p2Discount = d2;

      if (rule.p1Mode === 'spectacle') {
        const p1FrameDisc = lowerSide === 1 ? roundCurrency(p1Frame * discPct / 100) : 0;
        const p1LensDisc = roundCurrency(d1 - p1FrameDisc);
        lines.push({
          group: '1st Product',
          item: p1FrameLabel,
          mrp: p1Frame,
          discountPct: lowerSide === 1 ? discPct : 0,
          discount: p1FrameDisc,
          net: roundCurrency(p1Frame - p1FrameDisc),
          tag: lowerSide === 1 && p1Frame > 0 ? pctBadge(discPct) : (p1Frame > 0 ? 'NO DISCOUNT' : '—')
        });
        lines.push({
          group: '1st Product',
          item: 'Lens 1',
          mrp: p1Lens,
          discountPct: lowerSide === 1 ? discPct : 0,
          discount: p1LensDisc,
          net: roundCurrency(p1Lens - p1LensDisc),
          tag: lowerSide === 1 && p1Lens > 0 ? pctBadge(discPct) : (p1Lens > 0 ? 'NO DISCOUNT' : '—')
        });
        if (t1 > 0) {
          lines.push({
            group: '1st Product',
            item: 'Tint Charge 1',
            mrp: t1,
            discountPct: 0,
            discount: 0,
            net: t1,
            tag: 'NO DISCOUNT'
          });
        }
      } else {
        lines.push({
          group: '1st Product',
          item: p1SingleLabel,
          mrp: p1Price,
          discountPct: lowerSide === 1 ? discPct : 0,
          discount: d1,
          net: roundCurrency(p1Price - d1),
          tag: lowerSide === 1 && p1Price > 0 ? pctBadge(discPct) : (p1Price > 0 ? 'NO DISCOUNT' : '—')
        });
      }

      if (rule.p2Mode === 'spectacle') {
        const p2FrameDisc = lowerSide === 2 ? roundCurrency(p2Frame * discPct / 100) : 0;
        const p2LensDisc = roundCurrency(d2 - p2FrameDisc);
        lines.push({
          group: '2nd Product',
          item: p2FrameLabel,
          mrp: p2Frame,
          discountPct: lowerSide === 2 ? discPct : 0,
          discount: p2FrameDisc,
          net: roundCurrency(p2Frame - p2FrameDisc),
          tag: lowerSide === 2 && p2Frame > 0 ? pctBadge(discPct) : (p2Frame > 0 ? 'NO DISCOUNT' : '—')
        });
        lines.push({
          group: '2nd Product',
          item: 'Lens 2',
          mrp: p2Lens,
          discountPct: lowerSide === 2 ? discPct : 0,
          discount: p2LensDisc,
          net: roundCurrency(p2Lens - p2LensDisc),
          tag: lowerSide === 2 && p2Lens > 0 ? pctBadge(discPct) : (p2Lens > 0 ? 'NO DISCOUNT' : '—')
        });
        if (t2 > 0) {
          lines.push({
            group: '2nd Product',
            item: 'Tint Charge 2',
            mrp: t2,
            discountPct: 0,
            discount: 0,
            net: t2,
            tag: 'NO DISCOUNT'
          });
        }
      } else {
        lines.push({
          group: '2nd Product',
          item: p2SingleLabel,
          mrp: p2Price,
          discountPct: lowerSide === 2 ? discPct : 0,
          discount: d2,
          net: roundCurrency(p2Price - d2),
          tag: lowerSide === 2 && p2Price > 0 ? pctBadge(discPct) : (p2Price > 0 ? 'NO DISCOUNT' : '—')
        });
      }

      if (p1Eligible > 0 && p2Eligible > 0) {
        if (p1Eligible === p2Eligible) {
          notes.push(`Both products have equal eligible value (${formatINR(p1Eligible)}) — ${pctBadge(discPct)} applied to 2nd product.`);
        } else {
          const val = lowerSide === 1 ? p1Eligible : p2Eligible;
          notes.push(`Product ${lowerSide} (${formatINR(val)}) has lower eligible value — receives ${pctBadge(discPct)}.`);
        }
      }
      if (t1 > 0 || t2 > 0) {
        notes.push('Tint charges are excluded from discount calculation.');
      }
    } else if (rule.type === 'single_product_pct') {
      const discPct = rule.productDiscountPct || 0;
      const d1 = roundCurrency(p1Price * discPct / 100);
      p1Gross = p1Price;
      p1Discount = d1;

      lines.push({
        group: 'Product',
        item: p1SingleLabel,
        mrp: p1Price,
        discountPct: discPct,
        discount: d1,
        net: roundCurrency(p1Price - d1),
        tag: p1Price > 0 ? pctBadge(discPct) : '—'
      });
      notes.push(`Flat ${discPct}% OFF applied on single purchase.`);
    }

    const totalMRP = roundCurrency(p1Gross + p2Gross);
    const offerDiscount = roundCurrency(p1Discount + p2Discount);
    const afterOfferPayable = roundCurrency(totalMRP - offerDiscount);

    // Optional extra voucher / loyalty points / coupon discount applied after the offer
    const extraType = extraIn.type === 'pct' ? 'pct' : 'flat';
    const extraRawVal = toNumber(extraIn.value);
    const extraLabel = (extraIn.label || '').trim() || 'Extra Coupon / Loyalty';
    let extraDiscount = 0;

    if (extraRawVal > 0 && afterOfferPayable > 0) {
      if (extraType === 'pct') {
        const cappedPct = Math.min(extraRawVal, 100);
        extraDiscount = roundCurrency(afterOfferPayable * cappedPct / 100);
        if (extraRawVal > 100) {
          notes.push('Extra discount percentage capped at 100%.');
        }
        notes.push(`${extraLabel} (${cappedPct}%) applied on post-offer payable amount (${formatINR(afterOfferPayable)}).`);
      } else {
        extraDiscount = Math.min(extraRawVal, afterOfferPayable);
        if (extraRawVal > afterOfferPayable) {
          notes.push(`${extraLabel} capped at payable balance (${formatINR(afterOfferPayable)}).`);
        } else {
          notes.push(`${extraLabel} (${formatINR(extraDiscount)}) applied after offer discount.`);
        }
      }
    }

    const totalDiscount = roundCurrency(offerDiscount + extraDiscount);
    const finalPayable = roundCurrency(totalMRP - totalDiscount);
    const effectiveDiscountPct = totalMRP > 0 ? Math.round((totalDiscount / totalMRP) * 1000) / 10 : 0;

    const p1Net = roundCurrency(p1Gross - p1Discount);
    const p2Net = roundCurrency(p2Gross - p2Discount);

    const hasBothProducts = rule.type === 'spectacle_pair' || rule.type === 'two_products_total_pct';
    const isComplete = hasBothProducts ? (p1Gross > 0 && p2Gross > 0) : p1Gross > 0;

    return {
      offerId: offer.id,
      offerName: offer.name,
      hasBothProducts,
      isComplete,
      p1Gross: roundCurrency(p1Gross),
      p1Discount: roundCurrency(p1Discount),
      p1Net,
      p2Gross: roundCurrency(p2Gross),
      p2Discount: roundCurrency(p2Discount),
      p2Net,
      totalMRP,
      offerDiscount,
      extraDiscount,
      extraLabel,
      totalDiscount,
      finalPayable,
      effectiveDiscountPct,
      lines,
      notes
    };
  }

  /**
   * Build a clean plain-text summary suitable for Clipboard copy or WhatsApp sharing.
   */
  function buildShareText(offer, result) {
    const out = [
      '*TITAN EYE+ | OFFER ESTIMATE*',
      `Offer: ${offer.name}`,
      `Benefit: ${offer.benefit.replace(/\n/g, ' | ')}`,
      '--------------------------------'
    ];

    result.lines.forEach((line) => {
      if (line.mrp <= 0) return;
      const discText = line.discount > 0 ? ` - ${formatINR(line.discount)} (${line.tag})` : ' (No Discount)';
      out.push(`${line.item}: ${formatINR(line.mrp)}${discText} => ${formatINR(line.net)}`);
    });

    if (result.extraDiscount > 0) {
      out.push(`${result.extraLabel}: -${formatINR(result.extraDiscount)}`);
    }

    out.push('--------------------------------');
    out.push(`Total MRP: ${formatINR(result.totalMRP)}`);
    out.push(`Total Savings: ${formatINR(result.totalDiscount)} (${result.effectiveDiscountPct}% off)`);
    out.push(`*Final Payable: ${formatINR(result.finalPayable)}*`);

    if (result.notes.length > 0) {
      out.push('');
      result.notes.forEach((n) => out.push(`Note: ${n}`));
    }
    out.push('');
    out.push('_Estimate subject to store billing eligibility & terms._');
    return out.join('\n');
  }

  return {
    calculateOffer,
    formatINR,
    buildShareText,
    roundCurrency,
    toNumber
  };
});
