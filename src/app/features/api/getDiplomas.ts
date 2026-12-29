export async function getDiplomas(
  page: number,
  limit: number,
  sortBy?: string,
  sortOrder?: string,
  immutable?: boolean,
  search?: string
) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (sortBy) params.append("sortBy", sortBy);
  if (sortOrder) params.append("sortOrder", sortOrder);

  if (immutable !== undefined) {
    params.append("immutable", String(immutable));
  }

  if (search) params.append("search", search);

  const response = await fetch(`/api/diplomas?${params}`);

  if (!response.ok) {
    throw new Error("failed");
  }

  return await response.json();
}