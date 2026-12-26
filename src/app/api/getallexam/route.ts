"use server"

import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";


export async function GET(req: NextRequest) {
  const token = await getToken({ req });

        const { searchParams } = new URL(req.url);

  const page = searchParams.get("page") || "1";
  const limit = searchParams.get("limit") || "12";


  if (!token?.token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const response = await fetch(
    `https://exam-app.elevate-bootcamp.cloud/api/exams?page=${page}&limit=${limit}`,
    { headers: { Authorization: `Bearer ${token.token}` } }
  );

  const payload = await response.json().catch(() => ({ message: "Invalid response" }));

  return NextResponse.json(payload, { status: response.status });
}