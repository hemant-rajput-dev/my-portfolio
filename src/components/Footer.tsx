import { portfolio } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© 2026 {portfolio.name}. All rights reserved.</p>
        <p>Designed & built with Next.js and TypeScript.</p>
      </div>
    </footer>
  );
}
