import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => (
  <section className="relative min-h-[90vh] flex items-center overflow-hidden">
    <div className="absolute inset-0">
      <img src={heroBg} alt="" className="w-full h-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
    </div>

    <div className="relative container-wide py-20 md:py-32">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/20 rounded-full px-4 py-1.5 mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse-glow" />
          <span className="text-sm font-medium text-primary-foreground/80">Nền tảng NFC – Hệ điều hành Vận hành theo Ngành</span>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-primary-foreground leading-[1.1] mb-6 animate-fade-up">
          Một chạm NFC –{" "}
          <span className="text-gradient">Vận hành cả Doanh nghiệp</span>
        </h1>

        <p className="text-lg md:text-xl text-primary-foreground/70 max-w-xl mb-10 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          Hệ sinh thái NFC của Viconnect: PetOS, NFC Business Card, BĐS OS, F&B OS, TocOS, Google Review NFC – mỗi ngành một hệ điều hành riêng.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <Link to="/solutions">
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-base px-8 h-12 gap-2">
              Khám phá Giải pháp
              <ArrowRight size={18} />
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground bg-transparent hover:bg-primary-foreground/10 text-base px-8 h-12 gap-2">
              <Play size={16} />
              Đặt lịch Demo
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-primary-foreground/10 max-w-lg animate-fade-up" style={{ animationDelay: "0.3s" }}>
          {[
            { value: "150+", label: "Khách hàng Doanh nghiệp" },
            { value: "99.9%", label: "Thời gian Hoạt động" },
            { value: "3x", label: "ROI Trung bình" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl md:text-3xl font-bold text-secondary">{stat.value}</div>
              <div className="text-xs text-primary-foreground/50 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
