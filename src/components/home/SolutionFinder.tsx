import { useState } from "react";
import { Factory, ShoppingBag, Truck, UtensilsCrossed, Building2, Users, AlertTriangle, Link2, BarChart3, Clock, Shield, Zap, ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const industries = [
  { id: "manufacturing", label: "Sản xuất", icon: Factory },
  { id: "retail", label: "Bán lẻ", icon: ShoppingBag },
  { id: "logistics", label: "Logistics", icon: Truck },
  { id: "fnb", label: "F&B", icon: UtensilsCrossed },
];

const sizes = [
  { id: "small", label: "Nhỏ", desc: "< 50 nhân viên", icon: Users },
  { id: "medium", label: "Vừa", desc: "50–500 nhân viên", icon: Building2 },
  { id: "large", label: "Lớn", desc: "500+ nhân viên", icon: Building2 },
];

const problems = [
  { id: "manual", label: "Vận hành thủ công", icon: AlertTriangle },
  { id: "disconnected", label: "Hệ thống rời rạc", icon: Link2 },
  { id: "no-data", label: "Thiếu dữ liệu thời gian thực", icon: BarChart3 },
  { id: "slow", label: "Quy trình chậm", icon: Clock },
  { id: "security", label: "Bảo mật yếu", icon: Shield },
  { id: "cost", label: "Chi phí vận hành cao", icon: Zap },
];

type Result = {
  title: string;
  description: string;
  features: string[];
  roi: string;
  timeline: string;
  product: string;
};

function getRecommendation(industry: string, size: string, selectedProblems: string[]): Result {
  const base: Record<string, Result> = {
    manufacturing: {
      title: "Nhà máy Thông minh",
      description: "Giải pháp tự động hóa sản xuất với RFID theo dõi dây chuyền, kiểm soát chất lượng tự động và quản lý tài sản thời gian thực.",
      features: ["Theo dõi dây chuyền sản xuất RFID", "Cổng kiểm tra chất lượng tự động", "Dashboard quản lý tài sản", "Tích hợp ERP/MES"],
      roi: "Cải thiện 35% hiệu suất trong 6 tháng",
      timeline: "4–8 tuần triển khai",
      product: "VX-RFID Reader R200 + Viconnec Platform",
    },
    retail: {
      title: "Bán lẻ Thông minh",
      description: "Quản lý tồn kho chính xác, chống thất thoát và tương tác khách hàng qua NFC/RFID.",
      features: ["Quản lý tồn kho RFID", "Chống trộm thông minh", "Chương trình khách hàng thân thiết NFC", "Phân tích hành vi mua sắm"],
      roi: "Tăng 40% độ chính xác tồn kho",
      timeline: "3–6 tuần triển khai",
      product: "VX-NFC Tag Pro + Viconnec Analytics",
    },
    logistics: {
      title: "Logistics Thông minh",
      description: "Giám sát chuỗi cung ứng toàn trình với quét tự động và theo dõi đội xe thời gian thực.",
      features: ["Theo dõi RFID toàn trình", "Quét cổng bến tự động", "Dashboard đội xe thời gian thực", "Tích hợp WMS"],
      roi: "Giảm 30% chi phí vận hành",
      timeline: "6–10 tuần triển khai",
      product: "VX-RFID Reader R200 + VX-IoT Gateway G1",
    },
    fnb: {
      title: "Vận hành F&B Thông minh",
      description: "Truy xuất nguồn gốc thực phẩm, quản lý tồn kho tự động và đặt hàng thông minh.",
      features: ["Truy xuất nguồn gốc NFC", "Cảnh báo tồn kho tự động", "Đặt hàng & thanh toán thông minh", "Tuân thủ an toàn thực phẩm"],
      roi: "Quay vòng bàn nhanh hơn 25%",
      timeline: "3–5 tuần triển khai",
      product: "VX-NFC Tag Pro + VX-Smart Scanner S50",
    },
  };

  const result = { ...base[industry] };

  if (size === "small") {
    result.product = "Gói Khởi đầu — " + result.product;
    result.timeline = result.timeline.replace(/\d+–\d+/, (m) => {
      const [a, b] = m.split("–").map(Number);
      return `${Math.max(2, a - 1)}–${b - 1}`;
    });
  } else if (size === "large") {
    result.features.push("Hỗ trợ triển khai đa chi nhánh");
    result.product += " + Gói Enterprise";
  }

  if (selectedProblems.includes("security")) {
    result.features.push("Kiểm soát truy cập NFC nâng cao");
  }
  if (selectedProblems.includes("no-data")) {
    result.features.push("BI & báo cáo thời gian thực nâng cao");
  }

  return result;
}

const steps = ["industry", "size", "problems"] as const;
type Step = (typeof steps)[number];

const SolutionFinder = () => {
  const [step, setStep] = useState<Step>("industry");
  const [industry, setIndustry] = useState("");
  const [size, setSize] = useState("");
  const [selectedProblems, setSelectedProblems] = useState<string[]>([]);
  const [result, setResult] = useState<Result | null>(null);

  const currentIndex = steps.indexOf(step);

  const toggleProblem = (id: string) => {
    setSelectedProblems((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const handleNext = () => {
    if (step === "industry" && industry) setStep("size");
    else if (step === "size" && size) setStep("problems");
    else if (step === "problems" && selectedProblems.length > 0) {
      setResult(getRecommendation(industry, size, selectedProblems));
    }
  };

  const handleBack = () => {
    if (step === "size") setStep("industry");
    else if (step === "problems") setStep("size");
  };

  const handleReset = () => {
    setStep("industry");
    setIndustry("");
    setSize("");
    setSelectedProblems([]);
    setResult(null);
  };

  if (result) {
    return (
      <section className="section-padding bg-muted/50">
        <div className="container-tight">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-secondary tracking-wider uppercase">Kết quả Gợi ý</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mt-3">
              Giải pháp Phù hợp cho Bạn
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="bg-card rounded-2xl border border-secondary/20 overflow-hidden">
              <div className="bg-secondary/5 p-8 border-b border-secondary/10">
                <h3 className="text-2xl font-bold text-foreground mb-2">{result.title}</h3>
                <p className="text-muted-foreground">{result.description}</p>
              </div>

              <div className="p-8 space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">Tính năng Đề xuất</h4>
                  <ul className="space-y-2">
                    {result.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                        <CheckCircle2 size={16} className="text-secondary mt-0.5 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="bg-muted rounded-xl p-4 text-center">
                    <div className="text-xs text-muted-foreground mb-1">ROI Dự kiến</div>
                    <div className="text-sm font-bold text-secondary">{result.roi}</div>
                  </div>
                  <div className="bg-muted rounded-xl p-4 text-center">
                    <div className="text-xs text-muted-foreground mb-1">Thời gian</div>
                    <div className="text-sm font-bold text-foreground">{result.timeline}</div>
                  </div>
                  <div className="bg-muted rounded-xl p-4 text-center">
                    <div className="text-xs text-muted-foreground mb-1">Sản phẩm</div>
                    <div className="text-sm font-bold text-foreground">{result.product}</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Link to="/contact" className="flex-1">
                    <Button size="lg" className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 gap-2">
                      Đặt lịch Tư vấn <ArrowRight size={16} />
                    </Button>
                  </Link>
                  <Button size="lg" variant="outline" onClick={handleReset} className="gap-2">
                    <RotateCcw size={16} /> Tìm lại
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding bg-muted/50">
      <div className="container-tight">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-secondary tracking-wider uppercase">Công cụ Tìm Giải pháp</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mt-3">
            Tìm Giải pháp <span className="text-gradient">Phù hợp</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Trả lời 3 câu hỏi để nhận gợi ý giải pháp tùy chỉnh cho doanh nghiệp của bạn.
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                i <= currentIndex ? "bg-secondary text-secondary-foreground" : "bg-muted-foreground/20 text-muted-foreground"
              }`}>
                {i + 1}
              </div>
              {i < steps.length - 1 && (
                <div className={`w-12 h-0.5 transition-colors ${i < currentIndex ? "bg-secondary" : "bg-muted-foreground/20"}`} />
              )}
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto">
          {step === "industry" && (
            <div className="animate-fade-up">
              <h3 className="text-lg font-bold text-foreground text-center mb-6">Ngành nghề của bạn là gì?</h3>
              <div className="grid grid-cols-2 gap-4">
                {industries.map((ind) => (
                  <button
                    key={ind.id}
                    onClick={() => setIndustry(ind.id)}
                    className={`flex flex-col items-center gap-3 p-6 rounded-2xl border-2 transition-all ${
                      industry === ind.id
                        ? "border-secondary bg-secondary/5 shadow-sm"
                        : "border-border bg-card hover:border-secondary/30"
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      industry === ind.id ? "bg-secondary/10 text-secondary" : "bg-muted text-muted-foreground"
                    }`}>
                      <ind.icon size={24} />
                    </div>
                    <span className="text-sm font-semibold text-foreground">{ind.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === "size" && (
            <div className="animate-fade-up">
              <h3 className="text-lg font-bold text-foreground text-center mb-6">Quy mô doanh nghiệp?</h3>
              <div className="grid grid-cols-3 gap-4">
                {sizes.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSize(s.id)}
                    className={`flex flex-col items-center gap-2 p-6 rounded-2xl border-2 transition-all ${
                      size === s.id
                        ? "border-secondary bg-secondary/5 shadow-sm"
                        : "border-border bg-card hover:border-secondary/30"
                    }`}
                  >
                    <span className="text-base font-bold text-foreground">{s.label}</span>
                    <span className="text-xs text-muted-foreground">{s.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === "problems" && (
            <div className="animate-fade-up">
              <h3 className="text-lg font-bold text-foreground text-center mb-2">Thách thức chính của bạn?</h3>
              <p className="text-sm text-muted-foreground text-center mb-6">Chọn tối đa 3 vấn đề</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {problems.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => toggleProblem(p.id)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all text-center ${
                      selectedProblems.includes(p.id)
                        ? "border-secondary bg-secondary/5 shadow-sm"
                        : "border-border bg-card hover:border-secondary/30"
                    }`}
                  >
                    <p.icon size={20} className={selectedProblems.includes(p.id) ? "text-secondary" : "text-muted-foreground"} />
                    <span className="text-xs font-medium text-foreground">{p.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={step === "industry"}
              className="gap-2"
            >
              Quay lại
            </Button>
            <Button
              onClick={handleNext}
              disabled={
                (step === "industry" && !industry) ||
                (step === "size" && !size) ||
                (step === "problems" && selectedProblems.length === 0)
              }
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 gap-2"
            >
              {step === "problems" ? "Xem Gợi ý" : "Tiếp theo"} <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionFinder;
