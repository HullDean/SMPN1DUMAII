import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { setAuthTokenGetter, useGetAdminMe, getGetAdminMeQueryKey } from "@workspace/api-client-react";
import { useEffect } from "react";

// Layouts
import { PublicLayout } from "@/components/layout/public-layout";
import { AdminLayout } from "@/components/layout/admin-layout";

// Public Pages
import Home from "@/pages/home";
import Profil from "@/pages/profil";
import DirekturiGuru from "@/pages/direktori-guru";
import Berita from "@/pages/berita";
import BeritaDetail from "@/pages/berita-detail";
import Galeri from "@/pages/galeri";
import Prestasi from "@/pages/prestasi";
import Ekskul from "@/pages/ekskul";
import Pengumuman from "@/pages/pengumuman";
import Spmb from "@/pages/spmb";
import Kontak from "@/pages/kontak";
import NotFound from "@/pages/not-found";

// Admin Pages
import AdminLogin from "@/pages/admin/login";
import AdminDashboard from "@/pages/admin/dashboard";
import AdminBerita from "@/pages/admin/berita";
import AdminGuru from "@/pages/admin/guru";
import AdminGaleri from "@/pages/admin/galeri";
import AdminPengumuman from "@/pages/admin/pengumuman";
import AdminPrestasi from "@/pages/admin/prestasi";
import AdminEkskul from "@/pages/admin/ekskul";
import AdminSlider from "@/pages/admin/slider";
import AdminProfil from "@/pages/admin/profil";
import AdminSpmb from "@/pages/admin/spmb-admin";

setAuthTokenGetter(() => localStorage.getItem("admin_token"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 1000 * 30, retry: 1 },
  },
});

function AdminRoute({ component: Component }: { component: React.ComponentType }) {
  const [, setLocation] = useLocation();
  const { data, isLoading, isError } = useGetAdminMe({ query: { retry: false, queryKey: getGetAdminMeQueryKey() } });

  useEffect(() => {
    if (!isLoading && isError) {
      setLocation("/admin");
    }
  }, [isLoading, isError, setLocation]);

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-muted-foreground text-sm">Memverifikasi akses...</p>
      </div>
    </div>
  );
  if (isError) return null;

  return (
    <AdminLayout>
      <Component />
    </AdminLayout>
  );
}

function Router() {
  return (
    <Switch>
      {/* Admin Routes */}
      <Route path="/admin" component={AdminLogin} />
      <Route path="/admin/dashboard" component={() => <AdminRoute component={AdminDashboard} />} />
      <Route path="/admin/berita" component={() => <AdminRoute component={AdminBerita} />} />
      <Route path="/admin/guru" component={() => <AdminRoute component={AdminGuru} />} />
      <Route path="/admin/galeri" component={() => <AdminRoute component={AdminGaleri} />} />
      <Route path="/admin/pengumuman" component={() => <AdminRoute component={AdminPengumuman} />} />
      <Route path="/admin/prestasi" component={() => <AdminRoute component={AdminPrestasi} />} />
      <Route path="/admin/ekskul" component={() => <AdminRoute component={AdminEkskul} />} />
      <Route path="/admin/slider" component={() => <AdminRoute component={AdminSlider} />} />
      <Route path="/admin/profil" component={() => <AdminRoute component={AdminProfil} />} />
      <Route path="/admin/spmb" component={() => <AdminRoute component={AdminSpmb} />} />

      {/* Public Routes */}
      <Route path="/">
        <PublicLayout><Home /></PublicLayout>
      </Route>
      <Route path="/profil">
        <PublicLayout><Profil /></PublicLayout>
      </Route>
      <Route path="/direktori/guru">
        <PublicLayout><DirekturiGuru /></PublicLayout>
      </Route>
      <Route path="/berita">
        <PublicLayout><Berita /></PublicLayout>
      </Route>
      <Route path="/berita/:id">
        <PublicLayout><BeritaDetail /></PublicLayout>
      </Route>
      <Route path="/galeri">
        <PublicLayout><Galeri /></PublicLayout>
      </Route>
      <Route path="/prestasi">
        <PublicLayout><Prestasi /></PublicLayout>
      </Route>
      <Route path="/ekskul">
        <PublicLayout><Ekskul /></PublicLayout>
      </Route>
      <Route path="/pengumuman">
        <PublicLayout><Pengumuman /></PublicLayout>
      </Route>
      <Route path="/spmb">
        <PublicLayout><Spmb /></PublicLayout>
      </Route>
      <Route path="/kontak">
        <PublicLayout><Kontak /></PublicLayout>
      </Route>
      <Route>
        <PublicLayout><NotFound /></PublicLayout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
