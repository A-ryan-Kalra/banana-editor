import { PlaySquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex max-w-5xl mt-10 mx-auto items-center justify-between p-5 bg-black/50 backdrop-blur-md border border-gray-800 rounded-full">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-11 h-11 p-1 rounded-full flex items-center justify-center">
            <Image
              src={"/logo.png"}
              width={500}
              height={500}
              alt="logo"
              className=""
            />
          </div>
          <span className="text-white font-semibold tracking-tight">
            Banana Editor
          </span>
        </div>
      </div>
      <div className="flex gap-x-2 p-2">
        <Link
          href="/playground"
          className="flex items-center gap-2 px-3 py-1.5 text-sm text-white bg-white/10 hover:bg-white/20 transition-colors rounded-full border border-white/5"
        >
          <PlaySquare className="w-4 h-4" />
          <span className="hidden md:inline">Playground</span>
        </Link>

        <Link
          href="https://github.com/A-ryan-Kalra/banana-editor"
          target="_blank"
          className="flex items-center gap-2 px-3 py-1.5 text-sm text-white bg-white/10 hover:bg-white/20 transition-colors rounded-full border border-white/5"
        >
          <GithubIcon className="w-4 h-4" />
        </Link>

        <Link
          href="https://ko-fi.com/support_ak"
          target="_blank"
          className="flex items-center gap-2 px-3 py-1.5 text-sm text-white bg-white/10 hover:bg-white/20 transition-colors rounded-full border border-white/5"
        >
          <span className="kofi" />
        </Link>
      </div>
    </header>
  );
}
