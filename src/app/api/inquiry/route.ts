import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: true });
  }

  try {
    const body = (await request.json()) as { productId?: unknown };
    const productId = Number(body?.productId);

    if (!Number.isInteger(productId) || productId <= 0) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const supabase = await createClient();
    await supabase.rpc("increment_product_inquiry", {
      p_product_id: productId,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
