"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HomeIcon, UsersIcon } from "@heroicons/react/24/outline";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col gap-6">
      {/* Home */}
      <Link href="/">
        <HomeIcon
          className={`h-6 w-6 ${
            pathname === "/" ? "text-blue-600" : "text-gray-600"
          }`}
        />
      </Link>

      {/* Investors */}
      <Link href="/investors">
        <UsersIcon
          className={`h-6 w-6 ${
            pathname === "/investors" ? "text-blue-600" : "text-gray-600"
          }`}
        />
      </Link>
    </div>
  );
}
