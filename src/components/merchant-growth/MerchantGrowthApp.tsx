"use client";

import { Dialog } from "@base-ui/react/dialog";
import { FormEvent, useMemo, useState } from "react";
import type { AppView, MerchantSnapshot, SubscriptionMember } from "@/types/merchant";
import { barHeight, forecastMrrSteps, projectedMemberCount, projectedMrr } from "@/lib/calculations";
import { formatBaht, formatCompactBaht } from "@/lib/format";
import { canEditSubscriptions, defaultPermissionMode } from "@/lib/permissions";

const navItems: Array<{ view: AppView; icon: string; label: string }> = [
  { view: "home", icon: "🏠", label: "หน้าหลัก" },
  { view: "rfm", icon: "👥", label: "ลูกค้าของฉัน" },
  { view: "loyalty", icon: "⭐", label: "ฐานลูกค้า" },
  { view: "subscription", icon: "🔁", label: "ส่งตามรอบ" }
];

const nextShipmentDate = "25 มิ.ย. 2569";
const baseVisibleMembers = 6;

type PlanFormState = {
  packageName: string;
  product: string;
  frequency: SubscriptionMember["frequency"];
  price: string;
};

const defaultPlanForm: PlanFormState = {
  packageName: "กล่องมะม่วงอบแห้งครอบครัว",
  product: "มะม่วงอบแห้ง 4 ถุง/เดือน",
  frequency: "รายเดือน",
  price: "1490"
};

