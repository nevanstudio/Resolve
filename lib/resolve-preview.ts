export type SolvingModeId = 'instant' | 'guided';

export interface SolvingModeOption {
  id: SolvingModeId;
  name: string;
  metadataLabel: string;
  description: string;
  previewNote: string;
  sampleOutputLabel: string;
}

export interface ProblemCategory {
  id: string;
  title: string;
  description: string;
  starterPrompt: string;
  iconName:
    | 'laptop'
    | 'wallet'
    | 'file-text'
    | 'book-open'
    | 'briefcase'
    | 'house';
}

export interface SolutionStep {
  id: string;
  title: string;
  detail: string;
}

export const PROBLEM_MAX_LENGTH = 600;

export const SOLVING_MODES: Record<SolvingModeId, SolvingModeOption> = {
  instant: {
    id: 'instant',
    name: 'Instant Solve',
    metadataLabel: 'Quick guidance',
    description: 'Get a practical starting answer and a clear action plan.',
    previewNote:
      'In Phase 2, Instant Solve produces an immediate structured plan with prioritized next steps.',
    sampleOutputLabel: 'Direct summary and ordered action plan',
  },
  guided: {
    id: 'guided',
    name: 'Guided Solve',
    metadataLabel: 'Step by step',
    description:
      'Work through your situation with questions and clearer next steps.',
    previewNote:
      'In Phase 2, Guided Solve asks focused clarifying questions before shaping your plan.',
    sampleOutputLabel: 'Clarifying questions paired with an evolving plan',
  },
};

export const PROBLEM_CATEGORIES: ProblemCategory[] = [
  {
    id: 'technology',
    title: 'Technology',
    description:
      'Diagnose slow devices, software errors, and confusing settings step by step.',
    starterPrompt:
      'My laptop has become sluggish after a recent update and the fan runs constantly.',
    iconName: 'laptop',
  },
  {
    id: 'money',
    title: 'Money & everyday planning',
    description:
      'Sort out competing expenses, build a realistic budget, and plan short-term priorities.',
    starterPrompt:
      'I need to organize my monthly bills and set aside an emergency buffer on a tight income.',
    iconName: 'wallet',
  },
  {
    id: 'writing',
    title: 'Writing & communication',
    description:
      'Draft difficult messages clearly, summarize long documents, and find the right tone.',
    starterPrompt:
      'I need to write a clear, respectful follow-up email about an overdue invoice.',
    iconName: 'file-text',
  },
  {
    id: 'learning',
    title: 'Learning & education',
    description:
      'Break down unfamiliar concepts, structure study plans, and check your understanding.',
    starterPrompt:
      'I want to understand how compound interest and inflation interact without heavy math.',
    iconName: 'book-open',
  },
  {
    id: 'work',
    title: 'Work & career',
    description:
      'Prepare for tough conversations, untangle competing tasks, and map next career moves.',
    starterPrompt:
      'I have three urgent deadlines this week and need a realistic way to sequence them.',
    iconName: 'briefcase',
  },
  {
    id: 'home',
    title: 'Home & daily life',
    description:
      'Tackle household repairs, moving checklists, and everyday logistics without overwhelm.',
    starterPrompt:
      'We are moving apartments in two weeks and need a calm, room-by-room packing order.',
    iconName: 'house',
  },
];

export const EXAMPLE_SOLUTION = {
  label: 'Preview example',
  problem:
    'My laptop has become really slow, and I can’t afford to replace it right now.',
  summary:
    'Slowdowns on older laptops usually trace back to background startup load, near-full storage, or thermal throttling—often fixable without hardware upgrades.',
  steps: [
    {
      id: 'cause',
      title: 'First, identify the cause.',
      detail: 'Check which apps are using memory and CPU.',
    },
    {
      id: 'resources',
      title: 'Free up resources.',
      detail: 'Review startup apps and remove unnecessary temporary files.',
    },
    {
      id: 'storage',
      title: 'Check storage.',
      detail: 'Make sure the system drive has enough free space.',
    },
    {
      id: 'spend',
      title: 'Decide before spending.',
      detail:
        'Identify whether memory, storage or another component is the bottleneck.',
    },
  ] satisfies SolutionStep[],
};

export interface ProblemInputValidation {
  trimmedLength: number;
  remaining: number;
  isEmpty: boolean;
  isOverLimit: boolean;
  canPreview: boolean;
  message: string | null;
}

export function validateProblemInput(
  rawText: string,
  maxLength: number = PROBLEM_MAX_LENGTH
): ProblemInputValidation {
  const trimmed = rawText.trim();
  const rawLength = rawText.length;
  const remaining = maxLength - rawLength;
  const isEmpty = trimmed.length === 0;
  const isOverLimit = rawLength > maxLength;

  if (isEmpty) {
    return {
      trimmedLength: 0,
      remaining,
      isEmpty: true,
      isOverLimit: false,
      canPreview: false,
      message: 'Describe your situation or pick a sample topic below to preview.',
    };
  }

  if (isOverLimit) {
    return {
      trimmedLength: trimmed.length,
      remaining,
      isEmpty: false,
      isOverLimit: true,
      canPreview: false,
      message: `Please shorten your description by ${Math.abs(remaining)} character${Math.abs(remaining) === 1 ? '' : 's'}.`,
    };
  }

  return {
    trimmedLength: trimmed.length,
    remaining,
    isEmpty: false,
    isOverLimit: false,
    canPreview: true,
    message: null,
  };
}

export function calculateStepProgress(
  steps: readonly SolutionStep[],
  completedIds: readonly string[]
): { completedCount: number; totalCount: number; percent: number } {
  const totalCount = steps.length;
  if (totalCount === 0) {
    return { completedCount: 0, totalCount: 0, percent: 0 };
  }
  const validIds = new Set(steps.map((s) => s.id));
  const completedCount = new Set(
    completedIds.filter((id) => validIds.has(id))
  ).size;
  const percent = Math.round((completedCount / totalCount) * 100);
  return { completedCount, totalCount, percent };
}
