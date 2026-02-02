import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  FileText,
  PenLine,
  Trash2,
  Building2,
  Users,
  FolderKanban,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getStatusColor, getStatusLabel } from '@/lib/mock-data';

export default function ProjectDetail() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  // This would be fetched from backend - showing empty/placeholder state
  const project = {
    id: projectId,
    name: 'New Project',
    clientName: '',
    industry: '',
    description: '',
    status: 'draft' as const,
    createdAt: new Date(),
    updatedAt: new Date(),
    completionPercentage: 0,
    hasGeneratedDocs: false,
  };

  return (
    <div className="p-4 sm:p-6">
      <Button
        variant="ghost"
        className="mb-4 sm:mb-6"
        onClick={() => navigate('/projects')}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Projects
      </Button>

      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-2xl font-semibold tracking-tight">{project.name}</h1>
          <Badge variant="secondary" className={getStatusColor(project.status)}>
            {getStatusLabel(project.status)}
          </Badge>
        </div>
        <p className="text-muted-foreground">{project.clientName || 'No client specified'}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Info */}
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader className="space-y-1">
              <CardTitle>Project Overview</CardTitle>
              <CardDescription>Basic project information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 flex-shrink-0 text-muted-foreground" />
                  <div className="min-w-0">
                    <p className="text-sm text-muted-foreground">Industry</p>
                    <p className="truncate font-medium">{project.industry || 'Not specified'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 flex-shrink-0 text-muted-foreground" />
                  <div className="min-w-0">
                    <p className="text-sm text-muted-foreground">Client</p>
                    <p className="truncate font-medium">{project.clientName || 'Not specified'}</p>
                  </div>
                </div>
              </div>

              {project.description && (
                <div className="border-t pt-4">
                  <p className="mb-1 text-sm text-muted-foreground">Description</p>
                  <p>{project.description}</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="space-y-1">
              <CardTitle>Questionnaire Progress</CardTitle>
              <CardDescription>Complete the discovery questionnaire to generate documents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">{project.completionPercentage}%</span>
                  <span className="text-sm text-muted-foreground">
                    {Math.round((project.completionPercentage / 100) * 42)} of 42 questions
                  </span>
                </div>
                <Progress value={project.completionPercentage} className="h-3" />
                <Button asChild className="w-full">
                  <Link to={`/projects/${project.id}/questionnaire`}>
                    <PenLine className="mr-2 h-4 w-4" />
                    {project.completionPercentage > 0 ? 'Continue Questionnaire' : 'Start Questionnaire'}
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Generated Documents</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {project.hasGeneratedDocs ? (
                <>
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <Link to={`/projects/${project.id}/documents`}>
                      <FileText className="mr-2 h-4 w-4" />
                      MVP Definition
                    </Link>
                  </Button>
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <Link to={`/projects/${project.id}/documents`}>
                      <FileText className="mr-2 h-4 w-4" />
                      PRD Document
                    </Link>
                  </Button>
                </>
              ) : (
                <div className="py-4 text-center">
                  <FolderKanban className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Complete the questionnaire to generate documents
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Project
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