export function MerchantGrowthApp({ initialData }: { initialData: MerchantSnapshot }) {
  const [activeView, setActiveView] = useState<AppView>("home");
  const [members, setMembers] = useState(initialData.subscriptionMembersList);
  const [isPlanOpen, setIsPlanOpen] = useState(false);
  const [planForm, setPlanForm] = useState<PlanFormState>(defaultPlanForm);

  const canEdit = canEditSubscriptions(defaultPermissionMode);
  const memberCount = projectedMemberCount(initialData.subscriptionMembers, members.length, baseVisibleMembers);
  const mrr = projectedMrr(initialData.monthlyRecurringRevenue, members, baseVisibleMembers);
  const forecast = useMemo(() => forecastMrrSteps(initialData.monthlyRecurringRevenue), [initialData.monthlyRecurringRevenue]);

  function jumpTo(view: AppView) {
    setActiveView(view);
  }

  function saveSubscriptionPlan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const price = Number(planForm.price.replace(/[^0-9]/g, "")) || 0;
    const nextMember: SubscriptionMember = {
      id: `draft-${Date.now()}`,
      customerName: planForm.packageName,
      product: planForm.product,
      frequency: planForm.frequency,
      nextShipment: "5 ก.ค.",
      status: "พร้อมส่ง",
      monthlyPrice: price
    };

    setMembers((current) => [nextMember, ...current]);
    setIsPlanOpen(false);
    setPlanForm(defaultPlanForm);
    setActiveView("subscription");
  }

  return (
    <div className="stage">
      <div className="phone" aria-label="แอปตัวอย่างสวนป้าแดง">
        <header className="app-header">
          <div className="brand-row">
            <div className="brand">
              <img
                alt="Postsible Together"
                className="brand-logo"
                height="493"
                src="/brand/postsible-together.png"
                width="1143"
              />
              <div>
                <div className="brand-title">Merchant Growth</div>
                <div className="brand-sub">Workshop App</div>
              </div>
            </div>
            <span className="mock-badge">ตัวอย่าง (Mockup)</span>
          </div>
          <div className="shop-row">
            <div>
              <h1 className="shop-name">{initialData.shopName}</h1>
              <div className="shop-channels">มะม่วงน้ำดอกไม้ · {initialData.channels.join(" · ")}</div>
            </div>
            <span className="tag red">Demo data</span>
          </div>
        </header>

        <main className="app-main">
          {activeView === "home" && (
            <HomeView data={initialData} memberCount={memberCount} mrr={mrr} onJump={jumpTo} />
          )}
          {activeView === "rfm" && <RfmView data={initialData} />}
          {activeView === "loyalty" && <LoyaltyView data={initialData} onJump={jumpTo} />}
          {activeView === "subscription" && (
            <SubscriptionView
              data={initialData}
              canEdit={canEdit}
              forecast={forecast}
              memberCount={memberCount}
              members={members}
              mrr={mrr}
              onOpenPlan={() => setIsPlanOpen(true)}
            />
          )}
          <div className="footer-note">ข้อมูลตัวอย่างเพื่อการนำเสนอ (Mockup) ไม่ใช่ระบบใช้งานจริง</div>
        </main>

        <nav className="bottom-nav" aria-label="เมนูหลัก">
          {navItems.map((item) => (
            <button
              className={`nav-btn ${activeView === item.view ? "active" : ""}`}
              key={item.view}
              onClick={() => jumpTo(item.view)}
              type="button"
            >
              <span className="nav-ico">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <Dialog.Root open={isPlanOpen} onOpenChange={setIsPlanOpen}>
          <Dialog.Portal>
            <Dialog.Backdrop className="modal-backdrop" />
            <Dialog.Popup className="modal">
              <form onSubmit={saveSubscriptionPlan}>
                <div className="inline-row">
                  <Dialog.Title className="modal-title">สร้างแผนส่งตามรอบ</Dialog.Title>
                  <span className="tag red">Subscription ⑤</span>
                </div>
                <label className="field">
                  <span>ชื่อแพ็กเกจ</span>
                  <input
                    required
                    value={planForm.packageName}
                    onChange={(event) => setPlanForm((current) => ({ ...current, packageName: event.target.value }))}
                  />
                </label>
                <label className="field">
                  <span>สินค้า</span>
                  <input
                    required
                    value={planForm.product}
                    onChange={(event) => setPlanForm((current) => ({ ...current, product: event.target.value }))}
                  />
                </label>
                <div className="field">
                  <span>ความถี่</span>
                  <div className="segmented" role="radiogroup" aria-label="ความถี่">
                    {(["รายสัปดาห์", "ทุก 2 สัปดาห์", "รายเดือน"] as const).map((frequency) => (
                      <button
                        aria-checked={planForm.frequency === frequency}
                        className={planForm.frequency === frequency ? "selected" : ""}
                        key={frequency}
                        onClick={() => setPlanForm((current) => ({ ...current, frequency }))}
                        role="radio"
                        type="button"
                      >
                        {frequency}
                      </button>
                    ))}
                  </div>
                </div>
                <label className="field">
                  <span>ราคา/เดือน</span>
                  <input
                    inputMode="numeric"
                    required
                    value={planForm.price}
                    onChange={(event) => setPlanForm((current) => ({ ...current, price: event.target.value }))}
                  />
                </label>
                <div className="modal-actions">
                  <Dialog.Close className="btn secondary" type="button">ยกเลิก</Dialog.Close>
                  <button className="btn" type="submit">บันทึก</button>
                </div>
              </form>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </div>
  );
}

function HomeView({
  data,
  memberCount,
  mrr,
  onJump
}: {
  data: MerchantSnapshot;
  memberCount: number;
  mrr: number;
  onJump: (view: AppView) => void;
}) {
  return (
    <section className="view">
      <article className="card hero-card">
        <span className="tag gold">วันนี้ของร้าน</span>
        <h2>สวัสดีค่ะ {data.ownerName} 👋<br />วันนี้ร้านเป็นยังไงบ้าง</h2>
        <p>ส่งของกับไปรษณีย์ไทยแล้วเห็นทั้งลูกค้า พื้นที่ขายใหม่ และรายได้ประจำ</p>
      </article>

      <div className="metrics-grid">
        <MetricCard icon="👥" label="ลูกค้าทั้งหมด" tag="รวม" value={data.totalCustomers.toLocaleString("th-TH")} />
        <MetricCard icon="⭐" label="ลูกค้าประจำ" tag="ซื้อซ้ำ" value={data.repeatCustomers.toLocaleString("th-TH")} />
        <MetricCard icon="🔁" label="สมาชิกส่งตามรอบ" tag="รอบส่ง" value={memberCount.toLocaleString("th-TH")} />
        <MetricCard icon="฿" label="รายได้ประจำ/เดือน" tag="ประจำ" value={formatBaht(mrr)} />
      </div>

      <article className="card">
        <SectionHead title="ยอดส่ง 6 เดือนล่าสุด" detail="จำนวนพัสดุที่ส่งผ่านไปรษณีย์ไทย" tag="ภาพรวม" />
        <div className="bar-chart" aria-label="กราฟแท่งยอดส่ง 6 เดือนล่าสุด">
          {data.shipments.map((month) => (
            <div className="bar-wrap" key={month.month}>
              <div className="bar" style={{ height: barHeight(month, data.shipments) }}>{month.parcels}</div>
              <div className="bar-label">{month.month}</div>
            </div>
          ))}
        </div>
      </article>

      <article className="card advice">
        <strong>ข้อเสนอแนะวันนี้</strong>
        <p>มีลูกค้า {data.churnRiskCount} คนเริ่มห่างหาย แตะเพื่อชวนกลับมาซื้อมะม่วงอบแห้งรอบใหม่</p>
        <button className="btn" onClick={() => onJump("loyalty")} type="button">สร้างแคมเปญดึงกลับ</button>
      </article>

      <article className="card workflow-card">
        <SectionHead title="พร้อมใช้ในเวิร์กช็อป" detail="มุมมองนี้ออกแบบสำหรับเดโมก่อน pilot" tag="Launch" />
        <div className="workflow-list">
          <StatusLine label="คนใช้หลัก" value="เจ้าของร้าน / ทีม ปณท ในห้องเวิร์กช็อป" />
          <StatusLine label="ข้อมูล" value="dummy data ทั้งหมด ไม่ผูกข้อมูลจริง" />
          <StatusLine label="การแก้ไข" value="เพิ่มแผนส่งตามรอบได้ในหน้าเดโม" />
        </div>
      </article>

      <article className="card">
        <SectionHead title="ทางลัดบริการ" detail="แตะเพื่อดูว่าปณทช่วยให้ขายดีขึ้นตรงไหน" />
        <div className="shortcut-grid">
          <Shortcut icon="⑥" title="ลูกค้าของฉัน" detail="แยกกลุ่มลูกค้า เห็นพื้นที่บอด" onClick={() => onJump("rfm")} />
          <Shortcut icon="⑦" title="ฐานลูกค้าของฉัน" detail="ยิ่งส่งต่อเนื่อง ยิ่งรู้จักลูกค้า" onClick={() => onJump("loyalty")} />
          <Shortcut icon="⑤" title="ส่งตามรอบ" detail="ตั้งรอบส่งอัตโนมัติ มีรายได้ประจำ" onClick={() => onJump("subscription")} />
        </div>
      </article>
    </section>
  );
}

function RfmView({ data }: { data: MerchantSnapshot }) {
  return (
    <section className="view">
      <PageTitle tag="RFM ⑥" title="ลูกค้าของฉัน" detail="เราจัดกลุ่มลูกค้าให้จากพฤติกรรมการสั่ง-รับของ" />

      <article className="card">
        <SectionHead title="กลุ่มลูกค้าที่ควรดูวันนี้" detail="เข้าใจง่ายว่าควรทักใครก่อน" />
        <div className="segment-grid">
          {data.rfmSegments.map((segment) => (
            <div className={`segment ${segment.id}`} key={segment.id}>
              <div className="segment-name">{segment.name}</div>
              <div className="segment-count">{segment.count}</div>
              <div className="segment-hint">{segment.action}</div>
            </div>
          ))}
        </div>
      </article>

      <article className="card">
        <SectionHead title="แผนที่พื้นที่ลูกค้า" detail="เข้มคือส่งเยอะ เห็นตลาดที่ร้านติดแล้ว" tag="RFM ⑥" />
        <ThailandHeatmap />
        <div className="legend">
          <span><i className="hot" />ลูกค้าแน่น</span>
          <span><i className="warm" />กำลังโต</span>
          <span><i className="new" />โอกาสใหม่</span>
        </div>
      </article>

      <article className="card">
        <SectionHead title="พื้นที่บอด (โอกาสใหม่)" detail="พัสดุของฝากประเภทเดียวกันวิ่งเยอะ แต่ร้านยังไม่มีลูกค้า" />
        <div className="blind-list">
          {data.opportunities.map((item) => (
            <div className="province-opportunity" key={item.province}>
              <div>
                <b>{item.province}</b>
                <span>{item.signal}</span>
              </div>
              <span className="tag gold">น่าลอง</span>
            </div>
          ))}
        </div>
        <button className="btn" type="button">ยิงโฆษณา/ส่งตัวอย่างไปพื้นที่นี้</button>
      </article>

      <article className="card table-card">
        {data.customers.map((customer) => (
          <div className="customer-row" key={`${customer.nickname}-${customer.province}`}>
            <div>
              <div className="person-name">{customer.nickname}</div>
              <div className="person-meta">{customer.province} · ล่าสุด {customer.lastOrder} · {customer.frequency} ครั้ง</div>
              <span className={`rfm-pill ${customer.segment}`}>{customer.segmentLabel}</span>
            </div>
            <div className="amount">{formatBaht(customer.totalValue)}</div>
          </div>
        ))}
      </article>
    </section>
  );
}

function LoyaltyView({ data, onJump }: { data: MerchantSnapshot; onJump: (view: AppView) => void }) {
  return (
    <section className="view">
      <PageTitle
        tag="Captive ⑦"
        title="ฐานลูกค้าของฉัน"
        detail={`ยิ่งส่งกับไปรษณีย์ไทยต่อเนื่อง ยิ่งรู้จักลูกค้า ฐานข้อมูลนี้เป็นของร้าน${data.ownerName}`}
      />

      <article className="card loyalty-hero">
        <div className="inline-row">
          <span className="tag green">ซื้อซ้ำดี</span>
          <span className="tag red">Captive ⑦</span>
        </div>
        <div className="big-number">{data.repeatRate}%</div>
        <p className="muted">อัตราลูกค้ากลับมาซื้อซ้ำใน 90 วัน</p>
        <div className="value-grid">
          <ValueItem value={data.loyalCustomerBase.toLocaleString("th-TH")} label="ลูกค้าซื้อซ้ำต่อเนื่อง" />
          <ValueItem value={formatCompactBaht(data.captiveValue)} label="มูลค่าฐานลูกค้าที่ผูกไว้" />
          <ValueItem value={String(data.churnRiskCount)} label="คนควรดึงกลับวันนี้" />
        </div>
      </article>

      <article className="card gauge-card">
        <div className="gauge" style={{ background: `conic-gradient(var(--thp-red) 0 ${data.stickinessScore}%, #f0f1f4 ${data.stickinessScore}% 100%)` }}>
          <div className="gauge-score">{data.stickinessScore}<span>Stickiness</span></div>
        </div>
        <div>
          <SectionHead title="ฐานลูกค้าเหนียวขึ้น" detail="ส่งต่อเนื่อง ข้อมูลพฤติกรรมยิ่งแน่น" />
          <div className="steps">
            <Step label="เดือน 1" width="42%" />
            <Step label="เดือน 3" width="61%" />
            <Step label="เดือน 6" width={`${data.stickinessScore}%`} />
          </div>
        </div>
      </article>

      <article className="card advice">
        <strong>{data.churnRiskCount} คนเริ่มหายไป</strong>
        <p>กลุ่มนี้เคยซื้อซ้ำ แต่ไม่ได้สั่งเกิน 30 วัน ลองส่งคูปอง “คิดถึงมะม่วงป้าแดง” ให้กลับมา</p>
        <button className="btn" onClick={() => onJump("subscription")} type="button">สร้างแคมเปญดึงกลับอัตโนมัติ</button>
      </article>

      <article className="card">
        <SectionHead
          title="สิทธิพิเศษเมื่ออยู่กับไปรษณีย์ไทย"
          detail="ย้ายไปเจ้าอื่นแล้วเสียดาย เพราะข้อมูลและความสัมพันธ์โตอยู่ที่นี่"
        />
        <div className="benefits">
          {data.benefits.map((benefit) => (
            <div className="benefit" key={benefit.title}>
              <div className="benefit-icon">{benefit.icon}</div>
              <div>
                <b>{benefit.title}</b>
                <span>{benefit.description}</span>
              </div>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

function SubscriptionView({
  canEdit,
  forecast,
  memberCount,
  members,
  mrr,
  onOpenPlan
}: {
  data: MerchantSnapshot;
  canEdit: boolean;
  forecast: number[];
  memberCount: number;
  members: SubscriptionMember[];
  mrr: number;
  onOpenPlan: () => void;
}) {
  return (
    <section className="view">
      <PageTitle
        tag="Subscription ⑤"
        title="ส่งตามรอบ"
        detail="ตั้งรอบส่งอัตโนมัติ ลูกค้าได้ของสม่ำเสมอ ร้านมีรายได้ประจำ เหมือนสาวยาคูลท์"
      />

      <article className="card">
        <div className="sub-summary">
          <SummaryBox value={memberCount.toLocaleString("th-TH")} label="สมาชิกส่งตามรอบ" />
          <SummaryBox value={formatBaht(mrr)} label="รายได้ประจำ/เดือน" />
          <SummaryBox value={nextShipmentDate} label="รอบส่งถัดไป" />
        </div>
        <button className="btn full" disabled={!canEdit} onClick={onOpenPlan} type="button">+ สร้างแผนส่งตามรอบ</button>
      </article>

      <article className="card">
        <SectionHead title="รายได้ประจำที่คาดการณ์" detail="ถ้าเพิ่มสมาชิกเดือนละ 8-12 ราย รายได้จะโตเป็นขั้นบันได" tag="⑤" />
        <div className="forecast" aria-label="กราฟรายได้ประจำที่คาดการณ์">
          {forecast.map((value, index) => (
            <div className="stair" key={value} style={{ height: `${42 + index * 12}%` }}>{formatCompactBaht(value).replace("฿", "")}</div>
          ))}
        </div>
      </article>

      <article className="card table-card" aria-live="polite">
        {members.map((member) => (
          <div className="member-row" key={member.id}>
            <div>
              <div className="person-name">{member.customerName}</div>
              <div className="member-product">{member.product}</div>
              <div className="person-meta">{member.frequency} · ส่งถัดไป {member.nextShipment}</div>
              <span className={`status ${member.status === "ใกล้ถึงรอบ" ? "due" : "active"}`}>{member.status}</span>
            </div>
            <div className="member-side">
              <div className="amount">{formatBaht(member.monthlyPrice)}</div>
              <div className="person-meta">ต่อเดือน</div>
            </div>
          </div>
        ))}
      </article>
    </section>
  );
}

function MetricCard({ icon, label, tag, value }: { icon: string; label: string; tag: string; value: string }) {
  return (
    <div className="metric">
      <div className="metric-top">
        <div className="metric-icon">{icon}</div>
        <span className="tag">{tag}</span>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-label">{label}</div>
    </div>
  );
}

function PageTitle({ detail, tag, title }: { detail: string; tag: string; title: string }) {
  return (
    <div className="page-title">
      <span className="tag red">{tag}</span>
      <h2>{title}</h2>
      <p>{detail}</p>
    </div>
  );
}

function SectionHead({ detail, tag, title }: { detail?: string; tag?: string; title: string }) {
  return (
    <div className="section-head">
      <div>
        <h3>{title}</h3>
        {detail ? <p>{detail}</p> : null}
      </div>
      {tag ? <span className="tag red">{tag}</span> : null}
    </div>
  );
}

function Shortcut({ detail, icon, onClick, title }: { detail: string; icon: string; onClick: () => void; title: string }) {
  return (
    <button className="shortcut" onClick={onClick} type="button">
      <span className="shortcut-icon">{icon}</span>
      <span><b>{title}</b><span>{detail}</span></span>
      <span className="arrow">›</span>
    </button>
  );
}

function StatusLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="status-line">
      <span>{label}</span>
      <b>{value}</b>
    </div>
  );
}

function ValueItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="value-item">
      <b>{value}</b>
      <span>{label}</span>
    </div>
  );
}

function Step({ label, width }: { label: string; width: string }) {
  return (
    <div className="step">
      <span>{label}</span>
      <span className="step-bar"><i style={{ width }} /></span>
    </div>
  );
}

function SummaryBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="sub-box">
      <b>{value}</b>
      <span>{label}</span>
    </div>
  );
}

function ThailandHeatmap() {
  return (
    <svg className="thai-map" viewBox="0 0 330 245" role="img" aria-label="แผนที่ความหนาแน่นลูกค้าประเทศไทยแบบง่าย">
      <rect x="0" y="0" width="330" height="245" rx="16" fill="#f6f7f9" />
      <path d="M166 18 C142 34 135 54 150 73 C163 90 143 104 128 119 C111 136 126 154 150 157 C171 160 174 180 162 195 C154 207 159 223 175 229 C198 238 219 222 213 201 C207 181 229 171 246 157 C266 140 263 115 240 109 C222 104 219 83 232 65 C248 43 224 20 200 29 C187 34 179 10 166 18 Z" fill="#fff" stroke="#d9dde5" strokeWidth="2" />
      <circle cx="176" cy="118" r="24" fill="#e2231a" opacity=".92" />
      <text x="176" y="122" textAnchor="middle" className="map-label white">กทม.</text>
      <circle cx="162" cy="104" r="18" fill="#ef5b4b" opacity=".88" />
      <text x="162" y="88" textAnchor="middle" className="map-label">นนทบุรี</text>
      <circle cx="205" cy="140" r="18" fill="#ef5b4b" opacity=".86" />
      <text x="214" y="166" textAnchor="middle" className="map-label">ชลบุรี</text>
      <circle cx="148" cy="52" r="20" fill="#ef5b4b" opacity=".84" />
      <text x="148" y="56" textAnchor="middle" className="map-label white">เชียงใหม่</text>
      <circle cx="222" cy="92" r="19" fill="#f7b500" opacity=".9" />
      <text x="222" y="96" textAnchor="middle" className="map-label">ขอนแก่น</text>
      <circle cx="234" cy="72" r="12" fill="#ffd67b" opacity=".95" />
      <text x="270" y="75" className="map-label">อุดรธานี?</text>
      <circle cx="180" cy="196" r="13" fill="#ffd67b" opacity=".95" />
      <text x="222" y="201" className="map-label">สุราษฎร์ฯ?</text>
      <circle cx="190" cy="218" r="11" fill="#ffd67b" opacity=".95" />
      <text x="224" y="224" className="map-label">นครศรีฯ?</text>
    </svg>
  );
}
