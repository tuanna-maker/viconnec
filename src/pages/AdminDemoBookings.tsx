import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, LogOut, Mail, Phone, MapPin } from "lucide-react";

type Booking = {
  id: string;
  full_name: string;
  company: string;
  email: string;
  phone: string | null;
  industry: string | null;
  location_interest: string | null;
  message: string | null;
  status: string;
  created_at: string;
};

const STATUSES = ["new", "contacted", "scheduled", "done", "rejected"] as const;

const AdminDemoBookings = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    let active = true;
    (async () => {
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) {
        navigate("/auth", { replace: true });
        return;
      }
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", sess.session.user.id);
      const isAdmin = roles?.some((r) => r.role === "admin");
      if (!isAdmin) {
        if (active) {
          setAuthorized(false);
          setLoading(false);
        }
        return;
      }
      const { data, error } = await supabase
        .from("demo_bookings")
        .select("*")
        .order("created_at", { ascending: false });
      if (!active) return;
      if (error) toast.error("Không tải được danh sách");
      setBookings(data ?? []);
      setAuthorized(true);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [navigate]);

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("demo_bookings").update({ status }).eq("id", id);
    if (error) return toast.error("Cập nhật thất bại");
    setBookings((b) => b.map((x) => (x.id === id ? { ...x, status } : x)));
    toast.success("Đã cập nhật");
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate("/auth", { replace: true });
  };

  if (loading) {
    return (
      <Layout>
        <div className="section-padding flex justify-center">
          <Loader2 className="animate-spin text-muted-foreground" />
        </div>
      </Layout>
    );
  }

  if (!authorized) {
    return (
      <Layout>
        <section className="section-padding">
          <div className="max-w-xl mx-auto bg-card border border-border rounded-2xl p-8 text-center">
            <h1 className="text-2xl font-extrabold mb-2">Không có quyền truy cập</h1>
            <p className="text-muted-foreground mb-4">
              Tài khoản của bạn chưa được cấp quyền admin. Vui lòng liên hệ quản trị viên hệ thống.
            </p>
            <Button onClick={signOut} variant="outline">
              <LogOut className="mr-2" size={16} /> Đăng xuất
            </Button>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="section-padding">
        <div className="container-wide">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-extrabold text-foreground">Yêu cầu Đặt lịch Demo</h1>
              <p className="text-muted-foreground text-sm mt-1">{bookings.length} yêu cầu</p>
            </div>
            <Button onClick={signOut} variant="outline" size="sm">
              <LogOut className="mr-2" size={14} /> Đăng xuất
            </Button>
          </div>

          <div className="space-y-4">
            {bookings.length === 0 && (
              <div className="bg-card border border-border rounded-2xl p-12 text-center text-muted-foreground">
                Chưa có yêu cầu nào.
              </div>
            )}
            {bookings.map((b) => (
              <div key={b.id} className="bg-card border border-border rounded-2xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{b.full_name}</h3>
                    <p className="text-sm text-muted-foreground">{b.company}{b.industry ? ` · ${b.industry}` : ""}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={b.status}
                      onChange={(e) => updateStatus(b.id, e.target.value)}
                      className="text-xs rounded-md border border-border bg-background px-2 py-1.5"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <span className="text-xs text-muted-foreground">
                      {new Date(b.created_at).toLocaleString("vi-VN")}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                  <a href={`mailto:${b.email}`} className="flex items-center gap-1.5 hover:text-secondary">
                    <Mail size={14} /> {b.email}
                  </a>
                  {b.phone && (
                    <a href={`tel:${b.phone}`} className="flex items-center gap-1.5 hover:text-secondary">
                      <Phone size={14} /> {b.phone}
                    </a>
                  )}
                  {b.location_interest && (
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} /> {b.location_interest}
                    </span>
                  )}
                </div>
                {b.message && (
                  <p className="text-sm text-foreground/80 whitespace-pre-wrap border-t border-border pt-3">
                    {b.message}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AdminDemoBookings;