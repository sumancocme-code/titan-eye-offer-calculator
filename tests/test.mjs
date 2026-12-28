import assert from 'node:assert/strict';
import offersMod from '../offers.js';
import calcMod from '../calculator.js';

const { OFFERS } = offersMod;
const { calculateOffer, buildShareText, formatINR } = calcMod;

function byId(id) {
  const found = OFFERS.find((o) => o.id === id);
  assert.ok(found, `Missing offer: ${id}`);
  return found;
}

// 1. Master integrity checks
assert.equal(OFFERS.length, 32, 'Expected 32 total offers (30 Offer Master + Zefr + Aristo)');
const ids = new Set(OFFERS.map((o) => o.id));
assert.equal(ids.size, OFFERS.length, 'Offer IDs must be unique');
const names = new Set(OFFERS.map((o) => o.name));
assert.equal(names.size, OFFERS.length, 'Offer display names must be unique');

// 2. HB BOGO – PAL Buy 2 (Core): frame free + lens free (incl. PhotofusionX), tint NEVER discounted
{
  const offer = byId('hb-bogo-pal-core');
  const res = calculateOffer(offer, {
    p1: { frame: 3000, lens: 12000, tint: 800, isPhotoFusionX: true },
    p2: { frame: 4500, lens: 10000, tint: 600, isPhotoFusionX: true }
  });
  // Lower frame = p1 (3000 FREE), lower lens = p2 (10000 FREE), tint = 800+600 no disc
  assert.equal(res.totalMRP, 30900);
  assert.equal(res.totalDiscount, 13000);
  assert.equal(res.finalPayable, 17900);
  assert.equal(res.p1Discount, 3000);
  assert.equal(res.p2Discount, 10000);
  const share = buildShareText(offer, res);
  assert.ok(share.includes('₹17,900'));
}

// 3. HB BOGO – Single Vision Buy 2: regular lower lens FREE
{
  const offer = byId('hb-bogo-sv');
  const res = calculateOffer(offer, {
    p1: { frame: 2000, lens: 3500, isPhotoFusionX: false },
    p2: { frame: 2000, lens: 4000, isPhotoFusionX: true }
  });
  // Equal frames -> P2 Frame (2000) FREE; lower lens -> P1 Lens (3500, regular) FREE
  assert.equal(res.totalMRP, 11500);
  assert.equal(res.totalDiscount, 5500);
  assert.equal(res.finalPayable, 6000);
}

// 4. HB BOGO – Single Vision Buy 2: lower lens is PhotofusionX -> capped at 50% OFF (no free!)
{
  const offer = byId('hb-bogo-sv');
  const res = calculateOffer(offer, {
    p1: { frame: 2500, lens: 6000, isPhotoFusionX: true },
    p2: { frame: 3000, lens: 5000, isPhotoFusionX: true }
  });
  // Lower frame = P1 (2500 FREE); lower lens = P2 (5000, PFX -> 50% = 2500)
  assert.equal(res.totalMRP, 16500);
  assert.equal(res.totalDiscount, 5000);
  assert.equal(res.finalPayable, 11500);
}

// 5. HB PAL (Premium) + SV OFFER (previously broken duplicate name in Excel)
{
  const offer = byId('hb-pal-premium-sv');
  const res = calculateOffer(offer, {
    p1: { frame: 4000, lens: 18000, isPhotoFusionX: true },
    p2: { frame: 2500, lens: 4000, isPhotoFusionX: false }
  });
  // P2 Frame FREE (2500), P2 Lens FREE (4000)
  assert.equal(res.totalDiscount, 6500);
  assert.equal(res.finalPayable, 22000);
}

// 6. HB PAL (Premium) SINGLE OFFER: 15% OFF on Lens only, 0% on Frame
{
  const offer = byId('hb-pal-premium-single');
  const res = calculateOffer(offer, {
    p1: { frame: 5000, lens: 20000, tint: 500 }
  });
  assert.equal(res.totalMRP, 25500);
  assert.equal(res.totalDiscount, 3000);
  assert.equal(res.finalPayable, 22500);
}

// 7. HB Bifocal Buy 2: lower frame FREE + 50% OFF on lower lens
{
  const offer = byId('hb-bifocal-buy-2');
  const res = calculateOffer(offer, {
    p1: { frame: 2000, lens: 5000 },
    p2: { frame: 3500, lens: 4000 }
  });
  // Frame 1 FREE (2000) + 50% off Lens 2 (2000) = 4000
  assert.equal(res.totalDiscount, 4000);
  assert.equal(res.finalPayable, 10500);
}

// 8. IB - Buy 2 Complete Spectacle: 50% off lower frame & 50% off lower lens
{
  const offer = byId('ib-buy-2-complete');
  const res = calculateOffer(offer, {
    p1: { frame: 6000, lens: 8000 },
    p2: { frame: 8000, lens: 6000 }
  });
  // 50% off Frame 1 (3000) + 50% off Lens 2 (3000) = 6000
  assert.equal(res.totalDiscount, 6000);
  assert.equal(res.finalPayable, 22000);
}

