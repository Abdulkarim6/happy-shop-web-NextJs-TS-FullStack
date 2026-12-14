"use client";
import { useSession } from "next-auth/react";
import Link from "next/link";

const DashboardList = () => {
  const { data: session, status } = useSession();

  if (
    status !== "authenticated" ||
    (session?.user?.role !== "admin" && session?.user?.role !== "demoAdmin")
  ) {
    return null;
  }

  return (
    <Link className="bg-white px-2 py-1.5 rounded" href="/dashboard">
      Dashboard
    </Link>
  );
};

export default DashboardList;
