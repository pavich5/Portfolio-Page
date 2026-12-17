import { ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="container site-footer">
      <p>© <time suppressHydrationWarning>{new Date().getFullYear()}</time> Antonio Pavic</p>
      <a href="#home">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
    </footer>
  );
}
