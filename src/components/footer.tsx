import Link from "next/link";

export function Footer({ businessName }: { businessName: string }) {
  return (
    <footer className="border-t border-border-subtle px-16 py-16 text-[13px] text-text-secondary">
      <div className="flex justify-between">
        <div>&copy; {new Date().getFullYear()} {businessName} Technologies. All rights reserved.</div>
        <div className="flex gap-6">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
