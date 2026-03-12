export interface CustomerRow {
  customerid: string;
  lastname: string;
  firstname: string;
  areacode: string;
  area: string;
  birthday: string;
  age: string;
  sex: string;
  totalprice: string;
  lastorderdate: string;
}

export interface AreaCount {
  area: string;
  count: number;
}

export interface AgeBucket {
  label: string;
  count: number;
}

export interface SexCount {
  male: number;
  female: number;
}

export interface PriceBucket {
  label: string;
  count: number;
}

export interface YearCount {
  year: string;
  count: number;
}

export interface DashboardData {
  totalCustomers: number;
  totalRevenue: number;
  avgPrice: number;
  areaCount: number;
  areaTop: AreaCount[];
  ageBuckets: AgeBucket[];
  sexCount: SexCount;
  priceBuckets: PriceBucket[];
  lastOrderByYear: YearCount[];
}
