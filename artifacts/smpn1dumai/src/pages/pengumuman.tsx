import { motion } from "framer-motion";
import { useListPengumuman } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Bell, Calendar } from "lucide-react";

const PRIORITY_LABELS: Record<number, string> = { 1: "Biasa", 2: "Penting", 3: "Segera" };
const PRIORITY_COLORS: Record<number, string> = {
  1: "bg-gray-100 text-gray-600",
  2: "bg-blue-100 text-blue-700",
  3: "bg-red-100 text-red-700",
};

export default function Pengumuman() {
  const { data: pengumuman, isLoading } = useListPengumuman();
  const active = (pengumuman ?? []).filter((p) => p.is_active).sort((a, b) => (b.prioritas ?? 0) - (a.prioritas ?? 0));

  return (
    <div>
      <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2a5298] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">Informasi Resmi</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Pengumuman</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Informasi penting dan pengumuman resmi dari SMP Negeri 1 Dumai.
          </p>
        </div>
      </div>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl">
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
            </div>
          ) : active.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              <Bell size={48} className="mx-auto mb-4 opacity-30" />
              <p className="text-lg">Tidak ada pengumuman aktif saat ini.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {active.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${(item.prioritas ?? 1) === 3 ? "bg-red-100" : (item.prioritas ?? 1) === 2 ? "bg-blue-100" : "bg-gray-100"}`}>
                        <Bell size={18} className={(item.prioritas ?? 1) === 3 ? "text-red-600" : (item.prioritas ?? 1) === 2 ? "text-blue-600" : "text-gray-500"} />
                      </div>
                      <h3 className="font-bold text-lg text-foreground leading-snug">{item.judul}</h3>
                    </div>
                    <Badge className={`${PRIORITY_COLORS[item.prioritas ?? 1]} shrink-0 text-xs font-semibold`}>
                      {PRIORITY_LABELS[item.prioritas ?? 1]}
                    </Badge>
                  </div>
                  {item.konten && (
                    <p className="text-foreground/70 leading-relaxed text-sm ml-13 pl-1">{item.konten}</p>
                  )}
                  {item.created_at && (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-4">
                      <Calendar size={12} />
                      {new Date(item.created_at).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
