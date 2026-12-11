import { FacebookIcon, InstagramIcon, Logo, XIcon, YoutubeIcon } from "@/components/ui/Icons";

const NAV = [["Home", "#top"], ["Matches", "#matches"], ["Stadiums", "#top"], ["About", "#features"]];
const LEGAL = [["About", "#features"], ["Contact", "#"], ["Privacy Policy", "#"], ["Terms", "#"]];
const SOCIAL = [["X", XIcon], ["Instagram", InstagramIcon], ["YouTube", YoutubeIcon], ["Facebook", FacebookIcon]] as const;

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 bg-bg2 px-5 py-14 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.4fr_1fr_1fr_auto]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted">Explore the stadium in 3D before you choose your seat.</p>
        </div>
        <nav aria-label="Footer">
          <p className="label mb-3">Explore</p>
          <ul className="grid gap-2 text-sm text-white/75">{NAV.map(([l, h]) => <li key={l}><a className="hover:text-white" href={h}>{l}</a></li>)}</ul>
        </nav>
        <nav aria-label="Company">
          <p className="label mb-3">Company</p>
          <ul className="grid gap-2 text-sm text-white/75">{LEGAL.map(([l, h]) => <li key={l}><a className="hover:text-white" href={h}>{l}</a></li>)}</ul>
        </nav>
        <div>
          <p className="label mb-3">Follow</p>
          <ul className="flex gap-2">
            {SOCIAL.map(([name, Icon]) => (
              <li key={name}>
                <a href="#" aria-label={name} className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-accent hover:text-white">
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-wrap justify-between gap-3 border-t border-white/5 pt-6 text-xs text-muted">
        <p>© 2026 STADIUMX</p>
        <p>Demo experience — venue, teams, prices and availability are fictional.</p>
      </div>
    </footer>
  );
}
