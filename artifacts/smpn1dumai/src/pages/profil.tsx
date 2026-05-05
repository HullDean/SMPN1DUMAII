import { motion } from "framer-motion";
import { useGetProfil } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Award, BookOpen, Users, School } from "lucide-react";

export default function Profil() {
  const { data: profil, isLoading } = useGetProfil();

  if (isLoading) return (
    <div className="py-16 container mx-auto px-4 space-y-6">
      {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-24 w-full" />)}
    </div>
  );

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2a5298] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">Tentang Kami</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{profil?.nama_sekolah || "SMP Negeri 1 Dumai"}</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Berdiri sejak {profil?.tahun_berdiri || "1964"} — Sekolah Unggulan Kota Dumai
          </p>
          {profil?.akreditasi && (
            <Badge className="mt-4 bg-accent text-accent-foreground text-base px-5 py-2 rounded-full font-bold shadow-lg">
              Akreditasi {profil.akreditasi}
            </Badge>
          )}
        </div>
      </div>

      {/* Info Singkat */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: <School size={28} />, label: "NPSN", value: profil?.npsn || "-" },
              { icon: <Award size={28} />, label: "Akreditasi", value: profil?.akreditasi || "A" },
              { icon: <BookOpen size={28} />, label: "Tahun Berdiri", value: profil?.tahun_berdiri || "1964" },
              { icon: <Users size={28} />, label: "Status", value: "Negeri" },
            ].map((item, i) => (
              <div key={i} className="p-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 text-primary">{item.icon}</div>
                <div className="font-bold text-lg text-primary">{item.value}</div>
                <div className="text-sm text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sambutan Kepala Sekolah */}
      {profil?.sambutan_kepsek && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row gap-10 items-center">
                <div className="shrink-0 text-center">
                  <div className="w-36 h-36 bg-gradient-to-br from-[#1e3a5f] to-[#2a5298] rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
                    {profil.foto_kepsek ? (
                      <img src={profil.foto_kepsek} alt="Kepala Sekolah" className="w-full h-full object-cover rounded-full" />
                    ) : (
                      <span className="text-white text-4xl font-bold">KS</span>
                    )}
                  </div>
                  <p className="font-bold text-primary text-lg">{profil.kepala_sekolah}</p>
                  <p className="text-sm text-muted-foreground">Kepala Sekolah</p>
                </div>
                <div>
                  <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-2">Sambutan</p>
                  <h2 className="text-3xl font-bold text-primary mb-4">Pesan Kepala Sekolah</h2>
                  <div className="text-foreground/70 leading-relaxed whitespace-pre-line text-base italic border-l-4 border-accent pl-6">
                    {profil.sambutan_kepsek}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Visi & Misi */}
      <section id="visi-misi" className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-2">Arah & Tujuan</p>
            <h2 className="text-3xl font-bold text-primary">Visi & Misi</h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#1e3a5f] to-[#2a5298] rounded-2xl p-8 text-white mb-8 shadow-xl"
          >
            <h3 className="text-xl font-bold text-accent mb-4 uppercase tracking-wide">Visi</h3>
            <p className="text-blue-100 text-lg leading-relaxed">{profil?.visi}</p>
          </motion.div>

          {profil?.misi && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm"
            >
              <h3 className="text-xl font-bold text-primary mb-6 uppercase tracking-wide">Misi</h3>
              <div className="space-y-3">
                {profil.misi.split("\n").filter(Boolean).map((line, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-accent shrink-0 mt-0.5" />
                    <p className="text-foreground/80 leading-relaxed">{line.replace(/^\d+\.\s*/, "")}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Sejarah */}
      {profil?.sejarah && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center mb-10">
              <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-2">Latar Belakang</p>
              <h2 className="text-3xl font-bold text-primary">Sejarah Singkat</h2>
            </div>
            <p className="text-foreground/70 leading-relaxed text-lg">{profil.sejarah}</p>
          </div>
        </section>
      )}

      {/* Identitas Sekolah */}
      <section id="struktur" className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-10">
            <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-2">Data Resmi</p>
            <h2 className="text-3xl font-bold text-primary">Identitas Sekolah</h2>
          </div>
          <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
            {[
              ["Nama Sekolah", profil?.nama_sekolah],
              ["NPSN", profil?.npsn],
              ["Akreditasi", profil?.akreditasi],
              ["Tahun Berdiri", profil?.tahun_berdiri],
              ["Kepala Sekolah", profil?.kepala_sekolah],
              ["Alamat", profil?.alamat],
              ["Telepon", profil?.telepon],
              ["Email", profil?.email],
              ["Website", profil?.website],
            ].map(([label, value], i) => (
              <div key={i} className={`flex ${i % 2 === 0 ? "bg-gray-50" : "bg-white"} px-6 py-4`}>
                <span className="font-semibold text-primary w-48 shrink-0">{label}</span>
                <span className="text-foreground/80">{value || "-"}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
