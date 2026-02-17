
import { Project, Donor, Beneficiary, ProjectStatus, Staff } from './types';

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Clean Water Initiative',
    description: 'Providing boreholes and filtration systems to rural communities in Northern Nigeria.',
    budget: 50000,
    spent: 32000,
    status: ProjectStatus.ACTIVE,
    beneficiariesCount: 1200,
    startDate: '2023-10-15'
  },
  {
    id: 'p2',
    title: 'Girl Child Education',
    description: 'Scholarship program for secondary school girls from underprivileged backgrounds.',
    budget: 25000,
    spent: 24500,
    status: ProjectStatus.ACTIVE,
    beneficiariesCount: 150,
    startDate: '2023-09-01'
  },
  {
    id: 'p3',
    title: 'Community Health Camp',
    description: 'Mobile medical clinics providing free checkups and essential medicine.',
    budget: 15000,
    spent: 15000,
    status: ProjectStatus.COMPLETED,
    beneficiariesCount: 3000,
    startDate: '2024-01-10'
  },
  {
    id: 'p4',
    title: 'Sustainable Farming Workshop',
    description: 'Training local farmers in modern irrigation and crop rotation techniques.',
    budget: 10000,
    spent: 2000,
    status: ProjectStatus.PLANNING,
    beneficiariesCount: 80,
    startDate: '2024-05-20'
  }
];

export const MOCK_DONORS: Donor[] = [
  { id: 'd1', name: 'Alhaji Ahmed Bello', email: 'ahmed.b@example.com', totalDonated: 12500, lastDonationDate: '2024-03-01', category: 'Individual' },
  { id: 'd2', name: 'Global Health Alliance', email: 'contact@gha.org', totalDonated: 45000, lastDonationDate: '2023-12-15', category: 'Foundation' },
  { id: 'd3', name: 'Zainab Yusuf', email: 'z.yusuf@mail.com', totalDonated: 2000, lastDonationDate: '2024-02-28', category: 'Individual' },
  { id: 'd4', name: 'EcoCorp Nigeria', email: 'csr@ecocorp.ng', totalDonated: 30000, lastDonationDate: '2024-01-20', category: 'Corporate' }
];

export const MOCK_BENEFICIARIES: Beneficiary[] = [
  { id: 'b1', name: 'Musa Ibrahim', location: 'Kano State', need: 'Medical Assistance', status: 'Supported' },
  { id: 'b2', name: 'Aisha Lawal', location: 'Kaduna State', need: 'Education Fees', status: 'Awaiting Help' },
  { id: 'b3', name: 'Fatima Musa', location: 'Borno State', need: 'Emergency Food Aid', status: 'Supported' },
  { id: 'b4', name: 'Umaru Sani', location: 'Sokoto State', need: 'Small Business Grant', status: 'Awaiting Help' }
];

export const MOCK_STAFF: Staff[] = [
  {
    id: 'HSF-2024-001',
    name: 'Dr. Amina Umar',
    role: 'Executive Director',
    department: 'Administration',
    joinDate: '2023-01-01',
    email: 'a.umar@hsfoundation.org',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 'HSF-2024-002',
    name: 'Ibrahim Sani',
    role: 'Field Coordinator',
    department: 'Operations',
    joinDate: '2023-03-15',
    email: 'i.sani@hsfoundation.org'
  }
];
