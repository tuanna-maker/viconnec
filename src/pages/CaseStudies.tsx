import Layout from "@/components/layout/Layout";
import { TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const cases = [
  {
    client: "VinGroup Manufacturing",
    industry: "Sản xuất",
    overview: "Tập đoàn hàng đầu Việt Nam với 12 cơ sở sản xuất và hơn 5.000 nhân viên.",
    problem: "Theo dõi sản xuất thủ công gây tỷ lệ lỗi 15% và chậm trễ đáng kể trong báo cáo chất lượng.",
    solution: "Triển khai hơn 200 đầu đọc RFID trên các dây chuyền sản xuất với dashboard thời gian thực và cổng QC tự động.",
    results: [
      { metric: "Hiệu suất Sản xuất", value: "+35%" },
      { metric: "Giảm Tỷ lệ Lỗi", value: "-92%" },
      { metric: "Đạt ROI Trong", value: "4 tháng" },
      { metric: "Tiết kiệm Hàng năm", value: "$1.2M" },
    ],
  },
  {
    client: "MegaMart Retail Chain",
    industry: "Bán lẻ",
    overview: "Chuỗi bán lẻ hơn 50 cửa hàng chuyên về điện tử tiêu dùng và đồ gia dụng.",
    problem: "Sai lệch tồn kho gây thiệt hại $200K mỗi năm với 8 giờ kiểm kho thủ công.",
    solution: "Quản lý tồn kho bằng RFID trên toàn bộ cửa hàng kết hợp chương trình tương tác khách hàng NFC.",
    results: [
      { metric: "Chính xác Tồn kho", value: "98%" },
      { metric: "Giảm Thất thoát", value: "-75%" },
      { metric: "Thời gian Kiểm kho", value: "15 phút" },
      { metric: "Tương tác KH", value: "+60%" },
    ],
  },
  {
    client: "SwiftLog Logistics",
    industry: "Logistics",
    overview: "Nhà cung cấp logistics khu vực quản lý 12 kho hàng và hơn 300 chuyến giao mỗi ngày.",
    problem: "Không có khả năng giám sát thời gian thực giữa các cơ sở dẫn đến giao nhầm và chậm trễ thường xuyên.",
    solution: "Theo dõi RFID toàn trình với quét cổng bến tự động và dashboard quản lý đội xe thời gian thực.",
    results: [
      { metric: "Tốc độ Theo dõi", value: "Thời gian thực" },
      { metric: "Tăng Năng suất", value: "+28%" },
      { metric: "Giảm Chi phí", value: "-30%" },
      { metric: "Tỷ lệ Giao nhầm", value: "<0.1%" },
    ],
  },
];

const CaseStudies = () => (
  <Layout>
    <section className="section-padding">
      <div className="container-wide">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-secondary tracking-wider uppercase">Dự án Tiêu biểu</span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-foreground mt-3">Kết quả Đã được Chứng minh</h1>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">Xem cách các doanh nghiệp hàng đầu đã chuyển đổi vận hành với Viconnec.</p>
        </div>

        <div className="space-y-8 max-w-4xl mx-auto">
          {cases.map((c) => (
            <div key={c.client} className="bg-card rounded-2xl border border-border overflow-hidden hover-lift">
              <div className="p-8">
                <span className="text-xs font-medium bg-secondary/10 text-secondary px-2.5 py-0.5 rounded-full">{c.industry}</span>
                <h2 className="text-2xl font-bold text-foreground mt-3 mb-2">{c.client}</h2>
                <p className="text-sm text-muted-foreground mb-4">{c.overview}</p>

                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-destructive/5 rounded-xl p-4">
                    <h4 className="text-xs font-semibold text-destructive uppercase mb-2">Vấn đề</h4>
                    <p className="text-sm text-foreground">{c.problem}</p>
                  </div>
                  <div className="bg-secondary/5 rounded-xl p-4 md:col-span-2">
                    <h4 className="text-xs font-semibold text-secondary uppercase mb-2">Giải pháp</h4>
                    <p className="text-sm text-foreground">{c.solution}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {c.results.map((r) => (
                    <div key={r.metric} className="bg-muted rounded-xl p-4 text-center">
                      <div className="text-2xl font-extrabold text-secondary flex items-center justify-center gap-1">
                        <TrendingUp size={16} />
                        {r.value}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">{r.metric}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/contact">
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 gap-2">
              Thảo luận Dự án của Bạn <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default CaseStudies;
