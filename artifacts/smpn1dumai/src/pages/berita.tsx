import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useListBerita } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Search, BookOpen, Eye } from "lucide-react";

const CATEGORIES = ["Semua", "Prestasi", "Kegiatan", "Pengumuman", "Akademik"];

export default function Berita() {
  const [search, setSearch] = useState("");
  const [kategori, setKategori] = useState("Semua");
  const { data: berita, isLoading } = useListBerita({ kategori: kategori === "Semua" ? undefined : kategori });

  const filtered = (berita?.data ?? []).filter((b) => {
    if (!search) return true;
    return b.judul?.toLowerCase().includes(search.toLowerCase()) || b.konten?.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div>
      <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2a5298] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">Informasi</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Berita & Artikel</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Informasi terkini seputar kegiatan, prestasi, dan pengumuman SMPN 1 Dumai.
          </p>
        </div>
      </div>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Cari berita..."
                className="pl-10 h-12 bg-white border-gray-200"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setKategori(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                    kategori === cat
                      ? "bg-primary text-white border-primary"
                      : "bg-white text-foreground/80 border-gray-200 hover:border-primary hover:text-primary"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-80 rounded-xl" />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              <BookOpen size={48} className="mx-auto mb-4 opacity-30" />
              <p className="text-lg">Belum ada berita yang ditemukan.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.05, 0.4) }}
                >
                  <Link href={`/berita/${item.id}`}>
                    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group border border-gray-100 h-full flex flex-col">
                      <div className="h-48 overflow-hidden bg-gray-100 shrink-0">
                        {item.gambar ? (
                          <img src={item.gambar} alt={item.judul ?? ""} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary">
                            <BookOpen size={48} />
                          </div>
                        )}
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="secondary" className="bg-primary/10 text-primary text-xs font-medium">
                            {item.kategori}
                          </Badge>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Eye size={12} /> {item.dilihat ?? 0}
                          </span>
                        </div>
                        <h3 className="font-bold text-foreground line-clamp-2 group-hover:text-primary transition-colors flex-1">
                          {item.judul}
                        </h3>
                        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                          <span>{item.penulis}</span>
                          <span>{item.created_at ? new Date(item.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) : ""}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
