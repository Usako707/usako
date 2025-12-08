import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectStatus } from '@prisma/client';

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  list() {
    return this.prisma.project.findMany({
      include: { owner: { select: { id: true, email: true, name: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findBySlug(slug: string) {
    const project = await this.prisma.project.findUnique({
      where: { slug },
      include: { owner: { select: { id: true, email: true, name: true } } },
    });
    if (!project) {
      throw new NotFoundException('Project not found');
    }
    return project;
  }

  create(data: {
    title: string;
    slug: string;
    summary?: string;
    status?: ProjectStatus;
    ownerId: number;
  }) {
    return this.prisma.project.create({
      data: {
        title: data.title,
        slug: data.slug,
        summary: data.summary,
        status: data.status ?? ProjectStatus.DRAFT,
        ownerId: data.ownerId,
      },
    });
  }

  update(slug: string, data: Partial<{ title: string; summary: string; status: ProjectStatus }>) {
    return this.prisma.project.update({
      where: { slug },
      data,
    });
  }

  remove(slug: string) {
    return this.prisma.project.delete({ where: { slug } });
  }
}
