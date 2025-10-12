import { type ResumeData } from './ResumeCard'

export const dummyResumeData: ResumeData[] = [
  {
    id: '1',
    companyName: 'TechCorp Solutions',
    jobTitle: 'Senior Frontend Developer',
    thumbnail: undefined, // Using default icon
    status: 'applied',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    companyName: 'InnovateLab Inc.',
    jobTitle: 'Full Stack Engineer',
    thumbnail: undefined, // Using default icon
    status: 'in-progress',
    createdAt: '2024-01-10T14:20:00Z',
    updatedAt: '2024-01-12T09:15:00Z'
  },
  {
    id: '3',
    companyName: 'DataFlow Systems',
    jobTitle: 'React Developer',
    thumbnail: undefined, // Using default icon
    status: 'rejected',
    createdAt: '2024-01-05T16:45:00Z',
    updatedAt: '2024-01-08T11:30:00Z'
  }
]
