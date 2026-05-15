import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Cpu, Monitor, Package, ArrowRight, GitCompareArrows, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { allProducts, productImages } from "@/data/products";

const categories = [
  { id: "hardware", label: "Phần cứng", icon: Cpu },
  { id: "software", label: "Phần mềm", icon: Monitor },
  { id: "bundles", label: "Gói giải pháp", icon: Package },
];

const categoryMap: Record<string, string> = {
  "Phần cứng": "hardware",
  "Phần mềm": "software",
};

const bundleProducts = [
  { name: "Gói Khởi đầu Nhà máy", slug: "goi-khoi-dau-nha-may", specs: "5x Đầu đọc R200 + Gateway + Bản quyền Platform", useCases: ["Số hóa nhà máy nhỏ", "Chương trình thí điểm", "Triển khai POC"] },
  { name: "Gói Bán lẻ Toàn diện", slug: "goi-ban-le-toan-dien", specs: "20x Thẻ NFC + 3x Đầu đọc + Analytics", useCases: ["Số hóa cửa hàng", "Cải tổ tồn kho", "Tương tác khách hàng"] },
];

const Products = () => {
  const [active, setActive] = useState("hardware");
  const [selected, setSelected] = useState<string[]>([]);
  const navigate = useNavigate();

  const getProducts = () => {
    if (active === "bundles") return bundleProducts;
    const cat = active === "hardware" ? "Phần cứng" : "Phần mềm";
    return allProducts
      .filter((p) => p.category === cat)
      .map((p) => ({ name: p.name, slug: p.slug, specs: p.specs.map((s) => `${s.value}`).join(", "), useCases: p.useCases }));
  };

  const toggleSelect = (slug: string) => {
    setSelected((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 3) return prev;
      return [...prev, slug];
    });
  };

  const isComparable = (slug: string) => allProducts.some((p) => p.slug === slug);

  const products = getProducts();

  return (
    <Layout>
      <section className="section-padding">
        <div className="container-wide">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-secondary tracking-wider uppercase">Sản phẩm</span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-foreground mt-3">Danh mục Sản phẩm</h1>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">Phần cứng, phần mềm và gói giải pháp cấp doanh nghiệp.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  active === cat.id ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                <cat.icon size={16} />
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {products.map((p) => {
              const comparable = isComparable(p.slug);
              const isSelected = selected.includes(p.slug);
              return (
                <div key={p.name} className={`bg-card rounded-2xl p-6 border transition-all hover-lift relative ${isSelected ? "border-secondary ring-2 ring-secondary/20" : "border-border"}`}>
                  {comparable && (
                    <button
                      onClick={(e) => { e.preventDefault(); toggleSelect(p.slug); }}
                      className={`absolute top-3 right-3 z-10 w-7 h-7 rounded-full flex items-center justify-center transition-all text-xs font-bold ${
                        isSelected
                          ? "bg-secondary text-secondary-foreground"
                          : "bg-muted text-muted-foreground hover:bg-secondary/20 hover:text-secondary"
                      }`}
                      title={isSelected ? "Bỏ chọn" : "Chọn so sánh"}
                    >
                      {isSelected ? <X size={14} /> : <GitCompareArrows size={14} />}
                    </button>
                  )}
                  <Link to={`/products/${p.slug}`} className="block group">
                    <div className="w-full h-32 bg-muted rounded-xl mb-4 flex items-center justify-center overflow-hidden">
                      {productImages[p.slug] ? (
                        <img src={productImages[p.slug]} alt={p.name} className="w-full h-full object-cover" loading="lazy" width={400} height={256} />
                      ) : (
                        <Cpu size={40} className="text-muted-foreground/30" />
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-1">{p.name}</h3>
                    <p className="text-xs text-muted-foreground mb-4 font-mono">{p.specs}</p>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {p.useCases.map((u) => (
                        <span key={u} className="text-xs bg-secondary/10 text-secondary px-2 py-0.5 rounded-full">{u}</span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-secondary group-hover:gap-2 transition-all">
                      Xem Chi tiết <ArrowRight size={14} />
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link to="/contact">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 gap-2">
                Yêu cầu Báo giá <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Floating compare bar */}
      {selected.length >= 2 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-primary text-primary-foreground rounded-2xl shadow-2xl px-6 py-4 flex items-center gap-4 animate-fade-up border border-border/20">
          <div className="flex items-center gap-2">
            <GitCompareArrows size={20} />
            <span className="text-sm font-medium">
              Đã chọn {selected.length} sản phẩm
            </span>
          </div>
          <div className="flex gap-2">
            {selected.map((slug) => {
              const prod = allProducts.find((p) => p.slug === slug);
              return prod ? (
                <span key={slug} className="text-xs bg-primary-foreground/10 px-2 py-1 rounded-full">{prod.name}</span>
              ) : null;
            })}
          </div>
          <Button
            onClick={() => navigate(`/products/compare?items=${selected.join(",")}`)}
            size="sm"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 gap-1"
          >
            So sánh <ArrowRight size={14} />
          </Button>
          <button onClick={() => setSelected([])} className="text-primary-foreground/60 hover:text-primary-foreground ml-1">
            <X size={18} />
          </button>
        </div>
      )}
    </Layout>
  );
};

export default Products;
