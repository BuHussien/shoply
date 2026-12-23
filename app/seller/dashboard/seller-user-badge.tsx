import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";

export async function SellerUserBadge() {
  const session = await getServerSession(authOptions);
  const email = session?.user?.email;

  return (
    <h1 className="text-base font-semibold text-black bg-gray-200 px-2 py-0.5 rounded-md">
      {email}
    </h1>
  );
}