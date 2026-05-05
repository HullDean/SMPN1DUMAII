import { Link } from "wouter";
import { useGetProfil } from "@workspace/api-client-react";
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from "lucide-react";

export function Footer() {
  const { data: profil } = useGetProfil();

  return (
    <footer className="bg-[#1e3a5f] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              {profil?.logo ? (
                <img src={profil.logo} alt="Logo" className="w-12 h-12 object-contain bg-white rounded-full p-1" />
              ) : (
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary font-bold text-xl">
                  S1
                </div>
              )}
              <div>
                <h3 className="font-bold text-lg leading-tight uppercase">
                  {profil?.nama_sekolah || "SMP Negeri 1 Dumai"}
                </h3>
              </div>
            </div>
            <p className="text-blue-100 text-sm leading-relaxed">
              Membentuk generasi yang cerdas, berkarakter, dan berwawasan lingkungan untuk masa depan bangsa yang lebih baik.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-white/20 pb-2 inline-block">Tautan Cepat</h4>
            <ul className="space-y-3">
              <li><Link href="/profil" className="text-blue-100 hover:text-accent transition-colors">Profil Sekolah</Link></li>
              <li><Link href="/direktori/guru" className="text-blue-100 hover:text-accent transition-colors">Direktori Guru & Staff</Link></li>
              <li><Link href="/berita" className="text-blue-100 hover:text-accent transition-colors">Berita & Artikel</Link></li>
              <li><Link href="/prestasi" className="text-blue-100 hover:text-accent transition-colors">Prestasi Siswa</Link></li>
              <li><Link href="/spmb" className="text-blue-100 hover:text-accent transition-colors">Info Pendaftaran (SPMB)</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-white/20 pb-2 inline-block">Publikasi</h4>
            <ul className="space-y-3">
              <li><Link href="/pengumuman" className="text-blue-100 hover:text-accent transition-colors">Pengumuman</Link></li>
              <li><Link href="/galeri" className="text-blue-100 hover:text-accent transition-colors">Galeri Foto</Link></li>
              <li><Link href="/ekskul" className="text-blue-100 hover:text-accent transition-colors">Ekstrakurikuler</Link></li>
              <li><Link href="/kontak" className="text-blue-100 hover:text-accent transition-colors">Hubungi Kami</Link></li>
              <li><Link href="/admin" className="text-blue-100 hover:text-accent transition-colors">Login Admin</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-white/20 pb-2 inline-block">Kontak</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-accent shrink-0 mt-1" />
                <span className="text-blue-100 text-sm leading-relaxed">
                  {profil?.alamat || "Jl. Pattimura, Laksamana, Dumai Kota, Kota Dumai, Riau 28826"}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-accent shrink-0" />
                <span className="text-blue-100 text-sm">
                  {profil?.telepon || "(0765) XXXXXX"}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-accent shrink-0" />
                <span className="text-blue-100 text-sm break-all">
                  {profil?.email || "info@smpn1dumai.sch.id"}
                </span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/20 text-center text-blue-200 text-sm">
          <p>&copy; {new Date().getFullYear()} {profil?.nama_sekolah || "SMP Negeri 1 Dumai"}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
