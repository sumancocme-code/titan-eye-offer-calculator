# Titan Eye+ | Automatic Offer Checker & Price Calculator

> **Live App Link (open on any phone, tablet, or PC):**
> **[https://sumancocme-code.github.io/titan-eye-offer-calculator/](https://sumancocme-code.github.io/titan-eye-offer-calculator/)**

A fast, mobile-friendly web calculator built for the **Titan Eye+ store team** to check offer rules and calculate exact final payable amounts, discounts, and line-by-line breakdowns from the **December 2026 Offer Master**.

## Features

- **All 32 Offers Preloaded**: Includes all 30 entries from `Offer Master` (with the duplicate `HB PAL (Core) +SV OFFER` row 4 cleanly separated into `HB PAL (Premium) + SV OFFER`) plus `Zefr Offer` (Flat 25% OFF) and `Aristo Offer` (Flat 20% OFF) from `Original Offers`.
- **Instant Search & Grouped Offer Dropdown**: Filter offers by keyword (`PAL`, `BOGO`, `B&G`, `SG`, `CL`, `IB`, etc.) and view exact offer conditions (`1st product rule`, `2nd product rule`, `Applicable on`, `Offer benefit`, `Remarks`).
- **Smart Dynamic Inputs**:
  - Automatically adapts for **Spectacle + Spectacle**, **Spectacle + Sunglass / Contact Lens**, **Lens-only** (`IB Lenses Buy 2 Pairs`), **Dual single items**, and **Single-product offers** (`HB PAL Premium Single`, `Zefr`, `Aristo`).
  - Handles **PhotofusionX / Photochromatic** rules accurately (e.g., **FREE** on `HB BOGO – PAL Buy 2 (Core)`, capped at **50% OFF** on `HB BOGO – Single Vision Buy 2` and `PAL + SV` offers).
  - Keeps **Tint Charges** non-discountable and separated on the breakdown.
- **Detailed Breakdown & Sharing**:
  - Hero **Final Payable (₹)**, **Total MRP**, and **Total Savings (₹ & %)**.
  - Line-by-line discount badges (`FREE (100% OFF)`, `50% OFF`, `25% OFF`, `20% OFF`, `15% OFF`, `NO DISCOUNT`).
  - **One-click Copy Summary**, **WhatsApp Share**, **Print Estimate**, and **Save Quote** (stored locally in your browser).
- **All Offers Master Tab**: Searchable, category-filtered reference table — click any offer to load it straight into the calculator.

## Running Locally

No build tools or dependencies required:

1. Open `index.html` directly in any browser (Chrome, Edge, Safari, mobile browsers).

To run the automated calculation tests (Node.js required):

```bash
node tests/test.mjs
```

## Updating Monthly Offers

All offer definitions and discount rules live in [`offers.js`](./offers.js). Edit, add, or remove entries there to keep future monthly offer sheets up to date.

## Project Structure

- `index.html` — App layout and tabs (Calculator, All Offers Master, Saved Quotes)
- `styles.css` — Responsive Titan Eye+ navy theme with print stylesheet
- `offers.js` — Complete December 2026 offer master data
- `calculator.js` — Pure, testable calculation engine (works in browser & Node.js)
- `app.js` — Interactive UI state, sharing, history, and filtering
- `tests/test.mjs` — Unit tests covering every rule type and all 32 offers
