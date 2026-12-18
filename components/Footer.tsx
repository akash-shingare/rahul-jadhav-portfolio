import Image from "next/image";
import { advisory, navItems, site } from "@/lib/siteData";

export default function Footer() {
  return (
    <footer className="mt-14 bg-[#0B2545] text-white">
      <div className="mx-auto max-w-[1200px] px-4 py-10 text-sm sm:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div><Image src="/sanchay-finserv-logo-light.svg" alt="Sanchay Finserv" width={160} height={44} /></div>
          <ul className="space-y-2">{navItems.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}</ul>
          <ul className="space-y-2">{advisory.map((a) => <li key={a.title}><a href="#advisory">{a.title}</a></li>)}</ul>
          <div className="space-y-2">
            <a className="block" href={site.phoneHref}>{site.phone}</a>
            {site.email && <a className="block break-all" href={`mailto:${site.email}`}>{site.email}</a>}
            <a className="block text-[#F2B93B]" href="#top">Back to top</a>
          </div>
        </div>
        <p className="mt-8 border-t border-white/20 pt-5 opacity-80">© {new Date().getFullYear()} Sanchay Finserv. All rights reserved. Information on this website is for general informational purposes only.</p>
      </div>
    </footer>
  );
}
