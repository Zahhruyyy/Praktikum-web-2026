import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email } = await req.json();

  const user = {
    name: "Naila Azzahra",
    nim: "2406013",
    email,
    role: "Mahasiswa",
  };

  (await cookies()).set(
    "praktikum_session",
    JSON.stringify(user),
    {
      httpOnly: true,
      path: "/",
    }
  );

  return NextResponse.json({ success: true });
}