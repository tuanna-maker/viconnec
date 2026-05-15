import Layout from "@/components/layout/Layout";
import { Building2, Users, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const nodes = [
  {
    icon: Building2,
    title: "Doanh nghiệp",
    description: "Đối tác doanh nghiệp ứng dụng công nghệ Viconnec để số hóa vận hành.",
    count: "150+",
    examples: ["Sản xuất", "Chuỗi Bán lẻ", "Nhà cung cấp Logistics", "Tập đoàn F&B"],
  },
  {
    icon: TrendingUp,
    title: "Nhà đầu tư & Đối tác",
    description: "Nhà đầu tư chiến lược và đối tác công nghệ thúc đẩy đổi mới.",
    count: "30+",
    examples: ["Quỹ đầu tư", "Đối tác Công nghệ", "Nhà tích hợp Hệ thống", "OEM Phần cứng"],
  },
  {
    icon: Users,
    title: "Người dùng Cuối",
    description: "Hàng triệu người tiêu dùng tương tác với trải nghiệm NFC mỗi ngày.",
    count: "2M+",
    examples: ["Thanh toán Không tiếp xúc", "Truy cập Thông minh", "Xác thực Sản phẩm", "Khách hàng Thân thiết"],
  },
];

const Ecosystem = () => (
  <Layout>
    <section className="section-padding">
      <div className="container-wide">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-secondary tracking-wider uppercase">Hệ sinh thái</span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-foreground mt-3">Mạng lưới Viconnec</h1>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">Hệ sinh thái kết nối doanh nghiệp, đối tác và người tiêu dùng qua đổi mới số.</p>
        </div>

        <div className="relative max-w-4xl mx-auto mb-16">
          <div className="grid md:grid-cols-3 gap-8">
            {nodes.map((node, i) => (
              <div key={node.title} className="relative">
                <div className="bg-card rounded-2xl p-8 border border-border hover-lift text-center">
                  <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                    <node.icon size={28} className="text-secondary" />
                  </div>
                  <div className="text-3xl font-extrabold text-secondary mb-1">{node.count}</div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{node.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{node.description}</p>
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {node.examples.map((ex) => (
                      <span key={ex} className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{ex}</span>
                    ))}
                  </div>
                </div>
                {i < nodes.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 border-t-2 border-dashed border-secondary/30" />
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-8">
            <div className="bg-primary rounded-full px-6 py-3 text-primary-foreground text-sm font-bold flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-secondary animate-pulse-glow" />
              Nền tảng Viconnec — Kết nối Mọi thứ
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link to="/contact">
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 gap-2">
              Tham gia Hệ sinh thái <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default Ecosystem;
