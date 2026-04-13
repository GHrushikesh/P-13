"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { ApiResponse, Ticket, TicketPriority, TicketStatus } from "@/types/ticket";

interface TicketFormState {
  title: string;
  description: string;
  location: string;
  priority: TicketPriority;
}

const initialForm: TicketFormState = {
  title: "",
  description: "",
  location: "",
  priority: "medium",
};

async function readApi<T>(response: Response): Promise<ApiResponse<T>> {
  const body = (await response.json()) as ApiResponse<T>;
  return body;
}

export function TicketBoard() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [form, setForm] = useState<TicketFormState>(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const openCount = useMemo(
    () => tickets.filter((item) => item.status !== "resolved").length,
    [tickets]
  );

  async function fetchTickets() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/tickets");
      const body = await readApi<Ticket[]>(response);
      if (!body.success || !body.data) {
        setError(body.message ?? "Could not load tickets");
        return;
      }
      setTickets(body.data);
    } catch {
      setError("Network error while fetching tickets");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void fetchTickets();
  }, []);

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const response = await fetch("/api/tickets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const body = await readApi<Ticket>(response);
    if (!body.success || !body.data) {
      setError(body.message ?? "Failed to create ticket");
      return;
    }

    setTickets((prev) => [body.data as Ticket, ...prev]);
    setForm(initialForm);
  }

  async function updateStatus(id: string, status: TicketStatus) {
    const response = await fetch(`/api/tickets/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    const body = await readApi<Ticket>(response);
    if (!body.success || !body.data) {
      setError(body.message ?? "Failed to update ticket");
      return;
    }

    setTickets((prev) => prev.map((item) => (item.id === id ? body.data! : item)));
  }

  async function removeTicket(id: string) {
    const response = await fetch(`/api/tickets/${id}`, {
      method: "DELETE",
    });

    const body = await readApi<{ id: string }>(response);
    if (!body.success) {
      setError(body.message ?? "Failed to delete ticket");
      return;
    }

    setTickets((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-6 p-6 lg:grid-cols-[360px_1fr]">
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold text-zinc-900">Report New Issue</h2>
        <p className="mt-1 text-sm text-zinc-600">Help campus team resolve maintenance issues quickly.</p>

        <form className="mt-4 space-y-3" onSubmit={handleCreate}>
          <input
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
            required
          />
          <textarea
            className="h-24 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
            required
          />
          <input
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
            required
          />
          <select
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
            value={form.priority}
            onChange={(e) => setForm((prev) => ({ ...prev, priority: e.target.value as TicketPriority }))}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button
            className="w-full rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white"
            type="submit"
          >
            Create Ticket
          </button>
        </form>

        {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900">Campus Ticket Dashboard</h2>
            <p className="text-sm text-zinc-600">Open tickets: {openCount}</p>
          </div>
          <button
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm"
            type="button"
            onClick={() => void fetchTickets()}
          >
            Refresh
          </button>
        </div>

        {loading ? <p className="text-sm text-zinc-600">Loading tickets...</p> : null}

        <div className="space-y-3">
          {tickets.map((ticket) => (
            <article key={ticket.id} className="rounded-xl border border-zinc-200 p-4">
              <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-zinc-900">{ticket.title}</h3>
                  <p className="text-sm text-zinc-600">{ticket.location}</p>
                </div>
                <span className="rounded-full bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-700">
                  {ticket.priority}
                </span>
              </div>
              <p className="text-sm text-zinc-700">{ticket.description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <select
                  className="rounded-lg border border-zinc-300 px-2 py-1 text-sm"
                  value={ticket.status}
                  onChange={(e) => void updateStatus(ticket.id, e.target.value as TicketStatus)}
                >
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
                <button
                  className="rounded-lg bg-red-600 px-3 py-1 text-sm font-semibold text-white"
                  type="button"
                  onClick={() => void removeTicket(ticket.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
          {!loading && tickets.length === 0 ? (
            <p className="text-sm text-zinc-600">No tickets found. Create one to get started.</p>
          ) : null}
        </div>
      </section>
    </div>
  );
}
