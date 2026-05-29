/** Round to 2 decimal places for currency display (avoids float drift on fees like Etsy). */
export const roundMoney = (value) => Math.round((Number(value) + Number.EPSILON) * 100) / 100;

export const platformFees = [
  { 
    name: "eBay", 
    feeFunction: (price, shipping) => (price + shipping) * 0.1325,
    formula: "(Price + Shipping) × 13.25%"
  },
  { 
    name: "Amazon", 
    feeFunction: (price, shipping) => price * 0.15 + 1.80,
    formula: "Price × 15% + $1.80"
  },
  { 
    name: "Etsy", 
    feeFunction: (price, shipping) => (price + shipping) * 0.065 + (price + shipping) * 0.03 + 0.25,
    formula: "(Price + Shipping) × 6.5% + (Price + Shipping) × 3% + $0.25"
  },
  { 
    name: "Shopify", 
    feeFunction: (price, shipping) => price * 0.024 + 0.30,
    formula: "Price × 2.4% + $0.30"
  },
  { 
    name: "Facebook", 
    feeFunction: (price, shipping) => (price + shipping) * 0.05,
    formula: "(Price + Shipping) × 5%"
  }
];
