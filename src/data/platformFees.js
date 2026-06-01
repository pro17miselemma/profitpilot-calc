/** Round to 2 decimal places for currency display (avoids float drift). */
export const roundMoney = (value) => Math.round((Number(value) + Number.EPSILON) * 100) / 100;

/**
 * Platform fee definitions.
 *
 * Variables:
 *   S = Selling Price (item price collected from buyer)
 *   H = Shipping Cost (amount collected from buyer = amount paid for label)
 *   C = Product Cost
 *
 * Each platform exposes:
 *   feeFunction(S, H, options)  → fee amount only
 *   profitFunction(S, H, C, options) → net profit
 *   formula  → human-readable formula string
 *   defaultOptions → default values for configurable variables
 *   optionDefs → array of UI control definitions
 */
export const platformFees = [
  {
    name: 'Amazon',
    /** Amazon Individual Plan: fee = ((S+H) × referralPct) + $0.99 per-item fee */
    feeFunction: (S, H, options = {}) => {
      const referralPct = (options.referralPct ?? 15) / 100;
      return roundMoney((S + H) * referralPct + 0.99);
    },
    /** Profit = (S+H) − [((S+H)×Referral%) + 0.99] − C − H */
    profitFunction: (S, H, C, options = {}) => {
      const referralPct = (options.referralPct ?? 15) / 100;
      const fee = roundMoney((S + H) * referralPct + 0.99);
      return roundMoney((S + H) - fee - C - H);
    },
    formula: '(S+H) − [((S+H)×Referral%) + $0.99] − C − H',
    defaultOptions: { referralPct: 15 },
    optionDefs: [
      {
        key: 'referralPct',
        label: 'Referral Fee %',
        type: 'number',
        min: 5,
        max: 45,
        step: 0.5,
        suffix: '%',
        hint: 'Varies by category (typically 15%). Amazon charges on total sale including shipping.',
      },
    ],
    note: null,
  },

  {
    name: 'eBay',
    /**
     * eBay Final Value Fee = (S+H) × rate% + $0.40 per-order fee.
     * Rate varies by category.
     */
    feeFunction: (S, H, options = {}) => {
      const ratePct = (options.ratePct ?? 13.6) / 100;
      return roundMoney((S + H) * ratePct + 0.40);
    },
    /** Profit = (S+H) − [((S+H)×13.6%) + $0.40] − C − H */
    profitFunction: (S, H, C, options = {}) => {
      const ratePct = (options.ratePct ?? 13.6) / 100;
      const fee = roundMoney((S + H) * ratePct + 0.40);
      return roundMoney((S + H) - fee - C - H);
    },
    formula: '(S+H) − [((S+H)×Rate%) + $0.40] − C − H',
    defaultOptions: { ratePct: 13.6 },
    optionDefs: [
      {
        key: 'ratePct',
        label: 'Category Rate',
        type: 'select',
        choices: [
          { label: 'Most Categories — 13.6%', value: 13.6 },
          { label: 'Books / DVDs / Music / Video Games — 14.6%', value: 14.6 },
          { label: 'Books / Movies / Music / Video Games (media) — 15%', value: 15 },
          { label: 'Athletic Shoes > $100 — 8%', value: 8 },
          { label: 'Guitars & Basses — 6.35%', value: 6.35 },
        ],
        hint: 'eBay Final Value Fee rate depends on product category.',
      },
    ],
    note: null,
  },

  {
    name: 'Etsy',
    /**
     * Etsy fees:
     *   Transaction fee:          (S+H) × 6.5%
     *   Payment processing fee:   (S+H) × 3% + $0.25
     *   Listing fee:              $0.20
     *   Offsite Ads (optional):   (S+H) × 12% or 15%
     */
    feeFunction: (S, H, options = {}) => {
      const total = S + H;
      const transactionFee = total * 0.065;
      const paymentFee = total * 0.03 + 0.25;
      const listingFee = 0.20;
      const offsiteAdsPct = options.offsiteAdsPct ?? 0;
      const offsiteAdsFee = total * (offsiteAdsPct / 100);
      return roundMoney(transactionFee + paymentFee + listingFee + offsiteAdsFee);
    },
    /**
     * Profit = (S+H) − [(S+H)×6.5%] − [((S+H)×3%)+$0.25] − $0.20 − [OffsiteAds] − C − H
     * Simplified (no offsite ads): (S+H)×90.5% − $0.45 − C − H
     */
    profitFunction: (S, H, C, options = {}) => {
      const total = S + H;
      const transactionFee = total * 0.065;
      const paymentFee = total * 0.03 + 0.25;
      const listingFee = 0.20;
      const offsiteAdsPct = options.offsiteAdsPct ?? 0;
      const offsiteAdsFee = total * (offsiteAdsPct / 100);
      const fee = roundMoney(transactionFee + paymentFee + listingFee + offsiteAdsFee);
      return roundMoney(total - fee - C - H);
    },
    formula: '(S+H) − [(S+H)×6.5%] − [(S+H)×3%+$0.25] − $0.20 − C − H',
    defaultOptions: { offsiteAdsPct: 0 },
    optionDefs: [
      {
        key: 'offsiteAdsPct',
        label: 'Offsite Ads Fee',
        type: 'select',
        choices: [
          { label: 'No Offsite Ads — 0%', value: 0 },
          { label: 'Offsite Ads (> $10k/yr sales) — 12%', value: 12 },
          { label: 'Offsite Ads (< $10k/yr sales) — 15%', value: 15 },
        ],
        hint: 'Etsy Offsite Ads adds 12% or 15% of total sale if your item sold through an ad.',
      },
    ],
    note: null,
  },

  {
    name: 'Facebook',
    /**
     * Facebook Marketplace selling fee: 10% of (S+H), minimum $0.80.
     */
    feeFunction: (S, H, options = {}) => {
      const raw = (S + H) * 0.10;
      return roundMoney(Math.max(raw, 0.80));
    },
    /** Profit = (S+H) − [(S+H)×10%] − C − H  (min fee $0.80) */
    profitFunction: (S, H, C, options = {}) => {
      const raw = (S + H) * 0.10;
      const fee = roundMoney(Math.max(raw, 0.80));
      return roundMoney((S + H) - fee - C - H);
    },
    formula: '(S+H) − [max((S+H)×10%, $0.80)] − C − H',
    defaultOptions: {},
    optionDefs: [],
    note: 'Minimum selling fee of $0.80 applies regardless of order total.',
  },

  {
    name: 'Shopify',
    /**
     * Shopify Basic Plan (Shopify Payments):
     *   Credit card rate: (S+H) × 2.9% + $0.30
     *   No additional transaction fee when using Shopify Payments.
     *   If 3rd-party payment provider: add 2% of (S+H).
     *   Monthly subscription: $39/mo (not per-unit, shown as a note).
     */
    feeFunction: (S, H, options = {}) => {
      const total = S + H;
      const ccFee = total * 0.029 + 0.30;
      const thirdPartyFee = options.thirdPartyPayment ? total * 0.02 : 0;
      return roundMoney(ccFee + thirdPartyFee);
    },
    /** Profit = (S+H) − [((S+H)×2.9%)+$0.30] − C − H  (+2% if 3rd-party) */
    profitFunction: (S, H, C, options = {}) => {
      const total = S + H;
      const ccFee = total * 0.029 + 0.30;
      const thirdPartyFee = options.thirdPartyPayment ? total * 0.02 : 0;
      const fee = roundMoney(ccFee + thirdPartyFee);
      return roundMoney(total - fee - C - H);
    },
    formula: '(S+H) − [((S+H)×2.9%)+$0.30] − C − H',
    defaultOptions: { thirdPartyPayment: false },
    optionDefs: [
      {
        key: 'thirdPartyPayment',
        label: '3rd-Party Payment Provider',
        type: 'toggle',
        hint: 'Using a 3rd-party payment provider adds a 2% transaction fee on top of processing fees.',
      },
    ],
    note: 'Monthly subscription ($39/mo for Basic plan) is a fixed cost not included in per-unit profit.',
  },
];
