import { useState } from "react";
import { motion } from "framer-motion";
import { useListPrestasi } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Trophy, Award } from "lucide-react";

const TINGKAT = ["Semua", "Kota", "Provinsi", "Nasional", "Internasional"];

export default function Prestasi() {
  const { data: prestasi, isLoading } = useListPrestasi();
  const [filter, setFilter] = useState("Semua");

  const filtered = (prestasi ?? []).filter((p) => filter === "Semua" || p.tingkat === filter);

  const grouped = TINGKAT.slice(1).reduce<Record<string, typeof filtered>>((acc, t) => {
    const items = filtered.filter((p) => p.tingkat === t);
    if (items.length > 0) acc[t] = items;
    return acc;
  }, {});

  return (
    <div>
      <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2a5298] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">Kebanggaan Sekolah</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Prestasi Siswa</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Berbagai pencapaian membanggakan dari peserta didik SMPN 1 Dumai.
          </p>
        </div>
      </div>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {TINGKAT.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
                  filter === t
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-foreground/80 border-gray-200 hover:border-primary hover:text-primary"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-48 rounded-xl" />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              <Trophy size={48} className="mx-auto mb-4 opacity-30" />
              <p className="text-lg">Belum ada prestasi yang tercatat.</p>
            </div>
          ) : filter !== "Semua" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p, i) => <PrestasiCard key={p.id} prestasi={p} i={i} />)}
            </div>
          ) : (
            Object.entries(grouped).map(([tingkat, items]) => (
              <div key={tingkat} className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <Award size={24} className="text-accent" />
                  <h2 className="text-2xl font-bold text-primary">Tingkat {tingkat}</h2>
                  <span className="bg-primary/10 text-primary text-sm font-semibold px-3 py-0.5 rounded-full">{items.length}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((p, i) => <PrestasiCard key={p.id} prestasi={p} i={i} />)}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

function PrestasiCard({ prestasi: p, i }: { prestasi: any; i: number }) {
  const COLORS = ["from-[#1e3a5f] to-[#2a5298]", "from-[#2a5298] to-[#1e3a5f]", "from-[#1e4a6e] to-[#1e3a5f]"];
  return (
    <motion.div
      key={p.id}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(i * 0.06, 0.5) }}
      className={`bg-gradient-to-br ${COLORS[i % COLORS.length]} rounded-xl p-6 text-white shadow-sm`}
    >
      <div className="flex items-start justify-between mb-3">
        <Trophy size={24} className="text-accent shrink-0" />
        <div className="flex flex-col items-end gap-1">
          <Badge className="bg-accent text-accent-foreground text-xs font-semibold">{p.tingkat}</Badge>
          {p.kategori && <Badge variant="outline" className="border-white/30 text-white text-xs">{p.kategori}</Badge>}
        </div>
      </div>
      <h3 className="font-bold text-lg leading-snug mb-2">{p.judul}</h3>
      {p.deskripsi && <p className="text-blue-200 text-sm leading-relaxed">{p.deskripsi}</p>}
      {p.tanggal && (
        <p className="text-blue-300 text-xs mt-4">
          {new Date(p.tanggal).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
        </p>
      )}
    </motion.div>
  );
}
