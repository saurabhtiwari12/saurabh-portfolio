import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 mt-16">
      <div className="max-w-6xl mx-auto px-6 py-6
        flex flex-col md:flex-row items-center
        justify-between gap-3 text-sm text-zinc-500">

        <p>
          © {new Date().getFullYear()} Saurabh Tiwari.
          All rights reserved.
        </p>

        <p className="flex items-center gap-2">
          Built with React & Tailwind CSS
          <Heart size={14} className="text-violet-400" />
        </p>
      </div>
    </footer>
  );
}