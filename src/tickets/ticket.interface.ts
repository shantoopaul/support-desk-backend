export interface Ticket {
  id: number;
  subject: string;
  description: string;
  priority: Priority;
  status: Status;
  createdAt: string;
}

export type Priority = 'low' | 'medium' | 'high';
export type Status = 'open' | 'closed';
