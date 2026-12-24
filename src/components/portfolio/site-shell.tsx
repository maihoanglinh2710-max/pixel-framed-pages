import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, Download, Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { projects } from "@/lib/portfolio";

const links = [
  { title: "AI Lab", path: "/ai-lab" },
  { title: "Builder", path: "/builder" },
  { title: "About", path: "/about" },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-background focus:p-4"
      >
        Skip to content
      </a>
      <header className="site-header">
        <div className="page-width header-inner">
          <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
            Mai Hoang Linh<span className="text-primary">.</span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="navigation" data-active={pathname.startsWith("/work/")}>
                  Work <ChevronDown className="size-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-60 p-2" sideOffset={18}>
                {projects.map((project) => (
                  <DropdownMenuItem key={project.path} asChild>
                    <Link to={project.path} className="py-3">
                      {project.title}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="nav-link"
                data-active={pathname === link.path}
              >
                {link.title}
              </Link>
            ))}
            <Button variant="cv" asChild>
              <a href="https://drive.google.com/file/d/1dAXgWt70_PP44xOLcxLsKwbBZuSJXGmG/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                <Download />
                Download CV
              </a>
            </Button>
          </nav>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="page-width mobile-nav"
          >
            <span className="nav-link" data-active={pathname.startsWith("/work/")}>
              Work
            </span>
            <div className="mobile-work-links">
              {projects.map((project) => (
                <Link
                  key={project.path}
                  to={project.path}
                  className="nav-link"
                  data-active={pathname === project.path}
                  onClick={() => setMenuOpen(false)}
                >
                  {project.title}
                </Link>
              ))}
            </div>
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="nav-link"
                data-active={pathname === link.path}
                onClick={() => setMenuOpen(false)}
              >
                {link.title}
              </Link>
            ))}
            <Button variant="cv" asChild>
              <a href="https://drive.google.com/file/d/1dAXgWt70_PP44xOLcxLsKwbBZuSJXGmG/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                <Download />
                Download CV
              </a>
            </Button>
          </nav>
        )}
      </header>
      <main id="main-content" className="page-width">
        {children}
      </main>
      <footer className="site-footer">
        <div className="page-width">
          <div className="footer-top">
            <a href="mailto:maihoanglinh2710@gmail.com" className="inline-flex items-center gap-2">
              maihoanglinh2710@gmail.com <ArrowUpRight className="size-3.5 text-primary" />
            </a>
            <span className="text-muted-foreground">Ho Chi Minh City, Vietnam</span>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Mai Hoang Linh · Built with AI on Lovable</span>
            <Link to="/about" className="text-link">
              About me <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
