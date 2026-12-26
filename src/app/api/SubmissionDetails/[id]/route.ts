import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

type Props = {
  params: Promise<{ id: string }>;
};

export async function GET(
  req: NextRequest,
  { params }: Props
) {
  const { id } = await params;

  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if (!token) {
    return NextResponse.json(
      { message: "Unauthorized", code: 401 },
      { status: 401 }
    );
  }

  const Responseprofile = await fetch(
    `https://exam-app.elevate-bootcamp.cloud/api/submissions/${id}`,
    {
      method: "GET",
      headers: {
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