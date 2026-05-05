import { useState } from "react";
import { motion } from "framer-motion";
import { useListGuru } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Users } from "lucide-react";

function initials(name: string) {
  return name.split(" ").slice(0, 2).map(n => n[0]).join("").toUpperCase();
}

const COLORS = [
  "from-[#1e3a5f] to-[#2a5298]",
  "from-[#2a5298] to-[#1e3a5f]",
  "from-[#1e3a5f] to-[#c9a84c]",
  "from-[#0f2942] to-[#1e3a5f]",
];

export default function DirekturiGuru() {
  const { data: gurus, isLoading } = useListGuru();
  const [search, setSearch] = useState("");
  const [filterMapel, setFilterMapel] = useState("Semua");

  const activeGurus = gurus?.filter((g) => g.is_active) ?? [];

  const mapelOptions = ["Semua", ...Array.from(new Set(activeGurus.map((g) => g.mata_pelajaran).filter(Boolean)))];

  const filtered = activeGurus.filter((g) => {
    const matchSearch = !search || [g.nama, g.mata_pelajaran, g.jabatan, g.nip]
      .some((v) => v?.toLowerCase().includes(search.toLowerCase()));
    const matchMapel = filterMapel === "Semua" || g.mata_pelajaran === filterMapel;
    return matchSearch && matchMapel;
  });

  return (
    <div>
      <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2a5298] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">Tim Pengajar</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Direktori Guru & Staff</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Tenaga pendidik profesional dan berdedikasi tinggi dalam membimbing peserta didik.
          </p>
        </div>
      </div>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Cari nama, mata pelajaran, atau NIP..."
                className="pl-10 h-12 bg-white border-gray-200 text-base"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {mapelOptions.slice(0, 8).map((m) => (
                <button
                  key={m}
                  onClick={() => setFilterMapel(m)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                    filterMapel === m
                      ? "bg-primary text-white border-primary"
                      : "bg-white text-foreground/80 border-gray-200 hover:border-primary hover:text-primary"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Count */}
          <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
            <Users size={16} />
            <span>Menampilkan {filtered.length} dari {activeGurus.length} pendidik</span>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-64 rounded-xl" />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              <Users size={48} className="mx-auto mb-4 opacity-30" />
              <p className="text-lg">Tidak ada pendidik yang sesuai pencarian.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((guru, i) => (
                <motion.div
                  key={guru.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.05, 0.4) }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100 group"
                >
                  <div className={`h-32 bg-gradient-to-br ${COLORS[i % COLORS.length]} flex items-center justify-center relative overflow-hidden`}>
                    {guru.foto ? (
                      <img src={guru.foto} alt={guru.nama ?? ""} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-4xl font-bold text-white/80">{initials(guru.nama ?? "GR")}</span>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-black/30 to-transparent" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-foreground leading-tight text-base group-hover:text-primary transition-colors">
                      {guru.nama}
                    </h3>
                    {guru.nip && (
                      <p className="text-xs text-muted-foreground mt-1">NIP: {guru.nip}</p>
                    )}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {guru.mata_pelajaran && (
                        <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
                          {guru.mata_pelajaran}
                        </Badge>
                      )}
                      {guru.jabatan && guru.jabatan !== "Guru" && (
                        <Badge variant="secondary" className="bg-accent/20 text-foreground text-xs">
                          {guru.jabatan}
                        </Badge>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
