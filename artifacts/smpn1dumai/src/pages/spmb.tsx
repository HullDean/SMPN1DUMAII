import { motion } from "framer-motion";
import { useGetSpmbInfo } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Calendar, Users, ExternalLink, FileText } from "lucide-react";

export default function Spmb() {
  const { data: spmb, isLoading } = useGetSpmbInfo();

  if (isLoading) return (
    <div className="py-16 container mx-auto px-4 space-y-6 max-w-3xl">
      {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 w-full" />)}
    </div>
  );

  if (!spmb) return (
    <div className="py-32 container mx-auto px-4 text-center text-muted-foreground">
      <p className="text-xl">Informasi SPMB belum tersedia.</p>
    </div>
  );

  return (
    <div>
      <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2a5298] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">Penerimaan Siswa Baru</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{spmb.judul}</h1>
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            {spmb.is_active && (
              <Badge className="bg-green-500 text-white px-4 py-1.5 text-sm font-semibold">Pendaftaran Dibuka</Badge>
            )}
            {spmb.kuota && (
              <Badge className="bg-accent text-accent-foreground px-4 py-1.5 text-sm font-semibold">
                Kuota {spmb.kuota} Siswa
              </Badge>
            )}
          </div>
        </div>
      </div>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Date & Quota Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              { icon: <Calendar size={28} />, label: "Tanggal Buka", value: spmb.tanggal_buka ? new Date(spmb.tanggal_buka).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "-" },
              { icon: <Calendar size={28} />, label: "Tanggal Tutup", value: spmb.tanggal_tutup ? new Date(spmb.tanggal_tutup).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "-" },
              { icon: <Users size={28} />, label: "Kuota Tersedia", value: spmb.kuota ? `${spmb.kuota} Siswa` : "-" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 text-primary">{item.icon}</div>
                <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                <p className="font-bold text-lg text-primary">{item.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Content */}
          {spmb.konten && (
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 mb-6">
              <h2 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                <FileText size={20} /> Informasi Umum
              </h2>
              <p className="text-foreground/70 leading-relaxed whitespace-pre-line">{spmb.konten}</p>
            </div>
          )}

          {/* Persyaratan */}
          {spmb.persyaratan && (
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 mb-6">
              <h2 className="text-xl font-bold text-primary mb-6">Persyaratan Pendaftaran</h2>
              <div className="space-y-3">
                {spmb.persyaratan.split("\n").filter(Boolean).map((line, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-accent shrink-0 mt-0.5" />
                    <p className="text-foreground/80 leading-relaxed">{line.replace(/^\d+\.\s*/, "")}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          {spmb.link_pendaftaran && spmb.is_active && (
            <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2a5298] rounded-xl p-8 text-white text-center">
              <h2 className="text-2xl font-bold mb-2">Siap Mendaftar?</h2>
              <p className="text-blue-100 mb-6">Klik tombol di bawah untuk mengakses portal pendaftaran online.</p>
              <a href={spmb.link_pendaftaran} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold rounded-full px-10 shadow-xl gap-2">
                  Daftar Sekarang <ExternalLink size={18} />
                </Button>
              </a>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
