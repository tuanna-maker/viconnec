import { PawPrint, Contact, Building2, UtensilsCrossed, Scissors, Star, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "@/components/ui/ScrollReveal";

const solutions = [
  {
    icon: PawPrint,
    title: "PetOS",
    tag: "Pet Care",
    description: "Hệ điều hành quản lý thú cưng – hồ sơ sức khỏe, lịch tiêm, định danh NFC trên vòng cổ và thẻ chip.",
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: Contact,
    title: "NFC Business Card",
    tag: "Networking",
    description: "Danh thiếp thông minh chạm – chia sẻ thông tin, social, portfolio và CRM lead chỉ trong một chạm.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Building2,
    title: "Real Estate Sales OS",
    tag: "BĐS",
    description: "Hệ điều hành sale BĐS – quản lý quỹ căn, khách hàng, hoa hồng và brochure NFC tại sự kiện mở bán.",
    color: "bg-glow/10 text-glow",
  },
  {
    icon: UtensilsCrossed,
    title: "F&B OS",
    tag: "Nhà hàng & Café",
    description: "Order tại bàn bằng NFC, quản lý menu, bếp, thanh toán và chương trình thành viên đồng bộ realtime.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Scissors,
    title: "TocOS",
    tag: "Tóc & Salon",
    description: "Hệ điều hành Tóc & Salon – đặt lịch, hồ sơ khách, dịch vụ stylist và check-in NFC tại quầy.",
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: Star,
    title: "Google Review NFC",
    tag: "Tăng đánh giá",
    description: "Thẻ và standee NFC dẫn khách đánh giá Google chỉ một chạm – tăng rating, tăng khách walk-in.",
    color: "bg-accent/10 text-accent",
  },
];

const CoreSolutionsSection = () => (
  <section className="section-padding">
    <div className="container-wide">
      <ScrollReveal>
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-secondary tracking-wider uppercase">Hệ sinh thái NFC</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mt-3">
            Mỗi ngành một Hệ điều hành riêng
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Các sản phẩm Viconnect đang triển khai trên nền tảng NFC – từ thú cưng, danh thiếp đến bất động sản, F&B và salon.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {solutions.map((s, i) => (
          <ScrollReveal key={s.title} delay={i * 100}>
            <Link
              to="/solutions"
              className="group bg-card rounded-2xl p-6 border border-border hover-lift cursor-pointer block h-full"
            >
              <div className="flex items-center justify-between mb-5">
                <div className={`w-12 h-12 rounded-xl ${s.color} flex items-center justify-center`}>
                  <s.icon size={24} />
                </div>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{s.tag}</span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{s.description}</p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-secondary group-hover:gap-2 transition-all">
                Xem chi tiết <ArrowRight size={14} />
              </span>
            </Link>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={300}>
        <div className="mt-10 rounded-2xl border border-dashed border-border bg-muted/30 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Sparkles size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground mb-1">Và nhiều ứng dụng NFC khác</h3>
              <p className="text-sm text-muted-foreground">Smart poster, kiểm soát truy cập, thẻ thành viên, truy xuất nguồn gốc, marketing tương tác – tùy chỉnh theo nhu cầu doanh nghiệp.</p>
            </div>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-1 text-sm font-semibold text-secondary whitespace-nowrap">
            Đặt lịch tư vấn <ArrowRight size={14} />
          </Link>
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default CoreSolutionsSection;
