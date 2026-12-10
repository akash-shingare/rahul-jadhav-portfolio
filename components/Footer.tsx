import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a className="footer-brand" href="#top">RJ<span>.</span></a>
        <p>© {new Date().getFullYear()} Rahul Jadhav. All rights reserved.</p>
        <a href="#top">BACK TO TOP <ArrowUpRight size={14} /></a>
      </div>

      <div className="container footer-legal">
        Information on this website is for general informational
        purposes only and should not be construed as investment
        advice or a solicitation. Please verify all credentials,
        registrations and service details before publishing.
      </div>
    </footer>
  );
}
