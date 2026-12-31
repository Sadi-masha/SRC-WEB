import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/auth";

const MAX_IMAGE_BYTES = 20 * 1024 * 1024; // 20 MB
const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50 MB

const IMAGE_EXTENSIONS = new Set([
  "jpg",
  "jpeg",
  "png",
  "webp",
  "gif",
  "avif",
  "heic",
  "heif",
  "bmp",
  "tif",
  "tiff",
]);

const VIDEO_EXTENSIONS = new Set([
  "mp4",
  "m4v",
  "mov",
  "webm",
  "ogv",
  "ogg",
  "avi",
  "mkv",
  "wmv",
  "flv",
  "3gp",
  "3g2",
  "mpeg",
  "mpg",
  "ts",
  "m2ts",
  "mts",
  "hevc",
  "mxf",
]);

function getExtension(fileName: string): string {
  const parts = fileName.split(".");
  if (parts.length < 2) return "";
  return (parts.pop() ?? "").replace(/[^a-z0-9]/gi, "").toLowerCase();
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as {
      fileName?: string;
      contentType?: string;
      folder?: string;
      kind?: string;
      size?: number;
    };

    const kind = body.kind === "video" ? "video" : "image";
    const fileName = String(body.fileName ?? "").trim();
    const contentType = String(body.contentType ?? "")
      .split(";")[0]
      .trim()
      .toLowerCase();
    const folder =
      String(body.folder || "uploads")
        .replace(/[^a-z0-9-_]/gi, "")
        .slice(0, 40) || "uploads";
    const size = Number(body.size ?? 0);

    const ext = getExtension(fileName);
    const isAllowedType =
      kind === "video"
        ? contentType.startsWith("video/") || VIDEO_EXTENSIONS.has(ext)
        : contentType.startsWith("image/") || IMAGE_EXTENSIONS.has(ext);

    if (!isAllowedType) {
      return NextResponse.json(
        {
          ok: false,
          message:
            kind === "video"
              ? "Please choose a video file."
              : "Please choose an image file.",
        },
        { status: 400 }
      );
    }

    if (size > (kind === "video" ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES)) {
      return NextResponse.json(
        {
          ok: false,
          message:
            kind === "video"
              ? "Video must be 50 MB or smaller."
              : "Image must be 20 MB or smaller.",
        },
        { status: 400 }
      );
    }

    const safeExt = ext || (kind === "video" ? "mp4" : "jpg");
    const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`;

    const { data, error } = await auth.supabase.storage
      .from("src-media")
      .createSignedUploadUrl(path);

    if (error || !data) {
      return NextResponse.json(
        { ok: false, message: error?.message || "Could not prepare upload." },
        { status: 400 }
      );
    }

    const { data: publicUrl } = auth.supabase.storage
      .from("src-media")
      .getPublicUrl(path);

    return auth.applyCookies(
      NextResponse.json({
        ok: true,
        path,
        token: data.token,
        signedUrl: data.signedUrl,
        url: publicUrl.publicUrl,
      })
    );
  } catch {
    return NextResponse.json({ ok: false, message: "Upload failed." }, { status: 500 });
  }
}
