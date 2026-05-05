import { motion } from "framer-motion";
import { useListEkskul } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Clock, User, Layers } from "lucide-react";

export default function Ekskul() {
  const { data: ekskul, isLoading } = useListEkskul();
  const active = (ekskul ?? []).filter((e) => e.is_active);

  return (
    <div>
      <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2a5298] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">Pengembangan Diri</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Ekstrakurikuler</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Wadah pengembangan bakat, minat, dan karakter peserta didik di luar jam pelajaran.
          </p>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-64 rounded-xl" />)}
            </div>
          ) : active.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              <Layers size={48} className="mx-auto mb-4 opacity-30" />
              <p className="text-lg">Belum ada data ekstrakurikuler.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {active.map((e, i) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(i * 0.06, 0.5) }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100 group"
                >
                  {e.gambar ? (
                    <div className="h-44 overflow-hidden">
                      <img src={e.gambar} alt={e.nama ?? ""} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  ) : (
                    <div className="h-44 bg-gradient-to-br from-[#1e3a5f] to-[#2a5298] flex items-center justify-center">
                      <Layers size={48} className="text-white/30" />
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-lg text-primary">{e.nama}</h3>
                      <Badge variant="secondary" className="bg-accent/20 text-foreground text-xs">Aktif</Badge>
                    </div>
                    {e.deskripsi && (
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">{e.deskripsi}</p>
                    )}
                    <div className="space-y-1.5 text-sm">
                      {e.pembina && (
                        <div className="flex items-center gap-2 text-foreground/70">
                          <User size={14} className="text-primary" />
                          <span>Pembina: {e.pembina}</span>
                        </div>
                      )}
                      {e.jadwal && (
                        <div className="flex items-center gap-2 text-foreground/70">
                          <Clock size={14} className="text-primary" />
                          <span>{e.jadwal}</span>
                        </div>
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
