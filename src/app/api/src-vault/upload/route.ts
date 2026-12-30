import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/auth";

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);
const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "uploads").replace(/[^a-z0-9-_]/gi, "");

    if (!(file instanceof File)) {
      return NextResponse.json({ ok: false, message: "No image file provided." }, { status: 400 });
    }
    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { ok: false, message: "Only JPEG, PNG, WebP, or GIF images are allowed." },
        { status: 400 }
      );
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { ok: false, message: "Image must be 5 MB or smaller." },
        { status: 400 }
      );
    }

    const ext = file.name.split(".").pop()?.replace(/[^a-z0-9]/gi, "").toLowerCase() || "jpg";
    const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadError } = await auth.supabase.storage
      .from("src-media")
      .upload(path, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json({ ok: false, message: uploadError.message }, { status: 400 });
    }

    const { data } = auth.supabase.storage.from("src-media").getPublicUrl(path);
    return auth.applyCookies(
      NextResponse.json({ ok: true, url: data.publicUrl, path })
    );
  } catch {
    return NextResponse.json({ ok: false, message: "Upload failed." }, { status: 500 });
  }
}
