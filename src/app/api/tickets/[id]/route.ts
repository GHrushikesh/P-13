import { NextRequest, NextResponse } from "next/server";
import { deleteTicket, isTicketPriority, isTicketStatus, updateTicket } from "@/lib/ticket-store";
import { ApiResponse, Ticket, UpdateTicketInput } from "@/types/ticket";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const body = (await request.json()) as UpdateTicketInput;

  if (
    body.status !== undefined &&
    !isTicketStatus(body.status)
  ) {
    const badResponse: ApiResponse<null> = {
      success: false,
      message: "Invalid status value",
    };

    return NextResponse.json(badResponse, { status: 400 });
  }

  if (
    body.priority !== undefined &&
    !isTicketPriority(body.priority)
  ) {
    const badResponse: ApiResponse<null> = {
      success: false,
      message: "Invalid priority value",
    };

    return NextResponse.json(badResponse, { status: 400 });
  }

  const updated = updateTicket(id, body);
  if (!updated) {
    const notFoundResponse: ApiResponse<null> = {
      success: false,
      message: "Ticket not found",
    };
    return NextResponse.json(notFoundResponse, { status: 404 });
  }

  const response: ApiResponse<Ticket> = {
    success: true,
    data: updated,
    message: "Ticket updated",
  };

  return NextResponse.json(response, { status: 200 });
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const removed = deleteTicket(id);

  if (!removed) {
    const notFoundResponse: ApiResponse<null> = {
      success: false,
      message: "Ticket not found",
    };
    return NextResponse.json(notFoundResponse, { status: 404 });
  }

  const response: ApiResponse<{ id: string }> = {
    success: true,
    data: { id },
    message: "Ticket deleted",
  };

  return NextResponse.json(response, { status: 200 });
}
