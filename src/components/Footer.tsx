import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="flex items-center justify-center gap-2">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by Manasi Gaur
          </p>
          <p className="text-slate-400 mt-2">
            © 2025 All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}