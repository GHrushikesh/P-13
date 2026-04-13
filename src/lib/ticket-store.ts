import { CreateTicketInput, Ticket, TicketPriority, TicketStatus, UpdateTicketInput } from "@/types/ticket";

const now = new Date().toISOString();

const tickets: Ticket[] = [
  {
    id: "t-1001",
    title: "Projector not working",
    description: "Projector in Room B12 does not power on.",
    location: "Block B - Room 12",
    priority: "high",
    status: "open",
    createdAt: now,
  },
  {
    id: "t-1002",
    title: "Water leakage",
    description: "Small leakage near the library entrance.",
    location: "Main Library",
    priority: "medium",
    status: "in_progress",
    createdAt: now,
  },
];

export function getAllTickets(): Ticket[] {
  return tickets;
}

export function createTicket(input: CreateTicketInput): Ticket {
  const ticket: Ticket = {
    id: `t-${Date.now()}`,
    title: input.title,
    description: input.description,
    location: input.location,
    priority: input.priority,
    status: "open",
    createdAt: new Date().toISOString(),
  };

  tickets.unshift(ticket);
  return ticket;
}

export function updateTicket(id: string, patch: UpdateTicketInput): Ticket | null {
  const index = tickets.findIndex((item) => item.id === id);
  if (index === -1) {
    return null;
  }

  tickets[index] = {
    ...tickets[index],
    ...patch,
  };

  return tickets[index];
}

export function deleteTicket(id: string): boolean {
  const index = tickets.findIndex((item) => item.id === id);
  if (index === -1) {
    return false;
  }

  tickets.splice(index, 1);
  return true;
}

export function isTicketStatus(value: unknown): value is TicketStatus {
  return value === "open" || value === "in_progress" || value === "resolved";
}

export function isTicketPriority(value: unknown): value is TicketPriority {
  return value === "low" || value === "medium" || value === "high";
}
