import type { ShipmentMonth, SubscriptionMember } from "@/types/merchant";

export function projectedMemberCount(baseCount: number, visibleMembers: number, baseVisibleMembers: number) {
  return baseCount + Math.max(0, visibleMembers - baseVisibleMembers);
}

export function projectedMrr(baseMrr: number, members: SubscriptionMember[], baseVisibleMembers: number) {
  return members.slice(baseVisibleMembers).reduce((sum, member) => sum + member.monthlyPrice, baseMrr);
}

export function barHeight(month: ShipmentMonth, months: ShipmentMonth[]) {
  const max = Math.max(...months.map((item) => item.parcels));
  return `${Math.max(28, Math.round((month.parcels / max) * 100))}%`;
}

export function forecastMrrSteps(baseMrr: number) {
  return [baseMrr, 104000, 128000, 154000, 181000];
}
