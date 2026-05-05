import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, BookOpen, Users, Award, Layers } from "lucide-react";
import {
  useListSlider,
  useGetBeritaTerbaru,
  useGetStatistik,
  useListPrestasi,
  useListEkskul,
  useListGaleri,
  useIncrementPengunjung,
  getGetStatistikQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

function HeroSlider() {
  const { data: sliders, isLoading } = useListSlider();
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const activeSliders = sliders?.filter((s) => s.is_active) ?? [];

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % (activeSliders.length || 1));
    }, 5000);
  };

  useEffect(() => {
    if (activeSliders.length > 0) resetTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [activeSliders.length]);

  const go = (dir: number) => {
    setCurrent((c) => (c + dir + activeSliders.length) % activeSliders.length);
    resetTimer();
  };

  if (isLoading) return <div className="h-[520px] bg-gray-200 animate-pulse" />;
  if (!activeSliders.length) return null;

  const slide = activeSliders[current];

  return (
    <div className="relative h-[520px] overflow-hidden bg-[#1e3a5f]">
      {activeSliders.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-700 ${i === current ? "opacity-100" : "opacity-0"}`}
        >
          {s.gambar && (
            <img
              src={s.gambar}
              alt={s.judul ?? ""}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a5f]/85 via-[#1e3a5f]/50 to-transparent" />
        </div>
      ))}

      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl text-white"
          >
            <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-4">
              SMP Negeri 1 Dumai — Terakreditasi A
            </p>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
              {slide.judul}
            </h1>
            {slide.subjudul && (
              <p className="text-blue-100 text-lg md:text-xl mb-8 leading-relaxed">
                {slide.subjudul}
              </p>
            )}
            <div className="flex flex-wrap gap-4">
              <Link href="/profil">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-full shadow-lg">
                  Profil Sekolah
                </Button>
              </Link>
              <Link href="/spmb">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary rounded-full">
                  Info SPMB
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {activeSliders.length > 1 && (
        <>
          <button onClick={() => go(-1)} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/20 hover:bg-white/40 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-sm">
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => go(1)} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/20 hover:bg-white/40 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-sm">
            <ChevronRight size={20} />
          </button>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {activeSliders.map((_, i) => (
              <button
                key={i}
                onClick={() => { setCurrent(i); resetTimer(); }}
                className={`rounded-full transition-all ${i === current ? "w-8 h-2.5 bg-accent" : "w-2.5 h-2.5 bg-white/50 hover:bg-white/80"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function StatCounter({ value, label, icon }: { value: number; label: string; icon: React.ReactNode }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const observed = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !observed.current) {
        observed.current = true;
        const duration = 1800;
        const steps = 60;
        const increment = value / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= value) { setCount(value); clearInterval(timer); }
          else setCount(Math.floor(current));
        }, duration / steps);
      }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-center p-6">
      <div className="w-14 h-14 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4 text-accent">
        {icon}
      </div>
      <div className="text-4xl font-bold text-white mb-1">{count.toLocaleString()}</div>
      <div className="text-blue-200 font-medium text-sm uppercase tracking-wide">{label}</div>
    </div>
  );
}

