export type QuestionType = 'short' | 'long' | 'boolean' | 'multiselect';

export interface Question {
  id: string;
  question: string;
  type: QuestionType;
  options?: string[];
  required?: boolean;
}

export interface QuestionCategory {
  id: string;
  name: string;
  icon: string;
  questions: Question[];
}

export const questionnaireCategories: QuestionCategory[] = [
  {
    id: 'business-context',
    name: 'Business Context',
    icon: 'Building2',
    questions: [
      { id: 'bc-1', question: 'What is the goal of your business?', type: 'long', required: true },
      { id: 'bc-2', question: 'What do you want to achieve in 1-3 years?', type: 'long', required: true },
      { id: 'bc-3', question: 'What does success look like for your business?', type: 'long', required: true },
      { id: 'bc-4', question: 'Who are the primary stakeholders and decision-makers?', type: 'long' },
      { id: 'bc-5', question: 'What industry or sector does this project serve?', type: 'short', required: true },
      { id: 'bc-6', question: 'How would you describe your target audience?', type: 'long', required: true },
      { id: 'bc-7', question: 'What is your expected timeline for this project?', type: 'short' },
      { id: 'bc-8', question: 'What is your budget range for this project?', type: 'short' },
    ],
  },
  {
    id: 'problem-statement',
    name: 'Problem Statement',
    icon: 'AlertCircle',
    questions: [
      { id: 'ps-1', question: "What is the core problem you're trying to solve?", type: 'long', required: true },
      { id: 'ps-2', question: 'Why is solving this problem important right now?', type: 'long', required: true },
      { id: 'ps-3', question: 'What happens if this problem remains unsolved?', type: 'long' },
      { id: 'ps-4', question: 'Who else is affected by this problem?', type: 'long' },
      { id: 'ps-5', question: 'What have you tried before to solve this problem?', type: 'long' },
      { id: 'ps-6', question: 'What blocked those previous attempts from succeeding?', type: 'long' },
    ],
  },
  {
    id: 'target-users',
    name: 'Target Users',
    icon: 'Users',
    questions: [
      { id: 'tu-1', question: 'Who are the primary users of this system?', type: 'long', required: true },
      { id: 'tu-2', question: 'What are their roles and responsibilities?', type: 'long' },
      { id: 'tu-3', question: 'What is the most frustrating part of their current workflow?', type: 'long' },
      { id: 'tu-4', question: 'What tools do they currently use?', type: 'long' },
      { id: 'tu-5', question: 'What does success look like for these users?', type: 'long' },
    ],
  },
  {
    id: 'functional-requirements',
    name: 'Functional Requirements',
    icon: 'ListChecks',
    questions: [
      { id: 'fr-1', question: 'What are the must-have features for the first version?', type: 'long', required: true },
      { id: 'fr-2', question: 'Walk me through the main user journey or workflow', type: 'long', required: true },
      { id: 'fr-3', question: 'What actions must users be able to perform?', type: 'long', required: true },
      { id: 'fr-4', question: 'What data needs to be captured, stored, or displayed?', type: 'long' },
      { id: 'fr-5', question: 'Are there any reporting or analytics requirements?', type: 'boolean' },
      { id: 'fr-6', question: 'Should users be able to export data? In what format?', type: 'short' },
      { id: 'fr-7', question: 'What notifications or alerts are needed?', type: 'long' },
      { id: 'fr-8', question: 'Are there any search or filtering requirements?', type: 'boolean' },
    ],
  },
  {
    id: 'non-functional-requirements',
    name: 'Non-Functional Requirements',
    icon: 'Gauge',
    questions: [
      { id: 'nfr-1', question: 'How many concurrent users do you expect?', type: 'short' },
      { id: 'nfr-2', question: 'What performance expectations do you have?', type: 'long' },
      { id: 'nfr-3', question: 'Are there specific security or compliance requirements?', type: 'long' },
      { id: 'nfr-4', question: 'Do you need the system to be accessible on mobile devices?', type: 'boolean' },
      { id: 'nfr-5', question: 'Are there any accessibility requirements?', type: 'boolean' },
      { id: 'nfr-6', question: 'What languages/regions should be supported?', type: 'short' },
    ],
  },
  {
    id: 'integrations-technical',
    name: 'Integrations & Technical',
    icon: 'Plug',
    questions: [
      { id: 'it-1', question: 'What existing systems need to integrate with this solution?', type: 'long' },
      { id: 'it-2', question: 'Are there specific technologies or platforms you require?', type: 'long' },
      { id: 'it-3', question: 'Do you have existing infrastructure or cloud preferences?', type: 'short' },
      { id: 'it-4', question: 'Are there any APIs or third-party services to connect?', type: 'long' },
      { id: 'it-5', question: 'Who will maintain or operate the solution long-term?', type: 'short' },
    ],
  },
  {
    id: 'constraints-risks',
    name: 'Constraints & Risks',
    icon: 'ShieldAlert',
    questions: [
      { id: 'cr-1', question: 'What constraints could limit this project?', type: 'long' },
      { id: 'cr-2', question: 'Are there any compliance or legal requirements?', type: 'long' },
      { id: 'cr-3', question: 'What are the biggest risks if this project fails?', type: 'long' },
      { id: 'cr-4', question: 'What internal approvals or sign-offs are required?', type: 'short' },
    ],
  },
];

export const getTotalQuestions = () => {
  return questionnaireCategories.reduce((acc, cat) => acc + cat.questions.length, 0);
};

export const getRequiredQuestions = () => {
  return questionnaireCategories.reduce(
    (acc, cat) => acc + cat.questions.filter((q) => q.required).length,
    0
  );
};
