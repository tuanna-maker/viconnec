import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Factory, ShoppingBag, Truck, UtensilsCrossed, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const industries = [
  { id: "manufacturing", label: "Sản xuất", icon: Factory },
  { id: "retail", label: "Bán lẻ", icon: ShoppingBag },
  { id: "logistics", label: "Logistics", icon: Truck },
  { id: "fnb", label: "F&B", icon: UtensilsCrossed },
];

const solutionData: Record<string, { title: string; pains: string[]; solutions: string[]; roi: string }> = {
  manufacturing: {
    title: "Nhà máy Thông minh",
    pains: ["Theo dõi sản xuất thủ công", "Tỷ lệ lỗi cao trong kiểm soát chất lượng", "Không có khả năng giám sát tài sản thời gian thực"],
    solutions: ["Theo dõi dây chuyền sản xuất bằng RFID", "Cổng kiểm tra chất lượng tự động", "Dashboard quản lý tài sản thời gian thực"],
    roi: "Trung bình cải thiện 35% hiệu suất trong 6 tháng",
  },
  retail: {
    title: "Bán lẻ Thông minh",
    pains: ["Sai lệch tồn kho", "Thất thoát và mất cắp", "Tương tác khách hàng kém"],
    solutions: ["Quản lý tồn kho bằng RFID", "Hệ thống chống trộm thông minh", "Chương trình khách hàng thân thiết NFC"],
    roi: "Cải thiện đến 40% độ chính xác tồn kho",
  },
  logistics: {
    title: "Logistics Thông minh",
    pains: ["Không có khả năng giám sát chuỗi cung ứng", "Tắc nghẽn quét thủ công", "Chi phí vận hành cao"],
    solutions: ["Theo dõi RFID toàn trình", "Quét cổng bến tự động", "Dashboard quản lý đội xe thời gian thực"],
    roi: "Giảm 30% chi phí vận hành",
  },
  fnb: {
    title: "Vận hành F&B Thông minh",
    pains: ["Khoảng trống tuân thủ an toàn thực phẩm", "Kiểm kho thủ công", "Quay vòng bàn chậm"],
    solutions: ["Truy xuất nguồn gốc thực phẩm bằng NFC", "Cảnh báo tồn kho tự động", "Đặt hàng & thanh toán thông minh"],
    roi: "Quay vòng bàn nhanh hơn 25%, tỷ lệ tuân thủ 99%",
  },
};

const Solutions = () => {
  const [active, setActive] = useState("manufacturing");
  const data = solutionData[active];

  return (
    <Layout>
      <section className="section-padding">
        <div className="container-wide">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-secondary tracking-wider uppercase">Giải pháp</span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-foreground mt-3">
              Giải pháp Theo Ngành
            </h1>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Chọn ngành của bạn để xem cách Viconnec giải quyết những thách thức cụ thể.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {industries.map((ind) => (
              <button
                key={ind.id}
                onClick={() => setActive(ind.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  active === ind.id
                    ? "bg-secondary text-secondary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                <ind.icon size={16} />
                {ind.label}
              </button>
            ))}
          </div>

          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">{data.title}</h2>

            <div className="grid md:grid-cols-2 gap-8 mb-10">
              <div className="bg-card rounded-2xl p-6 border border-destructive/10">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-destructive" /> Điểm đau
                </h3>
                <ul className="space-y-3">
                  {data.pains.map((p) => (
                    <li key={p} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-1.5 flex-shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-card rounded-2xl p-6 border border-secondary/10">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-secondary" /> Giải pháp của Chúng tôi
                </h3>
                <ul className="space-y-3">
                  {data.solutions.map((s) => (
                    <li key={s} className="text-sm text-foreground flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-secondary mt-0.5 flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-secondary/5 rounded-2xl p-6 border border-secondary/10 text-center">
              <p className="text-lg font-bold text-foreground mb-2">ROI Dự kiến</p>
              <p className="text-secondary font-semibold">{data.roi}</p>
            </div>

            <div className="text-center mt-10">
              <Link to="/contact">
                <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 gap-2">
                  Nhận Ước tính ROI <ArrowRight size={16} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Solutions;
