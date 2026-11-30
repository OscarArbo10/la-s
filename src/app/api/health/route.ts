import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export async function GET() {
  const timestamp = new Date().toISOString();

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: true, db: "demo", timestamp });
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("site_settings")
      .select("id")
      .eq("id", 1)
      .maybeSingle();

    if (error) {
      return NextResponse.json(
        { ok: false, db: "error", timestamp },
        { status: 503 }
      );
    }

    return NextResponse.json({ ok: true, db: "connected", timestamp });
  } catch {
    return NextResponse.json(
      { ok: false, db: "unreachable", timestamp },
      { status: 503 }
    );
  }
}
