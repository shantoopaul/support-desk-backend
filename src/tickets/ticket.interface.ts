export interface Ticket {
  id: number;
  subject: string;
  description: string;
  priority: Priority;
  status: Status;
  createdAt: string;
}

type Priority = 'low' | 'medium' | 'high';
type Status = 'open' | 'closed';
