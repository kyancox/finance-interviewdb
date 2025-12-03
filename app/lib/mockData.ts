
export interface Company {
  id: string;
  name: string;
  logo: string; // We'll use a placeholder or emoji for now
  resourceCount: number;
  description: string;
}

export interface Question {
  id: string;
  title: string;
  category: 'Behavioral' | 'Technical' | 'Quant' | 'Market';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  frequency: 'High' | 'Medium' | 'Low';
  lastReported: string;
  description: string;
  companyId: string;
}

export const COMPANIES: Company[] = [
  {
    id: 'jpmorgan',
    name: 'JPMorgan Chase',
    logo: '🏦',
    resourceCount: 142,
    description: 'Leading global financial services firm and one of the largest banking institutions in the United States.',
  },
  {
    id: 'goldman-sachs',
    name: 'Goldman Sachs',
    logo: '💰',
    resourceCount: 118,
    description: 'Leading global investment banking, securities and investment management firm.',
  },
  {
    id: 'morgan-stanley',
    name: 'Morgan Stanley',
    logo: '📈',
    resourceCount: 95,
    description: 'American multinational investment bank and financial services company.',
  },
  {
    id: 'citigroup',
    name: 'Citigroup',
    logo: '🌐',
    resourceCount: 87,
    description: 'American multinational investment bank and financial services corporation.',
  },
  {
    id: 'bank-of-america',
    name: 'Bank of America',
    logo: '🇺🇸',
    resourceCount: 104,
    description: 'American multinational investment bank and financial services holding company.',
  },
  {
    id: 'blackrock',
    name: 'BlackRock',
    logo: '🪨',
    resourceCount: 76,
    description: 'American multinational investment company. The world\'s largest asset manager.',
  },
  {
    id: 'citadel',
    name: 'Citadel',
    logo: '🏰',
    resourceCount: 65,
    description: 'American multinational hedge fund and financial services company.',
  },
  {
    id: 'jane-street',
    name: 'Jane Street',
    logo: '🧩',
    resourceCount: 58,
    description: 'Global proprietary trading firm and liquidity provider.',
  },
];

export const QUESTIONS: Question[] = [
  // JPMorgan
  {
    id: 'jpm-1',
    title: 'Walk me through a DCF',
    category: 'Technical',
    difficulty: 'Medium',
    frequency: 'High',
    lastReported: '2 weeks ago',
    description: 'Explain the steps to perform a Discounted Cash Flow analysis.',
    companyId: 'jpmorgan',
  },
  {
    id: 'jpm-2',
    title: 'Why JPMorgan?',
    category: 'Behavioral',
    difficulty: 'Easy',
    frequency: 'High',
    lastReported: '1 month ago',
    description: 'Explain your motivation for joining this specific firm.',
    companyId: 'jpmorgan',
  },
  {
    id: 'jpm-3',
    title: 'Bond Price vs Yield',
    category: 'Technical',
    difficulty: 'Easy',
    frequency: 'Medium',
    lastReported: '3 months ago',
    description: 'What is the relationship between bond prices and yields?',
    companyId: 'jpmorgan',
  },
  
  // Goldman Sachs
  {
    id: 'gs-1',
    title: 'Two Sum',
    category: 'Technical',
    difficulty: 'Easy',
    frequency: 'High',
    lastReported: '1 week ago',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
    companyId: 'goldman-sachs',
  },
  {
    id: 'gs-2',
    title: 'Market Sizing: Golf Balls in a 747',
    category: 'Quant',
    difficulty: 'Medium',
    frequency: 'Medium',
    lastReported: '2 months ago',
    description: 'Estimate how many golf balls can fit inside a Boeing 747.',
    companyId: 'goldman-sachs',
  },
  {
    id: 'gs-3',
    title: 'Describe a time you failed',
    category: 'Behavioral',
    difficulty: 'Medium',
    frequency: 'High',
    lastReported: '1 month ago',
    description: 'Tell me about a time you failed and what you learned from it.',
    companyId: 'goldman-sachs',
  },

  // Morgan Stanley
  {
    id: 'ms-1',
    title: 'Accretion vs Dilution',
    category: 'Technical',
    difficulty: 'Hard',
    frequency: 'Medium',
    lastReported: '3 weeks ago',
    description: 'Explain accretion and dilution in the context of M&A.',
    companyId: 'morgan-stanley',
  },
  {
    id: 'ms-2',
    title: 'Recent Market Trends',
    category: 'Market',
    difficulty: 'Medium',
    frequency: 'High',
    lastReported: '1 week ago',
    description: 'What is a recent market trend you have been following?',
    companyId: 'morgan-stanley',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    text: "Received an offer from Goldman Sachs",
    role: "Investment Banking Analyst",
  },
  {
    id: 2,
    text: "Received an offer from JPMorgan",
    role: "Software Engineer",
  },
  {
    id: 3,
    text: "Received an offer from Citadel",
    role: "Quant Researcher",
  },
  {
    id: 4,
    text: "Received an offer from Morgan Stanley",
    role: "Sales & Trading",
  },
];
