import MenuTrafficPageClient from "../../components/MenuTrafficPageClient";
import { supabase, isSupabaseConfigured } from "../../lib/supabase";
import { loadDashboardData } from "../../lib/fallbackData";

export const dynamic = "force-dynamic";

export default async function MenuJamPuncakPage() {
  const data = await loadDashboardData(supabase, isSupabaseConfigured);
  return (
    <MenuTrafficPageClient
      productsRaw={data.productsRaw}
      paymentsRaw={data.paymentsRaw}
      hourlyRaw={data.hourlyRaw}
      isLiveSupabase={data.isLiveSupabase}
    />
  );
}
