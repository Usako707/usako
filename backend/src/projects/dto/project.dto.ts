export class CreateProjectDto {
  title!: string;
  slug!: string;
  summary?: string;
}

export class UpdateProjectDto {
  title?: string;
  summary?: string;
  status?: 'DRAFT' | 'ACTIVE' | 'ARCHIVED';
}
