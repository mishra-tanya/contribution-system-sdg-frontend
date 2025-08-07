export interface User {
  id: string;
  name: string;
  email: string;
  university: string;
  avatar: string;
  plan: 'free' | 'pro';
  verified: boolean;
  joinDate: string;
  lastActive: string;
  totalContributions: number;
  totalViews: number;
  totalLikes: number;
  status: 'active' | 'suspended' | 'pending';
}

export interface Submission {
  id: string;
  title: string;
  description: string;
  type: 'Essay' | 'Poster' | 'Painting' | 'Infographic';
  sdg: {
    number: number;
    title: string;
    color: string;
  };
  author: {
    id: string;
    name: string;
    email: string;
    university: string;
    avatar: string;
  };
  content: {
    type: 'pdf' | 'image' | 'document';
    url: string;
    thumbnail: string;
    size: string;
    pages?: number;
    dimensions?: string;
  };
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  rejectionReason?: string;
  engagement: {
    views: number;
    likes: number;
    comments: number;
    shares: number;
  };
}

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@stanford.edu',
    university: 'Stanford University',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b169?w=150&h=150&fit=crop&crop=face',
    plan: 'pro',
    verified: true,
    joinDate: '2024-01-15',
    lastActive: '2024-01-20',
    totalContributions: 12,
    totalViews: 15420,
    totalLikes: 892,
    status: 'active'
  },
  {
    id: '2',
    name: 'Alex Chen',
    email: 'alex.chen@mit.edu',
    university: 'MIT',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    plan: 'pro',
    verified: true,
    joinDate: '2024-01-10',
    lastActive: '2024-01-19',
    totalContributions: 8,
    totalViews: 9834,
    totalLikes: 567,
    status: 'active'
  },
  {
    id: '3',
    name: 'Maria Rodriguez',
    email: 'maria.rodriguez@barcelona.edu',
    university: 'Universidad de Barcelona',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    plan: 'free',
    verified: false,
    joinDate: '2024-01-08',
    lastActive: '2024-01-18',
    totalContributions: 3,
    totalViews: 2145,
    totalLikes: 123,
    status: 'active'
  },
  {
    id: '4',
    name: 'James Wilson',
    email: 'james.wilson@oxford.ac.uk',
    university: 'Oxford University',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    plan: 'pro',
    verified: true,
    joinDate: '2024-01-05',
    lastActive: '2024-01-17',
    totalContributions: 15,
    totalViews: 21340,
    totalLikes: 1205,
    status: 'active'
  },
  {
    id: '5',
    name: 'Emily Johnson',
    email: 'emily.johnson@harvard.edu',
    university: 'Harvard University',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    plan: 'free',
    verified: false,
    joinDate: '2024-01-12',
    lastActive: '2024-01-16',
    totalContributions: 0,
    totalViews: 0,
    totalLikes: 0,
    status: 'pending'
  }
];

