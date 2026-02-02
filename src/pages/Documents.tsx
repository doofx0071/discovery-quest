import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Copy,
  Download,
  FileText,
  Printer,
  RefreshCw,
  ChevronDown,
  ChevronRight,
  AlertTriangle,
  Menu,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface DocumentSection {
  id: string;
  title: string;
  content: string;
  isMissing?: boolean;
}

// These would come from backend after AI generation
const getEmptySections = (): DocumentSection[] => [
  {
    id: 'exec-summary',
    title: 'Executive Summary',
    content: 'Complete the questionnaire to generate this section.',
  },
  {
    id: 'problem',
    title: 'Problem Statement',
    content: 'Complete the questionnaire to generate this section.',
  },
  {
    id: 'users',
    title: 'Target Users & Personas',
    content: 'Complete the questionnaire to generate this section.',
  },
  {
    id: 'features',
    title: 'Core Features',
    content: 'Complete the questionnaire to generate this section.',
  },
  {
    id: 'missing',
    title: '⚠️ Missing Information',
    content: 'This section will highlight any gaps in the collected information.',
    isMissing: true,
  },
];

export default function Documents() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeDoc, setActiveDoc] = useState<'mvp' | 'prd'>('mvp');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sections = getEmptySections();
  const [expandedSections, setExpandedSections] = useState<string[]>(
    sections.map((s) => s.id)
  );

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const copySection = (content: string) => {
    navigator.clipboard.writeText(content);
    toast({
      title: 'Copied to clipboard',
    });
  };

  const exportMarkdown = () => {
    const content = sections
      .map((s) => `## ${s.title}\n\n${s.content}`)
      .join('\n\n---\n\n');
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeDoc.toUpperCase()}-${projectId}.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast({
      title: 'Downloaded',
      description: `${activeDoc.toUpperCase()} exported as Markdown.`,
    });
  };

  const TocContent = () => (
    <>
      <h3 className="mb-4 font-semibold">Table of Contents</h3>
      <nav className="space-y-1">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => {
              const el = document.getElementById(section.id);
              el?.scrollIntoView({ behavior: 'smooth' });
              setSidebarOpen(false);
            }}
            className={cn(
              'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent',
              section.isMissing && 'text-amber-600 dark:text-amber-400'
            )}
          >
            {section.isMissing && <AlertTriangle className="h-3 w-3 flex-shrink-0" />}
            <span className="truncate">{section.title.replace('⚠️ ', '')}</span>
          </button>
        ))}
      </nav>

      <div className="mt-6 space-y-2 border-t pt-4">
        <Button variant="outline" size="sm" className="w-full" onClick={exportMarkdown}>
          <Download className="mr-2 h-4 w-4" />
          Export Markdown
        </Button>
        <Button variant="outline" size="sm" className="w-full">
          <Printer className="mr-2 h-4 w-4" />
          Print View
        </Button>
        <Button variant="outline" size="sm" className="w-full">
          <RefreshCw className="mr-2 h-4 w-4" />
          Regenerate
        </Button>
      </div>
    </>
  );

  return (
    <div className="flex flex-1">
      {/* Desktop Sidebar */}
      <aside className="hidden w-56 shrink-0 border-r bg-card p-4 overflow-y-auto lg:block">
        <TocContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button
            variant="ghost"
            onClick={() => navigate(`/projects/${projectId}`)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Project
          </Button>

          {/* Mobile TOC */}
          <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="lg:hidden">
                <Menu className="mr-2 h-4 w-4" />
                Contents
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-4">
              <TocContent />
            </SheetContent>
          </Sheet>
        </div>

        <Tabs value={activeDoc} onValueChange={(v) => setActiveDoc(v as 'mvp' | 'prd')}>
          <TabsList className="mb-6 w-full sm:w-auto">
            <TabsTrigger value="mvp" className="flex-1 gap-2 sm:flex-none">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">MVP Definition</span>
              <span className="sm:hidden">MVP</span>
            </TabsTrigger>
            <TabsTrigger value="prd" className="flex-1 gap-2 sm:flex-none">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">PRD Document</span>
              <span className="sm:hidden">PRD</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeDoc} className="space-y-4">
            {sections.map((section) => (
              <Card
                key={section.id}
                id={section.id}
                className={cn(
                  section.isMissing && 'border-amber-500/50 bg-amber-500/5'
                )}
              >
                <Collapsible
                  open={expandedSections.includes(section.id)}
                  onOpenChange={() => toggleSection(section.id)}
                >
                  <CardHeader className="py-4">
                    <div className="flex items-center justify-between gap-2">
                      <CollapsibleTrigger className="flex min-w-0 flex-1 items-center gap-2 hover:text-primary">
                        {expandedSections.includes(section.id) ? (
                          <ChevronDown className="h-4 w-4 flex-shrink-0" />
                        ) : (
                          <ChevronRight className="h-4 w-4 flex-shrink-0" />
                        )}
                        <CardTitle className="truncate text-base sm:text-lg">
                          {section.title}
                        </CardTitle>
                      </CollapsibleTrigger>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copySection(section.content)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CollapsibleContent>
                    <CardContent className="pt-0">
                      <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap text-sm sm:text-base">
                        {section.content}
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
