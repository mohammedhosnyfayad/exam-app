
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const page = searchParams.get("page") || "1";
  const limit = searchParams.get("limit") || "12";
  const sortBy = searchParams.get("sortBy") || "createdAt";
  const sortOrder = searchParams.get("sortOrder") || "desc";
  const immutable = searchParams.get("immutable");
  const search = searchParams.get("search") || "";

  const token = await getToken({ req });

  if (!token) {
    return NextResponse.json(
      { message: "Unauthorized", code: 401 },
      { status: 401 }
    );
  }

  const params = new URLSearchParams({
    page,
    limit,
    sortBy,
    sortOrder,
  });

  if (immutable !== null) {
    params.append("immutable", immutable);
  }

  if (search) {
    params.append("search", search);
  }

  const Responseprofile = await fetch(
    `https://exam-app.elevate-bootcamp.cloud/api/diplomas?${params}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token.token}`,
      },
    }
  );

  const payload = await Responseprofile.json();

  if (!Responseprofile.ok || payload.success === false) {
    return NextResponse.json(payload, {
      status: Responseprofile.status,
    });
  }

  return NextResponse.json(payload);
}