export const pendingSubmissions: Submission[] = [
  {
    id: 'sub-1',
    title: 'Sustainable Agriculture Innovations in Africa',
    description: 'A comprehensive study on how innovative farming techniques are transforming agriculture across African nations, focusing on drought-resistant crops and smart irrigation systems.',
    type: 'Essay',
    sdg: { number: 2, title: 'Zero Hunger', color: '#DDA63A' },
    author: {
      id: '1',
      name: 'Sarah Mitchell',
      email: 'sarah.mitchell@stanford.edu',
      university: 'Stanford University',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b169?w=150&h=150&fit=crop&crop=face'
    },
    content: {
      type: 'pdf',
      url: '/mock-pdfs/agriculture-innovations.pdf',
      thumbnail: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&h=400&fit=crop',
      size: '2.8 MB',
      pages: 32
    },
    status: 'pending',
    submittedAt: '2024-01-20T10:30:00Z',
    engagement: { views: 0, likes: 0, comments: 0, shares: 0 }
  },
  {
    id: 'sub-2',
    title: 'Clean Energy Transition Infographic',
    description: 'Visual representation of global renewable energy adoption rates and future projections for 2030, highlighting key milestones and breakthrough technologies.',
    type: 'Infographic',
    sdg: { number: 7, title: 'Clean Energy', color: '#FCC30B' },
    author: {
      id: '2',
      name: 'Alex Chen',
      email: 'alex.chen@mit.edu',
      university: 'MIT',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    content: {
      type: 'image',
      url: '/mock-images/clean-energy-infographic.png',
      thumbnail: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&h=400&fit=crop',
      size: '1.2 MB',
      dimensions: '1920x1080'
    },
    status: 'pending',
    submittedAt: '2024-01-20T08:15:00Z',
    engagement: { views: 0, likes: 0, comments: 0, shares: 0 }
  },
  {
    id: 'sub-3',
    title: 'Ocean Conservation Awareness Poster',
    description: 'Artistic poster highlighting the importance of marine ecosystem protection and the impact of plastic pollution on ocean life.',
    type: 'Poster',
    sdg: { number: 14, title: 'Life Below Water', color: '#0A97D9' },
    author: {
      id: '3',
      name: 'Maria Rodriguez',
      email: 'maria.rodriguez@barcelona.edu',
      university: 'Universidad de Barcelona',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    },
    content: {
      type: 'image',
      url: '/mock-images/ocean-conservation-poster.jpg',
      thumbnail: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=600&h=400&fit=crop',
      size: '856 KB',
      dimensions: '1080x1350'
    },
    status: 'pending',
    submittedAt: '2024-01-19T16:45:00Z',
    engagement: { views: 0, likes: 0, comments: 0, shares: 0 }
  }
];

export const approvedSubmissions: Submission[] = [
  {
    id: 'sub-4',
    title: 'Climate Change Adaptation Strategies for Coastal Communities',
    description: 'A comprehensive research paper examining how coastal communities worldwide are adapting to rising sea levels and extreme weather events.',
    type: 'Essay',
    sdg: { number: 13, title: 'Climate Action', color: '#3F7E44' },
    author: {
      id: '1',
      name: 'Sarah Mitchell',
      email: 'sarah.mitchell@stanford.edu',
      university: 'Stanford University',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b169?w=150&h=150&fit=crop&crop=face'
    },
    content: {
      type: 'pdf',
      url: '/mock-pdfs/climate-adaptation.pdf',
      thumbnail: 'https://images.unsplash.com/photo-1569163139394-de4e4f43e4e5?w=600&h=400&fit=crop',
      size: '2.4 MB',
      pages: 24
    },
    status: 'approved',
    submittedAt: '2024-01-18T14:20:00Z',
    reviewedAt: '2024-01-19T09:30:00Z',
    reviewedBy: 'Admin User',
    engagement: { views: 1250, likes: 127, comments: 18, shares: 24 }
  }
];

export const sdgCategories = [
  { number: 1, title: 'No Poverty', color: '#E5243B' },
  { number: 2, title: 'Zero Hunger', color: '#DDA63A' },
  { number: 3, title: 'Good Health and Well-being', color: '#4C9F38' },
  { number: 4, title: 'Quality Education', color: '#C5192D' },
  { number: 5, title: 'Gender Equality', color: '#FF3A21' },
  { number: 6, title: 'Clean Water and Sanitation', color: '#26BDE2' },
  { number: 7, title: 'Affordable and Clean Energy', color: '#FCC30B' },
  { number: 8, title: 'Decent Work and Economic Growth', color: '#A21942' },
  { number: 9, title: 'Industry, Innovation and Infrastructure', color: '#FD6925' },
  { number: 10, title: 'Reduced Inequalities', color: '#DD1367' },
  { number: 11, title: 'Sustainable Cities and Communities', color: '#FD9D24' },
  { number: 12, title: 'Responsible Consumption and Production', color: '#BF8B2E' },
  { number: 13, title: 'Climate Action', color: '#3F7E44' },
  { number: 14, title: 'Life Below Water', color: '#0A97D9' },
  { number: 15, title: 'Life on Land', color: '#56C02B' },
  { number: 16, title: 'Peace, Justice and Strong Institutions', color: '#00689D' },
  { number: 17, title: 'Partnerships for the Goals', color: '#19486A' }
];
