import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { useGetProfil } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const { data: profil } = useGetProfil();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b' : 'bg-white border-b'}`}>
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" onClick={closeMenu} className="flex items-center gap-3">
          {profil?.logo ? (
            <img src={profil.logo} alt="Logo" className="w-12 h-12 object-contain" />
          ) : (
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
              S1
            </div>
          )}
          <div className="flex flex-col">
            <span className="font-bold text-lg leading-tight text-primary uppercase tracking-wide">
              {profil?.nama_sekolah || "SMP Negeri 1 Dumai"}
            </span>
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-widest">
              Terakreditasi A
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-3">
          <NavLink href="/" active={location === "/"}>Beranda</NavLink>
          
          <div className="relative group">
            <button className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-primary ${location.startsWith("/profil") ? "text-primary" : "text-foreground/80"}`}>
              Profil <ChevronDown className="w-4 h-4" />
            </button>
            <div className="absolute top-full left-0 w-48 bg-white shadow-md border rounded-md py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              <DropdownLink href="/profil">Tentang Sekolah</DropdownLink>
              <DropdownLink href="/profil#visi-misi">Visi & Misi</DropdownLink>
              <DropdownLink href="/profil#struktur">Struktur Organisasi</DropdownLink>
            </div>
          </div>

          <NavLink href="/direktori/guru" active={location.startsWith("/direktori")}>Direktori</NavLink>

          <div className="relative group">
            <button className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-primary ${["/ekskul", "/prestasi"].some(p => location.startsWith(p)) ? "text-primary" : "text-foreground/80"}`}>
              Kesiswaan <ChevronDown className="w-4 h-4" />
            </button>
            <div className="absolute top-full left-0 w-48 bg-white shadow-md border rounded-md py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              <DropdownLink href="/ekskul">Ekstrakurikuler</DropdownLink>
              <DropdownLink href="/prestasi">Prestasi</DropdownLink>
            </div>
          </div>

          <div className="relative group">
            <button className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-primary ${["/berita", "/galeri", "/pengumuman"].some(p => location.startsWith(p)) ? "text-primary" : "text-foreground/80"}`}>
              Publikasi <ChevronDown className="w-4 h-4" />
            </button>
            <div className="absolute top-full left-0 w-48 bg-white shadow-md border rounded-md py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              <DropdownLink href="/berita">Berita & Artikel</DropdownLink>
              <DropdownLink href="/galeri">Galeri Foto</DropdownLink>
              <DropdownLink href="/pengumuman">Pengumuman</DropdownLink>
            </div>
          </div>

          <NavLink href="/kontak" active={location === "/kontak"}>Kontak</NavLink>
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Link href="/spmb">
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-full px-6 shadow-sm">
              Info SPMB
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-border/50 shadow-lg absolute top-full left-0 w-full p-4 flex flex-col gap-2 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <MobileNavLink href="/" onClick={closeMenu}>Beranda</MobileNavLink>
          <MobileNavLink href="/profil" onClick={closeMenu}>Profil Sekolah</MobileNavLink>
          <MobileNavLink href="/direktori/guru" onClick={closeMenu}>Direktori Guru</MobileNavLink>
          <MobileNavLink href="/ekskul" onClick={closeMenu}>Ekstrakurikuler</MobileNavLink>
          <MobileNavLink href="/prestasi" onClick={closeMenu}>Prestasi</MobileNavLink>
          <MobileNavLink href="/berita" onClick={closeMenu}>Berita</MobileNavLink>
          <MobileNavLink href="/galeri" onClick={closeMenu}>Galeri</MobileNavLink>
          <MobileNavLink href="/pengumuman" onClick={closeMenu}>Pengumuman</MobileNavLink>
          <MobileNavLink href="/kontak" onClick={closeMenu}>Kontak</MobileNavLink>
          <Link href="/spmb" onClick={closeMenu} className="mt-4">
            <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
              Info SPMB
            </Button>
          </Link>
        </div>
      )}
    </header>
  );
}

function NavLink({ href, active, children }: { href: string, active: boolean, children: React.ReactNode }) {
  return (
    <Link href={href} className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-primary ${active ? "text-primary font-semibold" : "text-foreground/80"}`}>
      {children}
    </Link>
  );
}

function DropdownLink({ href, children }: { href: string, children: React.ReactNode }) {
  return (
    <Link href={href} className="block px-4 py-2 text-sm text-foreground/80 hover:bg-primary/5 hover:text-primary transition-colors">
      {children}
    </Link>
  );
}

function MobileNavLink({ href, onClick, children }: { href: string, onClick: () => void, children: React.ReactNode }) {
  return (
    <Link href={href} onClick={onClick} className="block px-4 py-3 text-base font-medium rounded-md hover:bg-primary/5 hover:text-primary transition-colors border-b border-border/50 last:border-0">
      {children}
    </Link>
  );
}
