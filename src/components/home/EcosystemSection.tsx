import { Cpu, Monitor, Layers } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const pillars = [
  {
    icon: Cpu,
    title: "Phần cứng",
    description: "Thẻ NFC, đầu đọc RFID, máy quét thông minh và cổng IoT được xây dựng cho độ tin cậy doanh nghiệp.",
    items: ["Thẻ & Card NFC", "Đầu đọc RFID", "Cổng IoT", "Máy quét Thông minh"],
  },
  {
    icon: Monitor,
    title: "Nền tảng Phần mềm",
    description: "Bảng điều khiển quản lý cloud-native với dashboard thời gian thực, phân tích và tự động hóa quy trình.",
    items: ["Dashboard Thời gian thực", "Công cụ Phân tích", "Xây dựng Quy trình", "Nền tảng API"],
  },
  {
    icon: Layers,
    title: "Lớp Tích hợp",
    description: "Kết nối liền mạch với hệ thống ERP, WMS, POS và CRM hiện có của bạn.",
    items: ["Tích hợp ERP", "Kết nối WMS", "Cầu nối POS", "API Tùy chỉnh"],
  },
];

const EcosystemSection = () => (
  <section className="section-padding">
    <div className="container-wide">
      <ScrollReveal>
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-secondary tracking-wider uppercase">Hệ sinh thái</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mt-3">
            Hệ sinh thái Sản phẩm Toàn diện
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Phần cứng, phần mềm và tích hợp — nền tảng thống nhất cho chuyển đổi số.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-6">
        {pillars.map((p, i) => (
          <ScrollReveal key={p.title} delay={i * 150}>
            <div className="bg-card rounded-2xl p-8 border border-border hover-lift h-full">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-6">
                <p.icon size={24} className="text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">{p.description}</p>
              <ul className="space-y-2">
                {p.items.map((item) => (
                  <li key={item} className="text-sm text-foreground flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default EcosystemSection;
