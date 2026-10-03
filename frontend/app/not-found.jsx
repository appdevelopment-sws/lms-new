"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F4FDFE] text-[#0F6F7C] p-6 text-center">
      <h1 className="text-8xl font-black text-[#178F9E]">404</h1>
      <h2 className="text-2xl font-bold text-gray-900 mt-4 mb-2">Page Not Found</h2>
      <p className="text-gray-600 max-w-md mb-8 text-sm">
        Sorry, the page you are looking for does not exist or has been moved.
      </p>
      <Link href="/">
        <Button className="rounded-full px-6 py-2.5 bg-[#178F9E] hover:bg-[#0F6F7C] text-white gap-2 font-semibold">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Button>
      </Link>
    </div>
  );
}