// 9. IB Lenses Buy 2 Pairs: customer frame excluded, 50% off lower lens
{
  const offer = byId('ib-lenses-buy-2');
  const res = calculateOffer(offer, {
    p1: { frame: 5000, lens: 7000 },
    p2: { frame: 4000, lens: 5000 }
  });
  assert.equal(res.totalMRP, 12000);
  assert.equal(res.totalDiscount, 2500);
  assert.equal(res.finalPayable, 9500);
}

// 10. HB Spectacle + HB SG: 50% off lower total product (excluding tint)
{
  const offer = byId('hb-spec-hb-sg');
  const res = calculateOffer(offer, {
    p1: { frame: 2500, lens: 4500, tint: 500 },
    p2: { price: 5000 }
  });
  // Eligible P1=7000 vs P2=5000 -> 50% off P2 = 2500; total MRP = 12500 -> final = 10000
  assert.equal(res.totalMRP, 12500);
  assert.equal(res.totalDiscount, 2500);
  assert.equal(res.finalPayable, 10000);
}

// 11. Contact Lens Offer: equal values, decimal precision (50% of 2999 = 1499.50)
{
  const offer = byId('cl-offer');
  const res = calculateOffer(offer, {
    p1: { price: 2999 },
    p2: { price: 2999 }
  });
  assert.equal(res.totalDiscount, 1499.5);
  assert.equal(res.finalPayable, 4498.5);
  assert.equal(formatINR(res.finalPayable), '₹4,498.50');
}

// 12. Zefr (25% off) and Aristo (20% off)
{
  const zefr = calculateOffer(byId('zefr-offer'), { p1: { price: 8000 } });
  assert.equal(zefr.totalDiscount, 2000);
  assert.equal(zefr.finalPayable, 6000);

  const aristo = calculateOffer(byId('aristo-offer'), { p1: { price: 5000 } });
  assert.equal(aristo.totalDiscount, 1000);
  assert.equal(aristo.finalPayable, 4000);
}

// 13. Extra Coupon / Loyalty discount (flat ₹ and %) + custom labels + formatted inputs
{
  const offer = byId('hb-bogo-pal-core');
  const resFlat = calculateOffer(offer, {
    p1: { name: 'Titan Edge', frame: '₹4,500', lens: '12,500', tint: '600', isPhotoFusionX: true },
    p2: { name: 'Titan Neo', frame: '3,000', lens: '9,500', tint: '0', isPhotoFusionX: true },
    extra: { label: 'Encircle Points', type: 'flat', value: '1000' }
  });
  assert.equal(resFlat.totalMRP, 30100);
  assert.equal(resFlat.offerDiscount, 12500);
  assert.equal(resFlat.extraDiscount, 1000);
  assert.equal(resFlat.totalDiscount, 13500);
  assert.equal(resFlat.finalPayable, 16600);
  assert.ok(resFlat.lines[0].item.includes('Titan Edge'));
  const share = buildShareText(offer, resFlat);
  assert.ok(share.includes('Encircle Points'));
  assert.ok(share.includes('₹16,600'));

  const resPct = calculateOffer(offer, {
    p1: { frame: 4000, lens: 10000 },
    p2: { frame: 4000, lens: 10000 },
    extra: { label: 'Store Coupon', type: 'pct', value: 10 }
  });
  // After offer: 14000 -> 10% extra = 1400 -> final = 12600
  assert.equal(resPct.extraDiscount, 1400);
  assert.equal(resPct.finalPayable, 12600);

  // Over-cap protection
  const resOver = calculateOffer(byId('zefr-offer'), {
    p1: { price: 2000 },
    extra: { label: 'Huge Voucher', type: 'flat', value: 9999 }
  });
  assert.equal(resOver.finalPayable, 0);
  assert.equal(resOver.extraDiscount, 1500);
}

// 14. PhotoFusionX labels differentiate 50% cap vs FREE allowed
assert.ok(byId('hb-bogo-sv').rule.photoFusionXLabel.includes('50%'));
assert.ok(byId('hb-bogo-pal-core').rule.photoFusionXLabel.includes('FREE'));

// 15. Sweep ALL 32 offers to ensure none crash and all satisfy MRP - Discount === Final
for (const offer of OFFERS) {
  const res = calculateOffer(offer, {
    p1: { frame: 3000, lens: 6000, tint: 400, price: 4500, isPhotoFusionX: false },
    p2: { frame: 2500, lens: 4500, tint: 300, price: 3500, isPhotoFusionX: false }
  });
  assert.equal(
    Math.round((res.totalMRP - res.totalDiscount) * 100),
    Math.round(res.finalPayable * 100),
    `Invariant failed for ${offer.id}`
  );
  assert.ok(res.finalPayable >= 0, `Negative payable for ${offer.id}`);
  assert.ok(res.totalDiscount >= 0, `Negative discount for ${offer.id}`);
}

console.log(`ALL TESTS PASSED (${OFFERS.length} offers verified).`);
