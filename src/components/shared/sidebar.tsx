import Link from "next/link";

export function Sidebar() {
  return (
    <aside className="w-64 border-r h-full p-4 flex flex-col gap-4">
      <Link href="/dashboard" className="p-2 hover:bg-gray-100 rounded">Overview</Link>
      <Link href="/dashboard/my-docs" className="p-2 hover:bg-gray-100 rounded">My Documents</Link>
    </aside>
  );
}
