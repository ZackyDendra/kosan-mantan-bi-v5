import WarehousePageClient from "../../components/WarehousePageClient";
import { supabase, isSupabaseConfigured } from "../../lib/supabase";
import { loadDashboardData } from "../../lib/fallbackData";

export const dynamic = "force-dynamic";

export default async function DataWarehousePage() {
  const data = await loadDashboardData(supabase, isSupabaseConfigured);
  return <WarehousePageClient isLiveSupabase={data.isLiveSupabase} />;
}
