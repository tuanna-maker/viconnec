import { ArrowRight, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ui/ScrollReveal";

const cases = [
  {
    client: "VinGroup Manufacturing",
    industry: "Sản xuất",
    problem: "Theo dõi sản xuất thủ công gây tỷ lệ lỗi 15%",
    kpis: [
      { label: "Hiệu suất", value: "+35%", before: "65%", after: "100%" },
      { label: "Giảm Lỗi", value: "-92%", before: "15%", after: "1.2%" },
      { label: "Thời gian ROI", value: "4 tháng", before: "N/A", after: "4 tháng" },
    ],
  },
  {
    client: "MegaMart Retail Chain",
    industry: "Bán lẻ",
    problem: "Sai lệch tồn kho gây thiệt hại $200K mỗi năm",
    kpis: [
      { label: "Chính xác Tồn kho", value: "+40%", before: "58%", after: "98%" },
      { label: "Thất thoát Hàng", value: "-75%", before: "$200K", after: "$50K" },
      { label: "Tiết kiệm Nhân lực", value: "60%", before: "120 giờ/tuần", after: "48 giờ/tuần" },
    ],
  },
  {
    client: "SwiftLog Logistics",
    industry: "Logistics",
    problem: "Không có khả năng giám sát thời gian thực tại 12 kho hàng",
    kpis: [
      { label: "Tốc độ Theo dõi", value: "10x", before: "24 giờ", after: "Thời gian thực" },
      { label: "Năng suất", value: "+28%", before: "1.200/ngày", after: "1.536/ngày" },
      { label: "Giảm Chi phí", value: "-30%", before: "$500K", after: "$350K" },
    ],
  },
];

const CaseStudiesSection = () => (
  <section className="section-padding bg-primary text-primary-foreground">
    <div className="container-wide">
      <ScrollReveal>
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-sm font-semibold text-secondary tracking-wider uppercase">Kết quả Thực tế</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mt-3">
              Tác động Thực, Con số Thực
            </h2>
          </div>
          <Link to="/case-studies">
            <Button variant="outline" className="border-primary-foreground/20 text-primary-foreground bg-transparent hover:bg-primary-foreground/10 gap-2">
              Xem tất cả Dự án <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-6">
        {cases.map((c, i) => (
          <ScrollReveal key={c.client} delay={i * 150}>
            <div className="bg-primary-foreground/5 backdrop-blur rounded-2xl p-6 border border-primary-foreground/10 hover-lift h-full">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-medium bg-secondary/20 text-secondary px-2.5 py-0.5 rounded-full">{c.industry}</span>
              </div>
              <h3 className="text-lg font-bold mb-2">{c.client}</h3>
              <p className="text-sm text-primary-foreground/60 mb-6">{c.problem}</p>

              <div className="space-y-4">
                {c.kpis.map((kpi) => (
                  <div key={kpi.label} className="flex items-center justify-between">
                    <span className="text-sm text-primary-foreground/60">{kpi.label}</span>
                    <span className="text-xl font-extrabold text-secondary flex items-center gap-1">
                      <TrendingUp size={16} />
                      {kpi.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default CaseStudiesSection;
