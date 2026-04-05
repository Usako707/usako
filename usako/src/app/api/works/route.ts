import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

// Public route — no auth needed
export async function GET() {
  const works = await prisma.work.findMany({
    where: { visible: true },
    orderBy: { position: "asc" },
  });

  return NextResponse.json(works);
}
