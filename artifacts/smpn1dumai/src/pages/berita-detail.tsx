import { Link, useParams } from "wouter";
import { useGetBeritaById } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, Clock, User, ArrowLeft } from "lucide-react";

export default function BeritaDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: berita, isLoading, isError } = useGetBeritaById(Number(id));

  if (isLoading) return (
    <div className="py-16 container mx-auto px-4 max-w-3xl space-y-4">
      <Skeleton className="h-10 w-3/4" />
      <Skeleton className="h-6 w-1/2" />
      <Skeleton className="h-72 w-full rounded-xl" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-4 w-4/5" />
    </div>
  );

  if (isError || !berita) return (
    <div className="py-32 container mx-auto px-4 text-center text-muted-foreground">
      <p className="text-2xl font-bold mb-4">Berita tidak ditemukan</p>
      <Link href="/berita"><Button variant="outline">Kembali ke Berita</Button></Link>
    </div>
  );

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-3xl">
        <Link href="/berita">
          <Button variant="ghost" className="mb-6 text-primary gap-2 hover:bg-primary/10 pl-0">
            <ArrowLeft size={18} /> Kembali ke Berita
          </Button>
        </Link>

        <article className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
          {berita.gambar && (
            <div className="aspect-video overflow-hidden">
              <img src={berita.gambar} alt={berita.judul ?? ""} className="w-full h-full object-cover" />
            </div>
          )}

          <div className="p-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              {berita.kategori && (
                <Badge variant="secondary" className="bg-primary/10 text-primary font-medium">
                  {berita.kategori}
                </Badge>
              )}
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <Eye size={14} /> {berita.dilihat ?? 0} dilihat
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4 leading-tight">
              {berita.judul}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground pb-6 mb-6 border-b border-gray-100">
              <span className="flex items-center gap-1.5">
                <User size={14} /> {berita.penulis}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} />
                {berita.created_at ? new Date(berita.created_at).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : ""}
              </span>
            </div>

            <div className="prose prose-blue max-w-none text-foreground/80 leading-relaxed whitespace-pre-line">
              {berita.konten}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
