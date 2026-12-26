"use server"

import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

type Params = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, { params }: Params) {
  const { id } = await params;
  const token = await getToken({ req });

  if (!token?.token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const response = await fetch(
    `https://exam-app.elevate-bootcamp.cloud/api/questions/exam/${id}`,
    { headers: { Authorization: `Bearer ${token.token}` } }
  );

  const payload = await response.json().catch(() => ({ message: "Invalid response" }));

  return NextResponse.json(payload, { status: response.status });
}