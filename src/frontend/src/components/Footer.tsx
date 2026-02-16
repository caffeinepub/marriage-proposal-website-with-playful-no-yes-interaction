import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'unknown-app';

  return (
    <footer className="py-6 px-4 text-center text-sm text-rose-700 dark:text-rose-300">
      <p className="flex items-center justify-center gap-2 flex-wrap">
        <span>© {currentYear} Built with</span>
        <Heart className="h-4 w-4 fill-rose-500 text-rose-500 inline animate-pulse" />
        <span>using</span>
        <a
          href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold hover:text-rose-600 dark:hover:text-rose-400 underline underline-offset-4 transition-colors"
        >
          caffeine.ai
        </a>
      </p>
    </footer>
  );
}
