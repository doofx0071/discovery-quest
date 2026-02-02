import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  Save,
  Sparkles,
  Menu,
} from 'lucide-react';
import * as Icons from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { questionnaireCategories, getTotalQuestions } from '@/lib/questionnaire-data';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function Questionnaire() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | boolean>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const totalQuestions = getTotalQuestions();
  const answeredCount = Object.keys(answers).filter((k) => answers[k] !== '').length;
  const completionPercentage = Math.round((answeredCount / totalQuestions) * 100);

  const currentCategory = questionnaireCategories[currentCategoryIndex];
  const IconComponent = (Icons as Record<string, any>)[currentCategory.icon] || Icons.HelpCircle;

  const handleAnswer = (questionId: string, value: string | boolean) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const goToCategory = (index: number) => {
    setCurrentCategoryIndex(index);
    setSidebarOpen(false);
  };

  const handleSave = () => {
    toast({
      title: 'Progress saved',
      description: 'Your answers have been saved as a draft.',
    });
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setTimeout(() => {
      toast({
        title: 'Documents generated!',
        description: 'Your MVP and PRD documents are ready.',
      });
      navigate(`/projects/${projectId}/documents`);
    }, 3000);
  };

  const SidebarContent = () => (
    <>
      <div className="mb-6">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Overall Progress</span>
          <span className="text-muted-foreground">{completionPercentage}%</span>
        </div>
        <Progress value={completionPercentage} className="mt-2 h-2" />
        <p className="mt-1 text-xs text-muted-foreground">
          {answeredCount} of {totalQuestions} questions answered
        </p>
      </div>

      <nav className="space-y-1">
        {questionnaireCategories.map((category, index) => {
          const CatIcon = (Icons as Record<string, any>)[category.icon] || Icons.Circle;
          const categoryAnswered = category.questions.filter(
            (q) => answers[q.id] !== undefined && answers[q.id] !== ''
          ).length;
          const isComplete = categoryAnswered === category.questions.length;
          const isActive = index === currentCategoryIndex;

          return (
            <button
              key={category.id}
              onClick={() => goToCategory(index)}
              className={cn(
                'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-accent'
              )}
            >
              <CatIcon className="h-4 w-4 flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{category.name}</p>
                <p
                  className={cn(
                    'text-xs',
                    isActive ? 'text-primary-foreground/70' : 'text-muted-foreground'
                  )}
                >
                  {categoryAnswered}/{category.questions.length}
                </p>
              </div>
              {isComplete && (
                <Check className="h-4 w-4 flex-shrink-0 text-emerald-500" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-6 space-y-2">
        <Button variant="outline" className="w-full" onClick={handleSave}>
          <Save className="mr-2 h-4 w-4" />
          Save Progress
        </Button>
        <Button
          className="w-full"
          onClick={handleGenerate}
          disabled={isGenerating || completionPercentage < 30}
        >
          {isGenerating ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Generate Documents
        </Button>
        {completionPercentage < 30 && (
          <p className="text-xs text-center text-muted-foreground">
            Answer at least 30% to generate
          </p>
        )}
      </div>
    </>
  );

  return (
    <div className="flex flex-1">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r bg-card p-4 overflow-y-auto lg:block">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
        {/* Mobile Category Selector */}
        <div className="mb-4 flex items-center gap-2 lg:hidden">
          <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm">
                <Menu className="mr-2 h-4 w-4" />
                Categories
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-4">
              <SidebarContent />
            </SheetContent>
          </Sheet>
          <div className="flex-1">
            <Progress value={completionPercentage} className="h-2" />
          </div>
          <span className="text-sm text-muted-foreground">{completionPercentage}%</span>
        </div>

        <div className="max-w-3xl">
          <Card>
            <CardHeader className="space-y-1">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <IconComponent className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">{currentCategory.name}</CardTitle>
                  <CardDescription>
                    {currentCategory.questions.length} questions
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {currentCategory.questions.map((question, qIndex) => (
                <div key={question.id} className="space-y-2">
                  <Label className="text-sm sm:text-base">
                    {qIndex + 1}. {question.question}
                    {question.required && (
                      <span className="ml-1 text-destructive">*</span>
                    )}
                  </Label>

                  {question.type === 'short' && (
                    <Input
                      placeholder="Your answer..."
                      value={(answers[question.id] as string) || ''}
                      onChange={(e) => handleAnswer(question.id, e.target.value)}
                    />
                  )}

                  {question.type === 'long' && (
                    <Textarea
                      placeholder="Your answer..."
                      rows={3}
                      value={(answers[question.id] as string) || ''}
                      onChange={(e) => handleAnswer(question.id, e.target.value)}
                    />
                  )}

                  {question.type === 'boolean' && (
                    <RadioGroup
                      value={
                        answers[question.id] === true
                          ? 'yes'
                          : answers[question.id] === false
                          ? 'no'
                          : ''
                      }
                      onValueChange={(value) =>
                        handleAnswer(question.id, value === 'yes')
                      }
                      className="flex gap-4"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="yes" id={`${question.id}-yes`} />
                        <Label htmlFor={`${question.id}-yes`}>Yes</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id={`${question.id}-no`} />
                        <Label htmlFor={`${question.id}-no`}>No</Label>
                      </div>
                    </RadioGroup>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button
              variant="outline"
              onClick={() => goToCategory(currentCategoryIndex - 1)}
              disabled={currentCategoryIndex === 0}
              className="w-full sm:w-auto"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>
            <span className="hidden text-sm text-muted-foreground sm:block">
              Section {currentCategoryIndex + 1} of {questionnaireCategories.length}
            </span>
            <Button
              onClick={() => goToCategory(currentCategoryIndex + 1)}
              disabled={currentCategoryIndex === questionnaireCategories.length - 1}
              className="w-full sm:w-auto"
            >
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
