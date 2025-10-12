export interface HelpRequest {
  title: string;
  description: string;
  category: string;
  priority: string;
  email: string;
}

export interface HelpRequestResponse {
  success: boolean;
  message: string;
  requestId?: string;
}

export interface QuickHelpItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  action: string;
}

export type HelpCategory = 
  | 'technical' 
  | 'account' 
  | 'feature' 
  | 'bug' 
  | 'general' 
  | 'other';

export type HelpPriority = 
  | 'low' 
  | 'medium' 
  | 'high' 
  | 'urgent';