import { supabase } from "./supabase";
import type { ValidRequest } from "./requestValidation";
import type { Request } from "../components/RequestCard";

type RequestRow = {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  budget: string | null;
  request_type: string;
  created_at: string;
};

function timeAgo(iso: string): string {
  const minutes = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Yesterday";
  return `${days} days ago`;
}

function toCard(row: RequestRow): Request {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    location: row.location,
    budget:
      row.budget ??
      (row.request_type === "free"
        ? "Free"
        : row.request_type === "recommendation"
          ? "Recommendation"
          : "Flexible"),
    posted: timeAgo(row.created_at),
  };
}

/** Newest open requests. Row-level security limits this to what the signed-in user may see. */
export async function fetchOpenRequests(limit = 50): Promise<Request[]> {
  const { data, error } = await supabase
    .from("requests")
    .select("id, title, description, category, location, budget, request_type, created_at")
    .eq("status", "open")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []).map(toCard);
}

/** author_id and status are set by the database (auth.uid() and 'open'). */
export async function createRequest(request: ValidRequest): Promise<void> {
  const { error } = await supabase.from("requests").insert(request);
  if (error) throw error;
}
