/**
 * Titan Eye+ Offer Master Data (December 2026)
 * Transcribed from the uploaded Excel workbook ("Offer Master" + "Original Offers").
 * To update offers in a future month, edit this array and keep `rule` consistent with calculator.js.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.TITAN_OFFERS = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  const OFFER_CATEGORIES = [
    'House Brand (HB) Offers',
    'International Brand (IB) & Mixed',
    'Sunglass & Frame Combos',
    'Contact Lens Offers',
    'B&G (Kids) Offers',
    'Brand Single Offers'
  ];

  const OFFERS = [
    // --- House Brand (HB) Offers ---
    {
      id: 'hb-bogo-sv',
      name: 'HB BOGO – Single Vision Buy 2',
      category: 'House Brand (HB) Offers',
      firstProductRule: 'HBF + HB SV',
      secondProductRule: 'HBF + HB SV',
      applicableOn: 'HBF & HB SV',
      benefit: 'Lower/Equal Value Frame & Lenses FREE\nPhotofusionX will be 50% off - No Free',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 2)',
      rule: {
        type: 'spectacle_pair',
        p1Label: '1st Spectacle (HBF + HB SV)',
        p2Label: '2nd Spectacle (HBF + HB SV)',
        p1Mode: 'spectacle',
        p2Mode: 'spectacle',
        frameDiscountPct: 100,
        lensDiscountPct: 100,
        showFrameInput: true,
        showTint: true,
        showPhotoFusionX: true,
        photoFusionXRule: 'half_if_pfx',
        photoFusionXLabel: 'PhotofusionX Lens (50% OFF max — No FREE)',
        photoFusionXNote: 'PhotofusionX lens gets 50% OFF instead of FREE.'
      }
    },
    {
      id: 'hb-pal-core-sv',
      name: 'HB PAL (Core) + SV OFFER',
      category: 'House Brand (HB) Offers',
      firstProductRule: 'HBF + HB PAL (Core) Photofusion X offer',
      secondProductRule: 'HBF + HB SV',
      applicableOn: 'HB PAL (Core) + SV OFFER',
      benefit: 'Lower/Equal Value Frame free & Lenses free (if PhotofusionX then it will be 50% off - No Free)',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 3)',
      rule: {
        type: 'spectacle_pair',
        p1Label: '1st Spectacle (HBF + HB PAL Core)',
        p2Label: '2nd Spectacle (HBF + HB SV)',
        p1Mode: 'spectacle',
        p2Mode: 'spectacle',
        frameDiscountPct: 100,
        lensDiscountPct: 100,
        showFrameInput: true,
        showTint: true,
        showPhotoFusionX: true,
        photoFusionXRule: 'half_if_pfx',
        photoFusionXLabel: 'PhotofusionX Lens (50% OFF max — No FREE)',
        photoFusionXNote: 'PhotofusionX lens gets 50% OFF instead of FREE.'
      }
    },
    {
      id: 'hb-pal-premium-sv',
      name: 'HB PAL (Premium) + SV OFFER',
      category: 'House Brand (HB) Offers',
      firstProductRule: 'HBF + HB PAL (Premium) Photofusion X offer',
      secondProductRule: 'HBF + HB SV',
      applicableOn: 'HB PAL (Premium) + SV OFFER',
      benefit: 'Lower/Equal Value Frame free & Lenses or with PhotofusionX will be 50% off - No Free',
      remarks: 'Continuing in Dec 2026 (listed under duplicate name in master row 4)',
      source: 'Offer Master (Row 4)',
      rule: {
        type: 'spectacle_pair',
        p1Label: '1st Spectacle (HBF + HB PAL Premium)',
        p2Label: '2nd Spectacle (HBF + HB SV)',
        p1Mode: 'spectacle',
        p2Mode: 'spectacle',
        frameDiscountPct: 100,
        lensDiscountPct: 100,
        showFrameInput: true,
        showTint: true,
        showPhotoFusionX: true,
        photoFusionXRule: 'half_if_pfx',
        photoFusionXLabel: 'PhotofusionX Lens (50% OFF max — No FREE)',
        photoFusionXNote: 'PhotofusionX lens gets 50% OFF instead of FREE.'
      }
    },
    {
      id: 'hb-pal-premium-single',
      name: 'HB PAL (Premium) SINGLE OFFER',
      category: 'House Brand (HB) Offers',
      firstProductRule: 'HBF / CUST-FRAME + HB PAL (Premium)',
      secondProductRule: 'NOT APPLICABLE',
      applicableOn: 'HBF / CUST-FRAME + HB PAL (Premium)',
      benefit: '15% Discount on Lens only, No discount on frame',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 5)',
      rule: {
        type: 'single_spectacle_lens_pct',
        p1Label: 'Spectacle (HBF / Cust Frame + HB PAL Premium)',
        p1Mode: 'spectacle',
        lensDiscountPct: 15,
        frameDiscountPct: 0,
        showFrameInput: true,
        showTint: true,
        showPhotoFusionX: false
      }
    },
    {
      id: 'hb-bogo-pal-core',
      name: 'HB BOGO – PAL Buy 2 (Core)',
      category: 'House Brand (HB) Offers',
      firstProductRule: 'HBF + HB PAL (Core)',
      secondProductRule: 'HBF + HB PAL (Core)',
      applicableOn: 'HBF & HB PAL (Core)',
      benefit: 'Lower/Equal Value Frame & Lenses FREE\nPhotofusionX, Photocrometic also FREE, No discount on tint charge',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 6)',
      rule: {
        type: 'spectacle_pair',
        p1Label: '1st Spectacle (HBF + HB PAL Core)',
        p2Label: '2nd Spectacle (HBF + HB PAL Core)',
        p1Mode: 'spectacle',
        p2Mode: 'spectacle',
        frameDiscountPct: 100,
        lensDiscountPct: 100,
        showFrameInput: true,
        showTint: true,
        showPhotoFusionX: true,
        photoFusionXRule: 'free_allowed',
        photoFusionXLabel: 'PhotofusionX / Photochromatic (Also FREE)',
        photoFusionXNote: 'PhotofusionX & Photochromatic are also FREE. No discount on tint charge.'
      }
    },
    {
      id: 'hb-bogo-pal-premium',
      name: 'HB BOGO – PAL Buy 2 (Premium)',
      category: 'House Brand (HB) Offers',
      firstProductRule: 'HBF + HB PAL (Premium)',
      secondProductRule: 'HBF + HB PAL (Premium)',
      applicableOn: 'HBF + HB PAL (Premium)',
      benefit: 'Lower/equal value frame FREE + 50% OFF on lower/equal value lenses',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 7)',
      rule: {
        type: 'spectacle_pair',
        p1Label: '1st Spectacle (HBF + HB PAL Premium)',
        p2Label: '2nd Spectacle (HBF + HB PAL Premium)',
        p1Mode: 'spectacle',
        p2Mode: 'spectacle',
        frameDiscountPct: 100,
        lensDiscountPct: 50,
        showFrameInput: true,
        showTint: true,
        showPhotoFusionX: false
      }
    },
    {
      id: 'hb-bogo-pal-prem-core',
      name: 'HB BOGO – PAL Buy 2 (Premium & Core)',
      category: 'House Brand (HB) Offers',
      firstProductRule: 'HBF + HB PAL (Premium)',
      secondProductRule: 'HBF + HB PAL (Core)',
      applicableOn: 'HB PAL (Premium) + HB PAL (Core)',
      benefit: 'Lower/equal value frame FREE + 50% OFF on lower/equal value lenses',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 8)',
      rule: {
        type: 'spectacle_pair',
        p1Label: '1st Spectacle (HBF + HB PAL Premium)',
        p2Label: '2nd Spectacle (HBF + HB PAL Core)',
        p1Mode: 'spectacle',
        p2Mode: 'spectacle',
        frameDiscountPct: 100,
        lensDiscountPct: 50,
        showFrameInput: true,
        showTint: true,
        showPhotoFusionX: false
      }
    },
    {
      id: 'hb-bifocal-buy-2',
      name: 'HB Bifocal Buy 2',
      category: 'House Brand (HB) Offers',
      firstProductRule: 'HBF + HB Bifocal',
      secondProductRule: 'HBF + HB Bifocal',
      applicableOn: 'HBF + HB Lenses',
      benefit: 'Lower/equal value frame FREE + 50% OFF on lower/equal value lenses',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 9)',
      rule: {
        type: 'spectacle_pair',
        p1Label: '1st Spectacle (HBF + HB Bifocal)',
        p2Label: '2nd Spectacle (HBF + HB Bifocal)',
        p1Mode: 'spectacle',
        p2Mode: 'spectacle',
        frameDiscountPct: 100,
        lensDiscountPct: 50,
        showFrameInput: true,
        showTint: true,
        showPhotoFusionX: false
      }
    },
    {
      id: 'hb-pal-bifocal',
      name: 'HB PAL + HB Bifocal',
      category: 'House Brand (HB) Offers',
      firstProductRule: 'HBF + HB PAL',
      secondProductRule: 'HBF + HB Bifocal',
      applicableOn: 'HB PAL + HB Bifocal',
      benefit: 'Lower/equal value frame FREE + 50% OFF on lower/equal value lenses',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 10)',
      rule: {
        type: 'spectacle_pair',
        p1Label: '1st Spectacle (HBF + HB PAL)',
        p2Label: '2nd Spectacle (HBF + HB Bifocal)',
        p1Mode: 'spectacle',
        p2Mode: 'spectacle',
        frameDiscountPct: 100,
        lensDiscountPct: 50,
        showFrameInput: true,
        showTint: true,
        showPhotoFusionX: false
      }
    },
    {
      id: 'hb-sv-bifocal',
      name: 'HB SV + HB Bifocal',
      category: 'House Brand (HB) Offers',
      firstProductRule: 'HBF + HB SV',
      secondProductRule: 'HBF + HB Bifocal',
      applicableOn: 'HB SV + HB Bifocal',
      benefit: 'Lower/equal value frame FREE + 50% OFF on lower/equal value lenses',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 11)',
      rule: {
        type: 'spectacle_pair',
        p1Label: '1st Spectacle (HBF + HB SV)',
        p2Label: '2nd Spectacle (HBF + HB Bifocal)',
        p1Mode: 'spectacle',
        p2Mode: 'spectacle',
        frameDiscountPct: 100,
        lensDiscountPct: 50,
        showFrameInput: true,
        showTint: true,
        showPhotoFusionX: false
      }
    },

    // --- International Brand (IB) & Mixed ---
    {
      id: 'ib-buy-2-complete',
      name: 'IB - Buy 2 Complete Spectacle',
      category: 'International Brand (IB) & Mixed',
      firstProductRule: 'IBF + IB SV or PAL',
      secondProductRule: 'IBF + IB SV or PAL',
      applicableOn: 'IBF + IBL',
      benefit: '50% OFF on lower/equal value frame and lenses',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 12)',
      rule: {
        type: 'spectacle_pair',
        p1Label: '1st Spectacle (IBF + IB SV/PAL)',
        p2Label: '2nd Spectacle (IBF + IB SV/PAL)',
        p1Mode: 'spectacle',
        p2Mode: 'spectacle',
        frameDiscountPct: 50,
        lensDiscountPct: 50,
        showFrameInput: true,
        showTint: true,
        showPhotoFusionX: false
      }
    },
    {
      id: 'ib-lenses-buy-2',
      name: 'IB Lenses Buy 2 Pairs',
      category: 'International Brand (IB) & Mixed',
      firstProductRule: 'Cust Frame + IBL [ SV or PAL ]',
      secondProductRule: 'Cust Frame + IBL [ SV or PAL ]',
      applicableOn: 'IBL',
      benefit: '50% OFF on lower/equal value lenses',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 13)',
      rule: {
        type: 'spectacle_pair',
        p1Label: '1st Pair (Cust Frame + IB Lens)',
        p2Label: '2nd Pair (Cust Frame + IB Lens)',
        p1Mode: 'spectacle',
        p2Mode: 'spectacle',
        frameDiscountPct: 0,
        lensDiscountPct: 50,
        showFrameInput: false,
        showTint: true,
        showPhotoFusionX: false
      }
    },
    {
      id: 'hbf-ibl-ibf-hbl',
      name: 'HBF + IBL / IBF + HBL',
      category: 'International Brand (IB) & Mixed',
      firstProductRule: 'HBF + IBL - SV / PAL',
      secondProductRule: 'IBF + HBL - SV, Bifocal or PAL',
      applicableOn: 'Mixed HB & IB Combos',
      benefit: '50% OFF on lower value frame and lenses',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 14)',
      rule: {
        type: 'spectacle_pair',
        p1Label: '1st Spectacle (HBF + IBL)',
        p2Label: '2nd Spectacle (IBF + HBL)',
        p1Mode: 'spectacle',
        p2Mode: 'spectacle',
        frameDiscountPct: 50,
        lensDiscountPct: 50,
        showFrameInput: true,
        showTint: true,
        showPhotoFusionX: false
      }
    },
    {
      id: 'hb-spec-ib-spec',
      name: 'HB Spectacle + IB Spectacle',
      category: 'International Brand (IB) & Mixed',
      firstProductRule: 'HBF + HBL / IBL',
      secondProductRule: 'IBF + IBL / HBL',
      applicableOn: 'HB + IB Spectacle',
      benefit: '50% OFF on lower value frame and lenses',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 15)',
      rule: {
        type: 'spectacle_pair',
        p1Label: '1st Spectacle (HBF + HBL/IBL)',
        p2Label: '2nd Spectacle (IBF + IBL/HBL)',
        p1Mode: 'spectacle',
        p2Mode: 'spectacle',
        frameDiscountPct: 50,
        lensDiscountPct: 50,
        showFrameInput: true,
        showTint: true,
        showPhotoFusionX: false
      }
    },

    // --- Sunglass & Frame Combos ---
    {
      id: 'hb-spec-hb-sg',
      name: 'HB Spectacle + HB SG',
      category: 'Sunglass & Frame Combos',
      firstProductRule: 'HBF + HB SV, Bifocal or PAL',
      secondProductRule: 'HB SG - Direct Sale',
      applicableOn: 'HB Spectacle + HB SG',
      benefit: '50% OFF on lower value product',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 16)',
      rule: {
        type: 'two_products_total_pct',
        p1Label: '1st Product – HB Spectacle',
        p2Label: '2nd Product – HB Sunglass',
        p1Mode: 'spectacle',
        p2Mode: 'single',
        p2PriceLabel: 'HB Sunglass Value',
        productDiscountPct: 50,
        showTint: true
      }
    },
    {
      id: 'ibf-ib-sg',
      name: 'IBF + IB SG',
      category: 'Sunglass & Frame Combos',
      firstProductRule: '1 IBF + 1 IB SG - Direct Sale',
      secondProductRule: 'IB SG - Direct Sale',
      applicableOn: 'IBF + IB SG',
      benefit: '50% OFF on lower/equal value frame/sunglass',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 17)',
      rule: {
        type: 'two_products_total_pct',
        p1Label: '1st Product – IB Frame',
        p2Label: '2nd Product – IB Sunglass',
        p1Mode: 'single',
        p2Mode: 'single',
        p1PriceLabel: 'IB Frame Value',
        p2PriceLabel: 'IB Sunglass Value',
        productDiscountPct: 50
      }
    },
    {
      id: 'hb-spec-ib-sg',
      name: 'HB Spectacle + IB SG',
      category: 'Sunglass & Frame Combos',
      firstProductRule: 'HBF + HBL - SV / Bifocal / PAL',
      secondProductRule: 'IB SG',
      applicableOn: 'HB Spectacle + IB SG',
      benefit: '50% OFF on lower value product',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 18)',
      rule: {
        type: 'two_products_total_pct',
        p1Label: '1st Product – HB Spectacle',
        p2Label: '2nd Product – IB Sunglass',
        p1Mode: 'spectacle',
        p2Mode: 'single',
        p2PriceLabel: 'IB Sunglass Value',
        productDiscountPct: 50,
        showTint: true
      }
    },
    {
      id: 'ib-spec-hb-sg',
      name: 'IB Spectacle + HB SG',
      category: 'Sunglass & Frame Combos',
      firstProductRule: 'IBF + IB SV / PAL',
      secondProductRule: 'HB SG',
      applicableOn: 'IB Spectacle + HB SG',
      benefit: '50% OFF on lower value product',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 19)',
      rule: {
        type: 'two_products_total_pct',
        p1Label: '1st Product – IB Spectacle',
        p2Label: '2nd Product – HB Sunglass',
        p1Mode: 'spectacle',
        p2Mode: 'single',
        p2PriceLabel: 'HB Sunglass Value',
        productDiscountPct: 50,
        showTint: true
      }
    },
    {
      id: 'ib-spec-ib-sg',
      name: 'IB Spectacle + IB SG',
      category: 'Sunglass & Frame Combos',
      firstProductRule: 'IBF + IB SV / PAL',
      secondProductRule: 'IB SG',
      applicableOn: 'IB Spectacle + IB SG',
      benefit: '50% OFF on lower value product',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 20)',
      rule: {
        type: 'two_products_total_pct',
        p1Label: '1st Product – IB Spectacle',
        p2Label: '2nd Product – IB Sunglass',
        p1Mode: 'spectacle',
        p2Mode: 'single',
        p2PriceLabel: 'IB Sunglass Value',
        productDiscountPct: 50,
        showTint: true
      }
    },
    {
      id: 'hb-sg-buy-2',
      name: 'HB SG Buy 2',
      category: 'Sunglass & Frame Combos',
      firstProductRule: '2 HB SG - Direct Sale',
      secondProductRule: 'HB SG - Direct Sale',
      applicableOn: 'HB SG + HB SG',
      benefit: '50% OFF on lower/equal value sunglass',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 28)',
      rule: {
        type: 'two_products_total_pct',
        p1Label: '1st HB Sunglass',
        p2Label: '2nd HB Sunglass',
        p1Mode: 'single',
        p2Mode: 'single',
        p1PriceLabel: '1st Sunglass Value',
        p2PriceLabel: '2nd Sunglass Value',
        productDiscountPct: 50
      }
    },
    {
      id: 'ib-sg-buy-2',
      name: 'IB SG Buy 2',
      category: 'Sunglass & Frame Combos',
      firstProductRule: '2 IB SG - Direct Sale',
      secondProductRule: 'IB SG - Direct Sale',
      applicableOn: 'IB SG + IB SG',
      benefit: '50% OFF on lower/equal value sunglass',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 29)',
      rule: {
        type: 'two_products_total_pct',
        p1Label: '1st IB Sunglass',
        p2Label: '2nd IB Sunglass',
        p1Mode: 'single',
        p2Mode: 'single',
        p1PriceLabel: '1st Sunglass Value',
        p2PriceLabel: '2nd Sunglass Value',
        productDiscountPct: 50
      }
    },
    {
      id: 'ibf-buy-2',
      name: 'IBF Buy 2',
      category: 'Sunglass & Frame Combos',
      firstProductRule: '2 IBF - Direct Sale',
      secondProductRule: 'IBF - Direct Sale',
      applicableOn: 'IBF + IBF',
      benefit: '50% OFF on lower/equal value frame',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 30)',
      rule: {
        type: 'two_products_total_pct',
        p1Label: '1st IB Frame',
        p2Label: '2nd IB Frame',
        p1Mode: 'single',
        p2Mode: 'single',
        p1PriceLabel: '1st Frame Value',
        p2PriceLabel: '2nd Frame Value',
        productDiscountPct: 50
      }
    },
    {
      id: 'hb-sg-ib-sg',
      name: 'HB SG + IB SG',
      category: 'Sunglass & Frame Combos',
      firstProductRule: 'HB SG - Direct Sale',
      secondProductRule: 'IB SG - Direct Sale',
      applicableOn: 'HB SG + IB SG',
      benefit: '50% OFF on lower value Sg',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 31)',
      rule: {
        type: 'two_products_total_pct',
        p1Label: '1st Product – HB Sunglass',
        p2Label: '2nd Product – IB Sunglass',
        p1Mode: 'single',
        p2Mode: 'single',
        p1PriceLabel: 'HB Sunglass Value',
        p2PriceLabel: 'IB Sunglass Value',
        productDiscountPct: 50
      }
    },

    // --- Contact Lens Offers ---
    {
      id: 'cl-offer',
      name: 'Contact Lens Offer',
      category: 'Contact Lens Offers',
      firstProductRule: 'Buy 6 Months Pack',
      secondProductRule: 'Next 6 Months Pack',
      applicableOn: '6-Month CL Supply',
      benefit: 'Buy 6 months supply and get 50% OFF on next 6 months supply',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 21)',
      rule: {
        type: 'two_products_total_pct',
        p1Label: '1st 6-Month Contact Lens Pack',
        p2Label: '2nd 6-Month Contact Lens Pack',
        p1Mode: 'single',
        p2Mode: 'single',
        p1PriceLabel: '1st Pack Value',
        p2PriceLabel: '2nd Pack Value',
        productDiscountPct: 50
      }
    },
    {
      id: 'cl-hb-ib-sg',
      name: 'CL + HB/IB SG',
      category: 'Contact Lens Offers',
      firstProductRule: 'CL Lens with 6 Months Pack',
      secondProductRule: 'HB / IB SG',
      applicableOn: '6-Month CL Supply + Sunglass',
      benefit: '50% OFF on lower value sunglass or CL',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 22)',
      rule: {
        type: 'two_products_total_pct',
        p1Label: '1st Product – CL 6-Month Pack',
        p2Label: '2nd Product – HB/IB Sunglass',
        p1Mode: 'single',
        p2Mode: 'single',
        p1PriceLabel: 'CL Pack Value',
        p2PriceLabel: 'Sunglass Value',
        productDiscountPct: 50
      }
    },
    {
      id: 'cl-spectacle',
      name: 'CL + Spectacle (HB/IB)',
      category: 'Contact Lens Offers',
      firstProductRule: 'Contact Lens 6 Months Pack',
      secondProductRule: 'HB or IB Spectacle',
      applicableOn: 'CL 6Months pack + Spectacle',
      benefit: '50% OFF on lower value product',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 23)',
      rule: {
        type: 'two_products_total_pct',
        p1Label: '1st Product – CL 6-Month Pack',
        p2Label: '2nd Product – HB/IB Spectacle',
        p1Mode: 'single',
        p2Mode: 'spectacle',
        p1PriceLabel: 'CL Pack Value',
        productDiscountPct: 50,
        showTint: true
      }
    },

    // --- B&G (Kids) Offers ---
    {
      id: 'bg-buy-2',
      name: 'B&G Buy 2',
      category: 'B&G (Kids) Offers',
      firstProductRule: 'B&G Frame + HB SV start with Blue Tech',
      secondProductRule: 'B&G Frame + HB SV start with Blue Tech',
      applicableOn: 'B&G + HB SV Blue Tech',
      benefit: 'Lower/equal value frame FREE + lower/equal value lenses FREE',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 24)',
      rule: {
        type: 'spectacle_pair',
        p1Label: '1st Spectacle (B&G + HB SV Blue Tech)',
        p2Label: '2nd Spectacle (B&G + HB SV Blue Tech)',
        p1Mode: 'spectacle',
        p2Mode: 'spectacle',
        frameDiscountPct: 100,
        lensDiscountPct: 100,
        showFrameInput: true,
        showTint: true,
        showPhotoFusionX: false
      }
    },
    {
      id: 'bg-combinations',
      name: 'B&G Combinations (B&G + HB SV)',
      category: 'B&G (Kids) Offers',
      firstProductRule: 'B&G Frame + HB SV Blue Tech Lenses',
      secondProductRule: 'HB SV Spectacle',
      applicableOn: 'B&G + HB SV',
      benefit: 'Lower Value Frame FREE & Lower Value Lens FREE',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 25)',
      rule: {
        type: 'spectacle_pair',
        p1Label: '1st Spectacle (B&G + HB SV Blue Tech)',
        p2Label: '2nd Spectacle (HB SV Spectacle)',
        p1Mode: 'spectacle',
        p2Mode: 'spectacle',
        frameDiscountPct: 100,
        lensDiscountPct: 100,
        showFrameInput: true,
        showTint: true,
        showPhotoFusionX: false
      }
    },
    {
      id: 'bg-bf-pal',
      name: 'B&G + BF & PAL',
      category: 'B&G (Kids) Offers',
      firstProductRule: 'B&G Frame + HB SV Blue Tech Lenses',
      secondProductRule: 'HB Bifocal / Progressive Lenses',
      applicableOn: 'B&G + HB Bifocal/PAL',
      benefit: 'Lower Value Frame FREE & 50% OFF on lower value lenses',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 26)',
      rule: {
        type: 'spectacle_pair',
        p1Label: '1st Spectacle (B&G + HB SV Blue Tech)',
        p2Label: '2nd Spectacle (HB Bifocal / PAL)',
        p1Mode: 'spectacle',
        p2Mode: 'spectacle',
        frameDiscountPct: 100,
        lensDiscountPct: 50,
        showFrameInput: true,
        showTint: true,
        showPhotoFusionX: false
      }
    },
    {
      id: 'bg-ib-spectacle',
      name: 'B&G + IB SPECTACLE',
      category: 'B&G (Kids) Offers',
      firstProductRule: 'B&G Frame + HB SV Blue Tech Lenses',
      secondProductRule: 'IB Spectacle',
      applicableOn: 'B&G + IB Spectacle',
      benefit: '50% OFF on lower/equal value frame and lenses',
      remarks: 'Continuing in Dec 2026',
      source: 'Offer Master (Row 27)',
      rule: {
        type: 'spectacle_pair',
        p1Label: '1st Spectacle (B&G + HB SV Blue Tech)',
        p2Label: '2nd Spectacle (IB Spectacle)',
        p1Mode: 'spectacle',
        p2Mode: 'spectacle',
        frameDiscountPct: 50,
        lensDiscountPct: 50,
        showFrameInput: true,
        showTint: true,
        showPhotoFusionX: false
      }
    },

    // --- Brand Single Offers (from Original Offers sheet) ---
    {
      id: 'zefr-offer',
      name: 'Zefr Offer',
      category: 'Brand Single Offers',
      firstProductRule: '25% off on Single Frame / Product',
      secondProductRule: 'NOT APPLICABLE',
      applicableOn: 'Zefr Products',
      benefit: 'Flat 25% OFF on single purchase',
      remarks: 'Continuing in Dec 2026',
      source: 'Original Offers (Row 27)',
      rule: {
        type: 'single_product_pct',
        p1Label: 'Zefr Frame / Product',
        p1Mode: 'single',
        p1PriceLabel: 'Zefr Product Value',
        productDiscountPct: 25
      }
    },
    {
      id: 'aristo-offer',
      name: 'Aristo Offer',
      category: 'Brand Single Offers',
      firstProductRule: 'Flat 20% off on Aristo Product',
      secondProductRule: 'NOT APPLICABLE',
      applicableOn: 'Aristo Products',
      benefit: 'Flat 20% OFF',
      remarks: 'Continuing in Dec 2026',
      source: 'Original Offers (Row 28)',
      rule: {
        type: 'single_product_pct',
        p1Label: 'Aristo Product',
        p1Mode: 'single',
        p1PriceLabel: 'Aristo Product Value',
        productDiscountPct: 20
      }
    }
  ];

  return { OFFER_CATEGORIES, OFFERS };
});
