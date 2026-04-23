import Image from "next/image";

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/10 flex flex-col items-center justify-center gap-2 mt-24">
      <div className="flex items-center">
        <div className="w-11 h-11 p-1 rounded-full flex items-center justify-center">
          <Image
            src={"/logo.png"}
            width={500}
            height={500}
            alt="logo"
            className=""
          />
        </div>
        <span className="text-[#e8e82f] text-glow font-semibold text-lg">
          Banana Editor
        </span>
      </div>
      <p className="text-neutral-500 text-sm">Built with 💻</p>
      <p className="text-neutral-500 text-sm">
        Copyright © {new Date().getFullYear()} Banana Editor.
      </p>
    </footer>
  );
}