export default function Home() {
  const qc = useQueryClient();
  const { data: stats, isLoading: statsLoading } = useGetStatistik();
  const { data: berita, isLoading: beritaLoading } = useGetBeritaTerbaru();
  const { data: prestasi } = useListPrestasi();
  const { data: ekskul } = useListEkskul();
  const { data: galeri } = useListGaleri();
  const increment = useIncrementPengunjung();
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    increment.mutate(undefined, {
      onSuccess: () => qc.invalidateQueries({ queryKey: getGetStatistikQueryKey() }),
    });
  }, []);

  const recentPrestasi = prestasi?.slice(0, 3) ?? [];
  const activeEkskul = (ekskul?.filter((e) => e.is_active) ?? []).slice(0, 6);
  const galeriPreview = (galeri?.data ?? []).slice(0, 6);

  return (
    <div>
      <HeroSlider />

      {/* Stats Section */}
      <section className="bg-[#1e3a5f] py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 divide-x divide-white/20">
            {statsLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="p-6 text-center">
                  <Skeleton className="h-14 w-14 rounded-full mx-auto mb-4 bg-white/20" />
                  <Skeleton className="h-8 w-20 mx-auto mb-2 bg-white/20" />
                  <Skeleton className="h-4 w-28 mx-auto bg-white/20" />
                </div>
              ))
            ) : (
              <>
                <StatCounter value={stats?.total_siswa ?? 0} label="Peserta Didik" icon={<Users size={28} />} />
                <StatCounter value={stats?.total_guru ?? 0} label="Pendidik & Staff" icon={<BookOpen size={28} />} />
                <StatCounter value={stats?.total_kelas ?? 0} label="Rombongan Belajar" icon={<Layers size={28} />} />
                <StatCounter value={stats?.total_prestasi ?? 0} label="Prestasi Diraih" icon={<Award size={28} />} />
              </>
            )}
          </div>
        </div>
      </section>

      {/* Berita Terbaru */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-1">Terkini</p>
              <h2 className="text-3xl font-bold text-primary">Berita & Artikel</h2>
            </div>
            <Link href="/berita">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full gap-2">
                Lihat Semua <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
          {beritaLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-80 rounded-xl" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(berita ?? []).map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link href={`/berita/${item.id}`}>
                    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group border border-gray-100">
                      <div className="h-48 overflow-hidden bg-gray-100">
                        {item.gambar ? (
                          <img src={item.gambar} alt={item.judul ?? ""} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary">
                            <BookOpen size={48} />
                          </div>
                        )}
                      </div>
                      <div className="p-5">
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="secondary" className="bg-primary/10 text-primary text-xs font-medium">
                            {item.kategori}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {item.created_at ? new Date(item.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) : ""}
                          </span>
                        </div>
                        <h3 className="font-bold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                          {item.judul}
                        </h3>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Prestasi */}
      {recentPrestasi.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-10">
              <div>
                <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-1">Kebanggaan Kami</p>
                <h2 className="text-3xl font-bold text-primary">Prestasi Terkini</h2>
              </div>
              <Link href="/prestasi">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full gap-2">
                  Lihat Semua <ArrowRight size={16} />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentPrestasi.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-gradient-to-br from-[#1e3a5f] to-[#2a4f7c] rounded-xl p-6 text-white"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Award size={20} className="text-accent" />
                    <Badge className="bg-accent text-accent-foreground text-xs">{p.tingkat}</Badge>
                  </div>
                  <h3 className="font-bold text-lg leading-snug mb-2">{p.judul}</h3>
                  <p className="text-blue-200 text-sm">{p.deskripsi}</p>
                  {p.tanggal && (
                    <p className="text-blue-300 text-xs mt-3">
                      {new Date(p.tanggal).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Ekskul */}
      {activeEkskul.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-10">
              <div>
                <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-1">Pengembangan Diri</p>
                <h2 className="text-3xl font-bold text-primary">Ekstrakurikuler</h2>
              </div>
              <Link href="/ekskul">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full gap-2">
                  Lihat Semua <ArrowRight size={16} />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {activeEkskul.map((e, i) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-xl p-5 text-center shadow-sm hover:shadow-md transition-all border border-gray-100 group"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                    <Layers size={22} />
                  </div>
                  <h4 className="font-semibold text-sm text-foreground leading-tight">{e.nama}</h4>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Galeri */}
      {galeriPreview.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-10">
              <div>
                <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-1">Dokumentasi</p>
                <h2 className="text-3xl font-bold text-primary">Galeri Foto</h2>
              </div>
              <Link href="/galeri">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full gap-2">
                  Lihat Semua <ArrowRight size={16} />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {galeriPreview.map((g, i) => (
                <motion.div
                  key={g.id}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative group cursor-pointer overflow-hidden rounded-xl aspect-video bg-gray-100"
                  onClick={() => setLightbox(g.gambar ?? null)}
                >
                  {g.gambar && (
                    <img src={g.gambar} alt={g.judul ?? ""} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  )}
                  <div className="absolute inset-0 bg-[#1e3a5f]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <p className="text-white font-semibold text-center px-4">{g.judul}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA SPMB */}
      <section className="py-20 bg-gradient-to-r from-[#1e3a5f] to-[#2a5298] text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-4">Tahun Ajaran 2026/2027</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Pendaftaran Peserta Didik Baru</h2>
            <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
              Bergabunglah bersama ribuan alumni berprestasi. Daftarkan putra-putri terbaik Anda di SMPN 1 Dumai.
            </p>
            <Link href="/spmb">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold rounded-full px-10 shadow-xl">
                Lihat Info SPMB
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setLightbox(null)}
        >
          <img src={lightbox} alt="" className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl" />
        </div>
      )}
    </div>
  );
}
