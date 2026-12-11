import FinancePageClient from "../../components/FinancePageClient";
import { supabase, isSupabaseConfigured } from "../../lib/supabase";
import { loadDashboardData } from "../../lib/fallbackData";

export const dynamic = "force-dynamic";

export default async function KeuanganPage() {
  const data = await loadDashboardData(supabase, isSupabaseConfigured);
  return (
    <FinancePageClient
      monthlyKpis={data.monthlyKpis}
      isLiveSupabase={data.isLiveSupabase}
    />
  );
}
