import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const session = cookieStore.get("praktikum_session");

  if (!session) {
    redirect("/login");
  }

  const user = JSON.parse(session.value);

  return (
    <main style={{ padding: "30px" }}>
      <h1>Profil Pengguna</h1>

      <hr />

      <p>
        <strong>Nama Lengkap:</strong> {user.name}
      </p>

      <p>
        <strong>NIM:</strong> {user.nim}
      </p>

      <p>
        <strong>Email:</strong> {user.email}
      </p>

      <p>
        <strong>Hak Akses:</strong> {user.role}
      </p>
    </main>
  );
}