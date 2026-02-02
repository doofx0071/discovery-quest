export type ProjectStatus = 'draft' | 'in-progress' | 'complete' | 'archived';

export interface Project {
  id: string;
  name: string;
  clientName?: string;
  industry?: string;
  description?: string;
  status: ProjectStatus;
  createdAt: Date;
  updatedAt: Date;
  completionPercentage: number;
  hasGeneratedDocs: boolean;
}

export interface QuestionnaireAnswers {
  [questionId: string]: string | boolean | string[];
}

export interface GeneratedDocument {
  id: string;
  projectId: string;
  type: 'mvp' | 'prd';
  content: string;
  generatedAt: Date;
}

export const getStatusColor = (status: ProjectStatus): string => {
  switch (status) {
    case 'draft':
      return 'bg-muted text-muted-foreground';
    case 'in-progress':
      return 'bg-blue-500/10 text-blue-600 dark:text-blue-400';
    case 'complete':
      return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400';
    case 'archived':
      return 'bg-orange-500/10 text-orange-600 dark:text-orange-400';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

export const getStatusLabel = (status: ProjectStatus): string => {
  switch (status) {
    case 'draft':
      return 'Draft';
    case 'in-progress':
      return 'In Progress';
    case 'complete':
      return 'Complete';
    case 'archived':
      return 'Archived';
    default:
      return status;
  }
};
