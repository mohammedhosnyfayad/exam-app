export async function ApigetExam({ id }: { id: string }) {
  const response = await fetch(`/api/exam/${id}`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed");
  }

  return data;
}