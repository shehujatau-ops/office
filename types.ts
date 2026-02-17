
export enum ProjectStatus {
  PLANNING = 'Planning',
  ACTIVE = 'Active',
  COMPLETED = 'Completed',
  ON_HOLD = 'On Hold'
}

export interface Donor {
  id: string;
  name: string;
  email: string;
  totalDonated: number;
  lastDonationDate: string;
  category: 'Individual' | 'Corporate' | 'Foundation';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  budget: number;
  spent: number;
  status: ProjectStatus;
  beneficiariesCount: number;
  startDate: string;
}

export interface Beneficiary {
  id: string;
  name: string;
  location: string;
  need: string;
  status: 'Awaiting Help' | 'Supported' | 'Closed';
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  department: string;
  joinDate: string;
  email: string;
  photoUrl?: string;
}

export type View = 'dashboard' | 'donors' | 'projects' | 'project-details' | 'beneficiaries' | 'ai-assistant' | 'staff';
