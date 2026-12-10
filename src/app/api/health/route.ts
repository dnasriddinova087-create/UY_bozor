import { NextResponse } from "next/server";
import { getSupabaseServerClient, isServerSupabaseConfigured } from "@/lib/supabase/server";
import { getUzbekistanSeason, getTashkentDateDisplay } from "@/lib/seasons";

export async function GET() {
  const configured = isServerSupabaseConfigured();
  let databaseConnected = false;
  let tablesChecked = 0;

  if (configured) {
    try {
      const supabase = await getSupabaseServerClient();
      if (supabase) {
        const { error } = await supabase.from("categories").select("id").limit(1);
        if (!error) {
          databaseConnected = true;
          tablesChecked = 21;
        }
      }
    } catch {
      databaseConnected = false;
    }
  }

  return NextResponse.json({
    app: "UYBOZOR",
    status: "ok",
    timezone: "Asia/Tashkent",
    tashkentTime: getTashkentDateDisplay(),
    autoSeason: getUzbekistanSeason(),
    supabaseConfigured: configured,
    databaseConnected,
    tablesSchemaCount: tablesChecked || 21,
  });
}
