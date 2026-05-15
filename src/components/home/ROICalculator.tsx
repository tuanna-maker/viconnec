import { useState, useMemo } from "react";
import { Calculator, TrendingUp, Clock, DollarSign, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Link } from "react-router-dom";
import ScrollReveal from "@/components/ui/ScrollReveal";

const ROICalculator = () => {
  const [employees, setEmployees] = useState(50);
  const [monthlyCost, setMonthlyCost] = useState(200);
  const [manualHours, setManualHours] = useState(20);

  const results = useMemo(() => {
    const annualLaborCost = employees * monthlyCost * 12;
    const automationSaving = 0.35;
    const annualSaving = annualLaborCost * automationSaving;
    const hoursSaved = manualHours * employees * 0.6 * 12;
    const implementationCost = employees * 500000;
    const paybackMonths = Math.ceil((implementationCost / (annualSaving / 12)));
    const threeYearROI = ((annualSaving * 3 - implementationCost) / implementationCost) * 100;

    return {
      annualSaving,
      hoursSaved,
      paybackMonths: Math.min(paybackMonths, 36),
      threeYearROI: Math.max(threeYearROI, 0),
      implementationCost,
    };
  }, [employees, monthlyCost, manualHours]);

  const formatVND = (value: number) =>
    new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(value);

  const formatNumber = (value: number) =>
    new Intl.NumberFormat("vi-VN").format(Math.round(value));

  return (
    <section className="section-padding bg-muted/30">
      <div className="container-wide">
        <ScrollReveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-secondary/10 rounded-full px-4 py-1.5 mb-4">
              <Calculator size={14} className="text-secondary" />
              <span className="text-sm font-medium text-secondary">Máy tính ROI</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
              Ước tính Lợi ích Đầu tư
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Nhập thông tin doanh nghiệp để xem ước tính tiết kiệm chi phí và thời gian hoàn vốn khi triển khai giải pháp Viconnec.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Input Panel */}
          <div className="bg-card rounded-2xl border border-border p-8 space-y-8">
            <h3 className="text-lg font-bold text-foreground">Thông tin Doanh nghiệp</h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Users size={16} className="text-secondary" />
                  Số nhân viên vận hành
                </label>
                <span className="text-sm font-bold text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                  {employees} người
                </span>
              </div>
              <Slider
                value={[employees]}
                onValueChange={(v) => setEmployees(v[0])}
                min={10}
                max={500}
                step={10}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>10</span>
                <span>500</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <DollarSign size={16} className="text-secondary" />
                  Chi phí vận hành / người / tháng
                </label>
                <span className="text-sm font-bold text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                  {formatVND(monthlyCost * 1000)}
                </span>
              </div>
              <Slider
                value={[monthlyCost]}
                onValueChange={(v) => setMonthlyCost(v[0])}
                min={50}
                max={1000}
                step={10}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>50K</span>
                <span>1,000K</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Clock size={16} className="text-secondary" />
                  Giờ thủ công / người / tháng
                </label>
                <span className="text-sm font-bold text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                  {manualHours} giờ
                </span>
              </div>
              <Slider
                value={[manualHours]}
                onValueChange={(v) => setManualHours(v[0])}
                min={5}
                max={80}
                step={5}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>5 giờ</span>
                <span>80 giờ</span>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="bg-primary rounded-2xl p-8 text-primary-foreground flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold mb-6">Kết quả Ước tính</h3>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-primary-foreground/10 rounded-xl p-5">
                  <DollarSign size={20} className="text-secondary mb-2" />
                  <div className="text-2xl font-bold text-secondary">
                    {formatVND(results.annualSaving * 1000)}
                  </div>
                  <div className="text-xs text-primary-foreground/60 mt-1">Tiết kiệm / năm</div>
                </div>

                <div className="bg-primary-foreground/10 rounded-xl p-5">
                  <Clock size={20} className="text-secondary mb-2" />
                  <div className="text-2xl font-bold text-secondary">
                    {formatNumber(results.hoursSaved)}
                  </div>
                  <div className="text-xs text-primary-foreground/60 mt-1">Giờ tiết kiệm / năm</div>
                </div>

                <div className="bg-primary-foreground/10 rounded-xl p-5">
                  <TrendingUp size={20} className="text-secondary mb-2" />
                  <div className="text-2xl font-bold text-secondary">
                    {results.paybackMonths} tháng
                  </div>
                  <div className="text-xs text-primary-foreground/60 mt-1">Thời gian hoàn vốn</div>
                </div>

                <div className="bg-primary-foreground/10 rounded-xl p-5">
                  <Calculator size={20} className="text-secondary mb-2" />
                  <div className="text-2xl font-bold text-secondary">
                    {Math.round(results.threeYearROI)}%
                  </div>
                  <div className="text-xs text-primary-foreground/60 mt-1">ROI sau 3 năm</div>
                </div>
              </div>

              <p className="text-xs text-primary-foreground/50 mb-6">
                * Ước tính dựa trên mức tự động hóa 35% quy trình vận hành và giảm 60% thời gian thủ công. Kết quả thực tế có thể khác biệt.
              </p>
            </div>

            <Link to="/contact">
              <Button
                size="lg"
                className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 h-12 gap-2"
              >
                Nhận Báo cáo ROI Chi tiết
                <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ROICalculator;
