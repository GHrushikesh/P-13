import { NextRequest, NextResponse } from "next/server";
import { createTicket, getAllTickets, isTicketPriority } from "@/lib/ticket-store";
import { ApiResponse, CreateTicketInput, Ticket } from "@/types/ticket";

export async function GET() {
  const response: ApiResponse<Ticket[]> = {
    success: true,
    data: getAllTickets(),
  };

  return NextResponse.json(response, { status: 200 });
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as Partial<CreateTicketInput>;

  if (!body.title || !body.description || !body.location || !isTicketPriority(body.priority)) {
    const badResponse: ApiResponse<null> = {
      success: false,
      message: "title, description, location and valid priority are required",
    };

    return NextResponse.json(badResponse, { status: 400 });
  }

  const ticket = createTicket({
    title: body.title,
    description: body.description,
    location: body.location,
    priority: body.priority,
  });

  const response: ApiResponse<Ticket> = {
    success: true,
    data: ticket,
    message: "Ticket created",
  };

  return NextResponse.json(response, { status: 201 });
}
