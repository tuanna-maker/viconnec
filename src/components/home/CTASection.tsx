import { ArrowRight, Shield, Clock, Headphones } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ui/ScrollReveal";

const trust = [
  { icon: Shield, label: "Bảo mật Cấp doanh nghiệp" },
  { icon: Clock, label: "Hỗ trợ 24/7" },
  { icon: Headphones, label: "Quản lý Tài khoản Riêng" },
];

const CTASection = () => (
  <section className="section-padding bg-muted/50">
    <div className="container-tight">
      <div className="bg-primary rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />

        <ScrollReveal direction="none">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-foreground mb-4">
            Sẵn sàng Chuyển đổi Vận hành?
          </h2>
          <p className="text-primary-foreground/70 max-w-xl mx-auto mb-8 text-lg">
            Đặt lịch tư vấn 1-1 với chuyên gia và khám phá cách Viconnec mang lại ROI đo lường được cho doanh nghiệp của bạn.
          </p>

          <Link to="/contact">
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-base px-10 h-14 gap-2">
              Đặt lịch Tư vấn Miễn phí
              <ArrowRight size={18} />
            </Button>
          </Link>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-10">
            {trust.map((t) => (
              <div key={t.label} className="flex items-center gap-2 text-primary-foreground/60 text-sm">
                <t.icon size={16} className="text-secondary" />
                {t.label}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
);

export default CTASection;
