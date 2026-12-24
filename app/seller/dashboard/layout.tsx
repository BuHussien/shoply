import Leftbar from "@/components/Leftbar";
import Logout from "@/components/Logout";
import Image from "next/image";
import { ReactNode, Suspense } from "react";
import { SellerUserBadge } from "./seller-user-badge";

const menuItems = [
  { name: "Orders", icon: "ShoppingCart", path: "/seller/dashboard" },
  { name: "Products", icon: "Package", path: "/seller/dashboard/products" },
  { name: "Categories", icon: "Grid2x2PlusIcon", path: "/seller/dashboard/categories" },
];

export default function SellerDashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gray-50">
      <header className="flex-none flex justify-between items-center px-6 py-4 bg-white shadow-md">
        <div className="flex items-center gap-3">
          <Image src="/images/logo.png" alt="Logo" width={40} height={40} className="object-contain" />
          <h1 className="text-lg font-semibold text-green-600 tracking-wide">Seller</h1>
        </div>
        <div className="flex items-center space-x-3">
          <Image src="/images/user.png" alt="user" width={30} height={30} className="object-contain" />
          <Suspense fallback={<div className="h-7 w-48 rounded-md bg-gray-200 animate-pulse" />}>
            <SellerUserBadge />
          </Suspense>
          <Logout path="/seller" />
        </div>
      </header>
      <div className="flex flex-1 overflow-hidden">
        <div className="h-full flex-none">
          <Suspense fallback={<aside className="w-64 h-full bg-white border-r shadow-sm p-4" />}>
            <Leftbar menuItems={menuItems} />
          </Suspense>
        </div>
        <main className="flex-1 h-full overflow-y-auto p-6 bg-gray-50">
          <Suspense fallback={<p>Loading…</p>}>{children}</Suspense>
        </main>
      </div>
    </div>
  );
}