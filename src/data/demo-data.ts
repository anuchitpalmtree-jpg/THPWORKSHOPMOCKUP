import type { MerchantSnapshot } from "@/types/merchant";

export const merchantDemoData: MerchantSnapshot = {
  shopName: "สวนป้าแดง",
  ownerName: "ป้าแดง",
  channels: ["Facebook", "LINE", "Shopee", "Lazada"],
  totalCustomers: 645,
  repeatCustomers: 124,
  subscriptionMembers: 58,
  monthlyRecurringRevenue: 86400,
  repeatRate: 68,
  loyalCustomerBase: 320,
  captiveValue: 1920000,
  churnRiskCount: 41,
  stickinessScore: 74,
  shipments: [
    { month: "ม.ค.", parcels: 238 },
    { month: "ก.พ.", parcels: 276 },
    { month: "มี.ค.", parcels: 314 },
    { month: "เม.ย.", parcels: 291 },
    { month: "พ.ค.", parcels: 371 },
    { month: "มิ.ย.", parcels: 433 }
  ],
  rfmSegments: [
    { id: "good", name: "ลูกค้าประจำ/ขาช้อป", count: 124, action: "ส่งโปรมะม่วงสดรอบใหม่ก่อนใคร" },
    { id: "loyal", name: "ลูกค้าภักดี", count: 210, action: "ชวนสะสมแต้มและรีวิวร้าน" },
    { id: "away", name: "เริ่มห่างหาย", count: 86, action: "ส่งโค้ดส่วนลดชวนกลับ" },
    { id: "new", name: "ลูกค้าใหม่", count: 152, action: "ทักขอบคุณและแนะนำแพ็กสมาชิก" },
    { id: "sleep", name: "ลูกค้าหลับ", count: 73, action: "ลองของฝากไซซ์เล็กปลุกความสนใจ" }
  ],
  opportunities: [
    { province: "อุดรธานี", signal: "ดีมานด์ของฝากอีสานโต +22%" },
    { province: "สุราษฎร์ธานี", signal: "ลูกค้าชอบมะม่วงอบแห้งแพ็กคู่" },
    { province: "นครศรีธรรมราช", signal: "เส้นทางพัสดุขนม/ของฝากหนาแน่น" }
  ],
  customers: [
    { nickname: "คุณแอน", province: "กรุงเทพฯ", lastOrder: "2 วันก่อน", frequency: 18, totalValue: 24800, segment: "good", segmentLabel: "ขาช้อป" },
    { nickname: "พี่ต้อม", province: "ชลบุรี", lastOrder: "5 วันก่อน", frequency: 14, totalValue: 19200, segment: "loyal", segmentLabel: "ภักดี" },
    { nickname: "น้องมายด์", province: "เชียงใหม่", lastOrder: "33 วันก่อน", frequency: 6, totalValue: 7450, segment: "away", segmentLabel: "เริ่มห่าง" },
    { nickname: "คุณปุ้ม", province: "นนทบุรี", lastOrder: "1 วันก่อน", frequency: 2, totalValue: 2150, segment: "new", segmentLabel: "ลูกค้าใหม่" },
    { nickname: "คุณเล็ก", province: "ขอนแก่น", lastOrder: "91 วันก่อน", frequency: 3, totalValue: 3800, segment: "sleep", segmentLabel: "ลูกค้าหลับ" },
    { nickname: "แม่ก้อย", province: "ระยอง", lastOrder: "8 วันก่อน", frequency: 11, totalValue: 14600, segment: "loyal", segmentLabel: "ภักดี" }
  ],
  benefits: [
    {
      icon: "🔎",
      title: "Insight ลูกค้าเฉพาะร้าน",
      description: "รู้ว่าใครชอบมะม่วงสด ใครชอบของฝาก ใครควรทักซ้ำ"
    },
    {
      icon: "📦",
      title: "แนะนำเติมสต๊อกอัตโนมัติ",
      description: "ดูจากรอบส่งและพื้นที่ที่กำลังซื้อเพิ่ม ช่วยไม่ให้ของขาด"
    },
    {
      icon: "🎁",
      title: "แต้มสะสมในเครือข่าย",
      description: "ลูกค้ารู้สึกคุ้ม ร้านผูกความสัมพันธ์ได้โดยไม่ต้องทำระบบเอง"
    }
  ],
  subscriptionMembersList: [
    { id: "sub-001", customerName: "คุณแอน", product: "มะม่วงอบแห้ง 2 ถุง/เดือน", frequency: "รายเดือน", nextShipment: "25 มิ.ย.", status: "พร้อมส่ง", monthlyPrice: 1290 },
    { id: "sub-002", customerName: "พี่ต้อม", product: "มะม่วงน้ำดอกไม้ 5 กก.", frequency: "รายสัปดาห์", nextShipment: "22 มิ.ย.", status: "ใกล้ถึงรอบ", monthlyPrice: 2200 },
    { id: "sub-003", customerName: "แม่ก้อย", product: "ของฝากรวม 1 กล่อง", frequency: "รายเดือน", nextShipment: "28 มิ.ย.", status: "พร้อมส่ง", monthlyPrice: 1590 },
    { id: "sub-004", customerName: "คุณปุ้ม", product: "มะม่วงอบแห้ง 4 ถุง/เดือน", frequency: "รายเดือน", nextShipment: "30 มิ.ย.", status: "พร้อมส่ง", monthlyPrice: 1490 },
    { id: "sub-005", customerName: "น้องมายด์", product: "มะม่วงสด + น้ำปลาหวาน", frequency: "ทุก 2 สัปดาห์", nextShipment: "24 มิ.ย.", status: "ใกล้ถึงรอบ", monthlyPrice: 980 },
    { id: "sub-006", customerName: "บริษัทบ้านขนม", product: "มะม่วงอบแห้ง 12 ถุง/เดือน", frequency: "รายเดือน", nextShipment: "1 ก.ค.", status: "พร้อมส่ง", monthlyPrice: 4200 }
  ]
};
