interface NavBarProps {
  solid: boolean;
}

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

function handleNavEnter(e: React.MouseEvent<HTMLAnchorElement>) {
  e.currentTarget.style.color = "var(--km-amber)";
}

function handleNavLeave(e: React.MouseEvent<HTMLAnchorElement>) {
  e.currentTarget.style.color = "rgba(240,237,232,0.6)";
}

export default function NavBar({ solid }: NavBarProps) {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: solid ? "rgba(10,10,11,0.92)" : "transparent",
        backdropFilter: solid ? "blur(20px)" : "none",
        borderBottom: solid ? "1px solid rgba(255,255,255,0.06)" : "none",
        padding: solid ? "0.75rem 0" : "1.5rem 0",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#hero"
          className="font-display font-black text-xl tracking-tight"
          style={{ color: "var(--km-amber)" }}
        >
          GK
        </a>
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
                className="font-body text-sm tracking-[0.1em] uppercase transition-colors duration-200"
                style={{ color: "rgba(240,237,232,0.6)" }}
                onMouseEnter={handleNavEnter}
                onMouseLeave={handleNavLeave}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div
          className="md:hidden flex flex-col gap-1.5 cursor-pointer"
          aria-label="Menu"
        >
          <span
            className="block w-6 h-px"
            style={{ background: "var(--km-text)" }}
          />
          <span
            className="block w-4 h-px"
            style={{ background: "var(--km-text)" }}
          />
          <span
            className="block w-6 h-px"
            style={{ background: "var(--km-text)" }}
          />
        </div>
      </div>
    </nav>
  );
}
