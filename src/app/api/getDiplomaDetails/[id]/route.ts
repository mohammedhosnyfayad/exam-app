import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

type Params = {
  params: Promise<{ id: string }>;
};

export async function GET(
  req: NextRequest,
  { params }: Params
) {
  const { id } = await params;

  const token = await getToken({ req });

  if (!token) {
    return NextResponse.json(
      { message: "Unauthorized", code: 401 },
      { status: 401 }
    );
  }

  const Responseprofile = await fetch(
    `https://exam-app.elevate-bootcamp.cloud/api/diplomas/${id}`,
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
    return NextResponse.json(
      {
        message: payload.message,
        originalStatus: Responseprofile.status,
        payload,
      },
      { status: Responseprofile.status }
    );
  }

  return NextResponse.json(payload);
}