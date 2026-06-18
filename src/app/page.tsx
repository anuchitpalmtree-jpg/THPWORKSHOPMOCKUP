import { MerchantGrowthApp } from "@/components/merchant-growth/MerchantGrowthApp";
import { merchantDemoData } from "@/data/demo-data";

export default function Home() {
  return <MerchantGrowthApp initialData={merchantDemoData} />;
}
