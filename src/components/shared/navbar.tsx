import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="border-b p-4 flex items-center justify-between">
      <Link href="/" className="font-bold text-xl">AI Study Companion</Link>
      <div className="flex gap-4">
        <Link href="/dashboard">Dashboard</Link>
        <Button variant="ghost" size="sm">Logout</Button>
      </div>
    </nav>
  );
}
