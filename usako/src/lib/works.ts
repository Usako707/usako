import { prisma } from "@/lib/prisma";

export type PublicWork = {
  id: number;
  brand: string;
  title: string;
  description: string;
  tags: string;
  imageSrc: string | null;
  link: string | null;
};

export async function getVisibleWorks(): Promise<PublicWork[]> {
  if (!process.env.DATABASE_URL) {
    return [];
  }

  try {
    return await prisma.work.findMany({
      where: { visible: true },
      orderBy: { position: "asc" },
      select: {
        id: true,
        brand: true,
        title: true,
        description: true,
        tags: true,
        imageSrc: true,
        link: true,
      },
    });
  } catch {
    return [];
  }
}
