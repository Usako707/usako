import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { isAuthenticated } from "../../../../lib/auth";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { title, summary, clientId, status } = (await request.json()) as {
    title: string;
    summary?: string;
    clientId: number;
    status?: string;
  };

  if (!title || !clientId) {
    return NextResponse.json(
      { error: "Le titre et le client sont requis." },
      { status: 400 },
    );
  }

  // Generate slug from title
  const slug = title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  // Check slug uniqueness
  const existing = await prisma.project.findUnique({ where: { slug } });
  const finalSlug = existing ? `${slug}-${Date.now()}` : slug;

  // Get or create a default admin user for ownerId
  let owner = await prisma.user.findFirst({ where: { role: "ADMIN" } });
  if (!owner) {
    return NextResponse.json({ error: "Aucun admin trouvé." }, { status: 500 });
  }

  const project = await prisma.project.create({
    data: {
      title,
      slug: finalSlug,
      summary: summary || null,
      status: (status as "DRAFT" | "ACTIVE" | "COMPLETED" | "ARCHIVED") || "DRAFT",
      clientId,
      ownerId: owner.id,
    },
  });

  return NextResponse.json(project);
}

// Update project status
export async function PATCH(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, status } = (await request.json()) as {
    id: number;
    status: string;
  };

  const project = await prisma.project.update({
    where: { id },
    data: { status: status as "DRAFT" | "ACTIVE" | "COMPLETED" | "ARCHIVED" },
  });

  return NextResponse.json(project);
}
