import { AlertTriangle, ArrowRight, CheckCircle2, Wifi, BarChart3, Link2 } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const problems = [
  { icon: AlertTriangle, text: "Vận hành thủ công & quy trình giấy tờ" },
  { icon: Link2, text: "Hệ thống rời rạc giữa các phòng ban" },
  { icon: BarChart3, text: "Thiếu dữ liệu & khả năng giám sát thời gian thực" },
];

const solutions = [
  { icon: Wifi, text: "Tự động hóa hoàn toàn với NFC/RFID" },
  { icon: BarChart3, text: "Theo dõi & phân tích thời gian thực" },
  { icon: Link2, text: "Tích hợp hệ thống liền mạch" },
];

const ProblemSolutionSection = () => (
  <section className="section-padding bg-muted/50">
    <div className="container-wide">
      <ScrollReveal>
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-secondary tracking-wider uppercase">Tại sao chọn Viconnec</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mt-3">
            Từ Thách thức đến <span className="text-gradient">Lợi thế Cạnh tranh</span>
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start">
        <ScrollReveal direction="left">
          <div className="bg-card rounded-2xl p-8 border border-destructive/10 shadow-sm">
            <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-destructive" />
              Thách thức Hiện tại
            </h3>
            <div className="space-y-5">
              {problems.map((p) => (
                <div key={p.text} className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
                    <p.icon size={20} className="text-destructive" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed pt-1.5">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <div className="bg-card rounded-2xl p-8 border border-secondary/10 shadow-sm relative">
            <div className="absolute -left-4 top-1/2 -translate-y-1/2 hidden md:flex w-8 h-8 rounded-full bg-secondary items-center justify-center">
              <ArrowRight size={16} className="text-secondary-foreground" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              Giải pháp Viconnec
            </h3>
            <div className="space-y-5">
              {solutions.map((s) => (
                <div key={s.text} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={20} className="text-secondary" />
                  </div>
                  <p className="text-foreground font-medium leading-relaxed pt-1.5">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
);

export default ProblemSolutionSection;
