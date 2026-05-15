import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, CheckCircle2, Building2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

const bookingSchema = z.object({
  full_name: z.string().trim().min(1, "Vui lòng nhập họ tên").max(120),
  company: z.string().trim().min(1, "Vui lòng nhập công ty").max(200),
  email: z.string().trim().email("Email không hợp lệ").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  industry: z.string().trim().max(120).optional().or(z.literal("")),
  location_interest: z.string().trim().max(200).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

const OFFICE_ADDRESS = "Tầng 4/5, 39 HDMI, Mạc Thái Tông, Cầu Giấy, Hà Nội";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const parsed = bookingSchema.safeParse({
      full_name: fd.get("full_name") ?? "",
      company: fd.get("company") ?? "",
      email: fd.get("email") ?? "",
      phone: fd.get("phone") ?? "",
      industry: fd.get("industry") ?? "",
      location_interest: fd.get("location_interest") ?? "",
      message: fd.get("message") ?? "",
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ");
      return;
    }
    setLoading(true);
    const { error } = await supabase.from("demo_bookings").insert({
      full_name: parsed.data.full_name,
      company: parsed.data.company,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      industry: parsed.data.industry || null,
      location_interest: parsed.data.location_interest || null,
      message: parsed.data.message || null,
    });
    setLoading(false);
    if (error) {
      toast.error("Gửi yêu cầu thất bại. Vui lòng thử lại.");
      return;
    }
    setSubmitted(true);
    toast.success("Cảm ơn bạn! Chúng tôi sẽ liên hệ trong vòng 24 giờ.");
  };

  return (
    <Layout>
      <section className="section-padding">
        <div className="container-wide">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-secondary tracking-wider uppercase">Liên hệ</span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-foreground mt-3">Đặt lịch Demo</h1>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Nhận tư vấn cá nhân hóa từ chuyên gia và khám phá giải pháp phù hợp cho doanh nghiệp của bạn.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="bg-card rounded-2xl border border-secondary/20 p-12 text-center">
                  <CheckCircle2 size={48} className="text-secondary mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">Đã nhận Yêu cầu!</h3>
                  <p className="text-muted-foreground">Đội ngũ của chúng tôi sẽ liên hệ bạn trong vòng 24 giờ để sắp xếp buổi tư vấn.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-card rounded-2xl border border-border p-8 space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">Họ và Tên *</label>
                      <Input name="full_name" required maxLength={120} placeholder="Nguyễn Văn A" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">Công ty *</label>
                      <Input name="company" required maxLength={200} placeholder="Tên công ty" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">Email *</label>
                      <Input name="email" required type="email" maxLength={255} placeholder="ban@congty.vn" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">Điện thoại</label>
                      <Input name="phone" maxLength={40} placeholder="+84 ..." />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Ngành nghề</label>
                    <Input name="industry" maxLength={120} placeholder="Sản xuất, Bán lẻ, Logistics, F&B..." />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Địa chỉ / Chi nhánh quan tâm</label>
                    <Input
                      name="location_interest"
                      maxLength={200}
                      placeholder="VD: Văn phòng Hà Nội, chi nhánh phía Nam, hoặc địa điểm bạn muốn triển khai"
                    />
                    <div className="mt-2 flex items-start gap-2 rounded-lg bg-secondary/5 border border-secondary/10 p-3">
                      <Building2 size={16} className="text-secondary mt-0.5 shrink-0" />
                      <div className="text-xs text-muted-foreground leading-relaxed">
                        <span className="font-medium text-foreground">Văn phòng Viconnec:</span> {OFFICE_ADDRESS}
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Mô tả nhu cầu của bạn</label>
                    <Textarea name="message" maxLength={2000} placeholder="Mô tả thách thức hiện tại và điều bạn đang tìm kiếm..." rows={4} />
                  </div>
                  <Button type="submit" size="lg" disabled={loading} className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                    {loading ? "Đang gửi..." : "Yêu cầu Tư vấn"}
                  </Button>
                </form>
              )}
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-card rounded-2xl border border-border p-6">
                <h3 className="font-bold text-foreground mb-4">Liên hệ với Chúng tôi</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail size={18} className="text-secondary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Email</p>
                      <p className="text-sm text-muted-foreground">info@viconnect.vn</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone size={18} className="text-secondary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Điện thoại</p>
                      <p className="text-sm text-muted-foreground">(+84) 966 688 600 / 964 052 332</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-secondary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Văn phòng</p>
                      <p className="text-sm text-muted-foreground">Tầng 4/5, 39 HDMI, Mạc Thái Tông, Cầu Giấy, Hà Nội</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-2xl border border-border overflow-hidden">
                <iframe
                  title="Bản đồ văn phòng Viconnec"
                  src="https://www.google.com/maps?q=39+Mạc+Thái+Tông,+Cầu+Giấy,+Hà+Nội&output=embed"
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="bg-secondary/5 rounded-2xl border border-secondary/10 p-6">
                <h3 className="font-bold text-foreground mb-3">Bạn sẽ nhận được</h3>
                <ul className="space-y-2">
                  {["Cuộc gọi chiến lược 30 phút", "Bản thiết kế giải pháp tùy chỉnh", "Báo cáo ước tính ROI", "Không ràng buộc"].map((item) => (
                    <li key={item} className="text-sm text-muted-foreground flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-secondary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
