import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/auth";
import { mapProjectRow } from "@/lib/supabase/mappers";

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.supabase
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    return NextResponse.json({ ok: false, message: error.message }, { status: 500 });
  }

  return auth.applyCookies(
    NextResponse.json({ ok: true, projects: (data ?? []).map(mapProjectRow) })
  );
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const title = String(body.title ?? "").trim();
    const slug = toSlug(body.slug || title);
    const id = `proj-${slug}-${Date.now()}`;

    const techStack = Array.isArray(body.techStack)
      ? body.techStack
      : String(body.techStack ?? "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);

    const coverImage = String(body.coverImage ?? "/images/hero-lab.jpg").trim();

    const { data, error } = await auth.supabase
      .from("projects")
      .insert({
        id,
        slug,
        title,
        main_department: body.mainDepartment === "Software" ? "Software" : "Hardware",
        sub_department: String(body.subDepartment ?? "").trim(),
        year: Number(body.year ?? 2026),
        short_description: String(body.shortDescription ?? "").trim(),
        overview: String(body.overview ?? body.shortDescription ?? "").trim(),
        cover_image: coverImage,
        gallery_images: [coverImage],
        tech_stack: techStack,
        specs: [],
        team_roles: [],
        competition_results: [],
        highlight_tag: String(body.highlightTag ?? "").trim(),
        featured: Boolean(body.featured ?? true),
        status: body.status === "draft" ? "draft" : "published",
        sort_order: Number(body.sortOrder ?? 50),
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
    }

    revalidatePath("/");
    revalidatePath("/projects");
    return auth.applyCookies(
      NextResponse.json({ ok: true, project: mapProjectRow(data) }, { status: 201 })
    );
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid payload." }, { status: 400 });
  }
}

export async function PUT(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ ok: false, message: "Project id is required." }, { status: 400 });
    }

    const techStack = Array.isArray(body.techStack)
      ? body.techStack
      : String(body.techStack ?? "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);

    const { data, error } = await auth.supabase
      .from("projects")
      .update({
        title: String(body.title ?? "").trim(),
        main_department: body.mainDepartment === "Software" ? "Software" : "Hardware",
        sub_department: String(body.subDepartment ?? "").trim(),
        year: Number(body.year ?? 2026),
        short_description: String(body.shortDescription ?? "").trim(),
        overview: String(body.overview ?? "").trim(),
        cover_image: String(body.coverImage ?? "/images/hero-lab.jpg").trim(),
        tech_stack: techStack,
        highlight_tag: String(body.highlightTag ?? "").trim(),
        featured: Boolean(body.featured),
        status: body.status === "draft" ? "draft" : "published",
        updated_at: new Date().toISOString(),
      })
      .eq("id", body.id)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
    }

    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${data.slug}`);
    return auth.applyCookies(
      NextResponse.json({ ok: true, project: mapProjectRow(data) })
    );
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid payload." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, message: "Project id is required." }, { status: 400 });
  }

  const { error } = await auth.supabase.from("projects").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ ok: false, message: error.message }, { status: 400 });
  }

  revalidatePath("/");
  revalidatePath("/projects");
  return auth.applyCookies(NextResponse.json({ ok: true }));
}
