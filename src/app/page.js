import OverviewPageClient from "../components/OverviewPageClient";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { loadDashboardData } from "../lib/fallbackData";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await loadDashboardData(supabase, isSupabaseConfigured);
  return <OverviewPageClient {...data} />;
}
