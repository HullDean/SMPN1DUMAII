import { useGetProfil } from "@workspace/api-client-react";
import { MapPin, Phone, Mail, Globe, Clock } from "lucide-react";

export default function Kontak() {
  const { data: profil } = useGetProfil();

  return (
    <div>
      <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2a5298] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">Hubungi Kami</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Kontak Sekolah</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Jangan ragu untuk menghubungi kami. Kami siap membantu Anda.
          </p>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-primary mb-6">Informasi Kontak</h2>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-primary/10 rounded-full flex items-center justify-center shrink-0 text-primary">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-0.5">Alamat</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {profil?.alamat || "Jl. Pattimura No. 1, Dumai, Riau 28826"}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-primary/10 rounded-full flex items-center justify-center shrink-0 text-primary">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-0.5">Telepon</p>
                    <p className="text-muted-foreground text-sm">{profil?.telepon || "(0765) 31234"}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-primary/10 rounded-full flex items-center justify-center shrink-0 text-primary">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-0.5">Email</p>
                    <p className="text-muted-foreground text-sm break-all">{profil?.email || "smpn1dumai@gmail.com"}</p>
                  </div>
                </div>
                {profil?.website && (
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-primary/10 rounded-full flex items-center justify-center shrink-0 text-primary">
                      <Globe size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground mb-0.5">Website</p>
                      <a href={profil.website} target="_blank" rel="noopener noreferrer" className="text-primary text-sm hover:underline">
                        {profil.website}
                      </a>
                    </div>
                  </div>
                )}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-primary/10 rounded-full flex items-center justify-center shrink-0 text-primary">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-0.5">Jam Operasional</p>
                    <p className="text-muted-foreground text-sm">Senin - Sabtu</p>
                    <p className="text-muted-foreground text-sm">07.00 - 15.00 WIB</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
              <div className="flex-1 bg-gradient-to-br from-[#1e3a5f]/10 to-[#2a5298]/10 flex items-center justify-center min-h-64">
                <div className="text-center text-muted-foreground">
                  <MapPin size={56} className="mx-auto mb-3 text-primary/30" />
                  <p className="font-semibold text-primary">SMP Negeri 1 Dumai</p>
                  <p className="text-sm mt-1">{profil?.alamat || "Jl. Pattimura No. 1, Dumai, Riau"}</p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=SMP+Negeri+1+Dumai`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-sm text-primary font-semibold underline"
                  >
                    Buka di Google Maps
                  </a>
                </div>
              </div>
              <div className="p-6 border-t border-gray-100">
                <p className="text-sm text-muted-foreground text-center">
                  {profil?.nama_sekolah || "SMP Negeri 1 Dumai"} &mdash; NPSN {profil?.npsn || "10401601"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
