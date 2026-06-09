/** One row in the country breakdown table (Country + Commerce measures). */
export interface CountryCommerceRow {
  country: string;
  totalQuantity: number;
  revenueSharePercent: number;
  visitCount: number;
  avgQuantity: number;
  avgRevenue: number;
  quantityAboveMedian: boolean;
  revenueAboveMedian: boolean;
  visitsAboveMedian: boolean;
  revenueThousands: number;
}
