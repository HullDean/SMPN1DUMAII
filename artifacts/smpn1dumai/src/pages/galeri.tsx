import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useListGaleri } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { X, ZoomIn, Image } from "lucide-react";

const CATEGORIES = ["Semua", "Kegiatan", "Prestasi", "Fasilitas", "Olahraga", "Sosial", "Pramuka"];

export default function Galeri() {
  const { data: galeri, isLoading } = useListGaleri();
  const [kategori, setKategori] = useState("Semua");
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);

  const filtered = (galeri?.data ?? []).filter((g) => kategori === "Semua" || g.kategori === kategori);

  return (
    <div>
      <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2a5298] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">Dokumentasi</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Galeri Foto</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Kumpulan dokumentasi kegiatan dan fasilitas SMP Negeri 1 Dumai.
          </p>
        </div>
      </div>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setKategori(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
                  kategori === cat
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-foreground/80 border-gray-200 hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="aspect-video rounded-xl" />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              <Image size={48} className="mx-auto mb-4 opacity-30" />
              <p className="text-lg">Belum ada foto dalam kategori ini.</p>
            </div>
          ) : (
            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: Math.min(i * 0.04, 0.4) }}
                  className="break-inside-avoid group cursor-pointer relative rounded-xl overflow-hidden bg-gray-100 shadow-sm hover:shadow-md transition-all"
                  onClick={() => setLightbox({ src: item.gambar ?? "", title: item.judul ?? "" })}
                >
                  {item.gambar && (
                    <img src={item.gambar} alt={item.judul ?? ""} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  )}
                  <div className="absolute inset-0 bg-[#1e3a5f]/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-3">
                    <ZoomIn size={24} className="text-white mb-2" />
                    <p className="text-white text-sm font-medium text-center leading-tight">{item.judul}</p>
                    {item.kategori && <p className="text-accent text-xs mt-1">{item.kategori}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center text-white transition-colors"
              onClick={() => setLightbox(null)}
            >
              <X size={20} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightbox.src}
              alt={lightbox.title}
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            {lightbox.title && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-center">
                <p className="font-semibold text-lg">{lightbox.title}</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
