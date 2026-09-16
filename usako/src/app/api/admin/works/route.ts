import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "../../../../lib/prisma";
import { isAuthenticated } from "../../../../lib/auth";

// La page /realisations est generee puis gardee en cache (revalidate = 3600).
// Sans cet appel, une realisation publiee ici n'apparaitrait sur le site
// public qu'au bout d'une heure. L'accueil, lui, lit /api/works cote
// navigateur, il est toujours a jour.
function regenererRealisations() {
  revalidatePath("/realisations");
}

export const runtime = "nodejs";

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const works = await prisma.work.findMany({ orderBy: { position: "asc" } });
  return NextResponse.json(works);
}

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { brand, title, description, tags, imageSrc, link } =
    (await request.json()) as {
      brand: string;
      title: string;
      description: string;
      tags: string;
      imageSrc?: string;
      link?: string;
    };

  if (!brand || !title || !description) {
    return NextResponse.json(
      { error: "Titre, label et description requis." },
      { status: 400 },
    );
  }

  const count = await prisma.work.count();

  const work = await prisma.work.create({
    data: {
      brand,
      title,
      description,
      tags,
      imageSrc: imageSrc || null,
      link: link || null,
      position: count,
    },
  });

  regenererRealisations();
  return NextResponse.json(work);
}

export async function PATCH(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, ...data } = (await request.json()) as {
    id: number;
    brand?: string;
    title?: string;
    description?: string;
    tags?: string;
    imageSrc?: string;
    link?: string;
    visible?: boolean;
    position?: number;
  };

  const work = await prisma.work.update({
    where: { id },
    data,
  });

  regenererRealisations();
  return NextResponse.json(work);
}

export async function DELETE(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = (await request.json()) as { id: number };
  await prisma.work.delete({ where: { id } });

  regenererRealisations();
  return NextResponse.json({ ok: true });
}
