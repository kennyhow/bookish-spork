"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showMenu?: boolean;
}

export function Header({ title, showBack = false, showMenu = false }: HeaderProps) {
  const router = useRouter();
  
  return (
    <header className="sticky top-0 z-50 bg-[var(--bg-primary)]/95 backdrop-blur-sm border-b border-[var(--border)]">
      <div className="content-container flex items-center justify-between h-14">
        {/* Left: Back button or spacer */}
        <div className="w-10">
          {showBack && (
            <button
              onClick={() => router.back()}
              className="p-2 -ml-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              aria-label="Go back"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                />
              </svg>
            </button>
          )}
        </div>
        
        {/* Center: Title */}
        <div className="flex-1 text-center">
          {title && (
            <h1 className="font-japanese text-base font-medium text-[var(--text-primary)]">
              {title}
            </h1>
          )}
        </div>
        
        {/* Right: Menu or spacer */}
        <div className="w-10">
          {showMenu && (
            <Link
              href="/archive"
              className="p-2 -mr-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              aria-label="Archive"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
