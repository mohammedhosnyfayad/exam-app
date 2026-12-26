export async function ApigetExam({ id }: { id: string }) {
  const response = await fetch(`/api/exam/${id}`);

  const data = await response.json();
console.log(response.status, data);

  if (!response.ok) {
    console.log("QUESTIONS ERROR:", JSON.stringify(data, null, 2));
    throw new Error(data.message || "Failed");
  }

  return data;
}