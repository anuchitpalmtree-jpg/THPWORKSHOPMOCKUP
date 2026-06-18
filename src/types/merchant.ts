export type AppView = "home" | "rfm" | "loyalty" | "subscription";

export type SegmentTone = "good" | "loyal" | "away" | "new" | "sleep";

export type RfmSegment = {
  id: SegmentTone;
  name: string;
  count: number;
  action: string;
};

export type CustomerRecord = {
  nickname: string;
  province: string;
  lastOrder: string;
  frequency: number;
  totalValue: number;
  segment: SegmentTone;
  segmentLabel: string;
};

export type OpportunityProvince = {
  province: string;
  signal: string;
};

export type ShipmentMonth = {
  month: string;
  parcels: number;
};

export type SubscriptionMember = {
  id: string;
  customerName: string;
  product: string;
  frequency: "รายสัปดาห์" | "ทุก 2 สัปดาห์" | "รายเดือน";
  nextShipment: string;
  status: "พร้อมส่ง" | "ใกล้ถึงรอบ";
  monthlyPrice: number;
};

export type Benefit = {
  icon: string;
  title: string;
  description: string;
};

export type MerchantSnapshot = {
  shopName: string;
  ownerName: string;
  channels: string[];
  totalCustomers: number;
  repeatCustomers: number;
  subscriptionMembers: number;
  monthlyRecurringRevenue: number;
  repeatRate: number;
  loyalCustomerBase: number;
  captiveValue: number;
  churnRiskCount: number;
  stickinessScore: number;
  shipments: ShipmentMonth[];
  rfmSegments: RfmSegment[];
  opportunities: OpportunityProvince[];
  customers: CustomerRecord[];
  benefits: Benefit[];
  subscriptionMembersList: SubscriptionMember[];
};
