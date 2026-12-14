import Image from "next/image";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="wrap">
        <div className="footer-row">
          <a className="brand" href="#top" aria-label="Sanchay Finserv, back to top">
            <Image
              src="/sanchay-finserv-logo-light.svg"
              alt="Sanchay Finserv"
              width={149}
              height={40}
            />
          </a>
          <p className="copyright">
            &copy; {new Date().getFullYear()} Sanchay Finserv. All rights
            reserved.
          </p>
          <a className="to-top" href="#top">
            Back to top <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
        <p className="legal">
          Information on this website is for general informational purposes
          only and should not be construed as investment advice or a
          solicitation.
        </p>
      </div>
    </footer>
  );
}
