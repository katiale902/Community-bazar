export type RequestDraft = { title: string; description: string; category: string };
export function validateRequest(input: RequestDraft): RequestDraft {
  const title = input.title.trim();
  const description = input.description.trim();
  const category = input.category.trim();
  if (title.length < 3 || title.length > 100) throw new Error('Title must contain 3–100 characters.');
  if (description.length < 10 || description.length > 2000) throw new Error('Description must contain 10–2000 characters.');
  if (!category || category.length > 80) throw new Error('Choose a valid category.');
  return { title, description, category };
}
