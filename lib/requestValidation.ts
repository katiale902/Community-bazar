// Mirrors the check constraints on public.requests so users see errors before the database rejects a row.
export const REQUEST_TYPES = ["free", "paid", "recommendation"] as const;
export type RequestType = (typeof REQUEST_TYPES)[number];

export type RequestDraft = {
  title: string;
  description: string;
  category: string;
  location: string;
  budget?: string;
  requestType: RequestType;
};

export type ValidRequest = {
  title: string;
  description: string;
  category: string;
  location: string;
  budget: string | null;
  request_type: RequestType;
};

export function validateRequest(input: RequestDraft): ValidRequest {
  const title = input.title.trim();
  const description = input.description.trim();
  const category = input.category.trim();
  const location = input.location.trim();
  const budget = input.budget?.trim() || null;
  if (title.length < 3 || title.length > 100) throw new Error("Title must contain 3–100 characters.");
  if (description.length < 10 || description.length > 2000) throw new Error("Description must contain 10–2000 characters.");
  if (!category || category.length > 80) throw new Error("Choose a valid category.");
  if (location.length < 2 || location.length > 120) throw new Error("Location must contain 2–120 characters.");
  if (budget !== null && budget.length > 40) throw new Error("Budget must be 40 characters or fewer.");
  if (!REQUEST_TYPES.includes(input.requestType)) throw new Error("Choose a valid request type.");
  return { title, description, category, location, budget, request_type: input.requestType };
}
