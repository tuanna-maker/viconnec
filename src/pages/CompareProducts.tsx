import { useSearchParams, Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { allProducts, productImages } from "@/data/products";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, CheckCircle, Minus } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const CompareProducts = () => {
  const [searchParams] = useSearchParams();
  const slugs = (searchParams.get("items") || "").split(",").filter(Boolean);
  const products = slugs.map((s) => allProducts.find((p) => p.slug === s)).filter(Boolean);

  if (products.length < 2) {
    return (
      <Layout>
        <section className="section-padding min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Vui lòng chọn ít nhất 2 sản phẩm để so sánh</h1>
            <Link to="/products">
              <Button variant="outline" className="gap-2"><ArrowLeft size={16} /> Quay lại Sản phẩm</Button>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  // Collect all unique spec labels
  const allSpecLabels = Array.from(
    new Set(products.flatMap((p) => p!.specs.map((s) => s.label)))
  );

  // Collect all unique features
  const allFeatures = Array.from(
    new Set(products.flatMap((p) => p!.features))
  );

  const colCount = products.length;

  return (
    <Layout>
      {/* Breadcrumb */}
      <section className="border-b border-border">
        <div className="container-wide py-4 flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">Trang chủ</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-foreground transition-colors">Sản phẩm</Link>
          <span>/</span>
          <span className="text-foreground font-medium">So sánh</span>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-sm font-semibold text-secondary tracking-wider uppercase">So sánh sản phẩm</span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mt-3">Bảng so sánh chi tiết</h1>
              <p className="text-muted-foreground mt-3">So sánh thông số kỹ thuật và tính năng giữa các sản phẩm Viconnec</p>
            </div>
          </ScrollReveal>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              {/* Product headers */}
              <thead>
                <tr>
                  <th className="text-left p-4 w-48"></th>
                  {products.map((p) => (
                    <th key={p!.slug} className="p-4 text-center">
                      <ScrollReveal>
                        <div className="flex flex-col items-center gap-3">
                          <div className="w-24 h-24 rounded-xl bg-muted border border-border overflow-hidden">
                            {productImages[p!.slug] ? (
                              <img src={productImages[p!.slug]} alt={p!.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-muted-foreground/30 text-xs">N/A</div>
                            )}
                          </div>
                          <div>
                            <h3 className="font-bold text-foreground text-sm">{p!.name}</h3>
                            <span className="text-xs text-secondary">{p!.category}</span>
                          </div>
                          <Link to={`/products/${p!.slug}`}>
                            <Button size="sm" variant="outline" className="text-xs gap-1">
                              Chi tiết <ArrowRight size={12} />
                            </Button>
                          </Link>
                        </div>
                      </ScrollReveal>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {/* Section: Specs */}
                <tr>
                  <td colSpan={colCount + 1} className="pt-8 pb-3 px-4">
                    <h2 className="text-lg font-bold text-foreground">Thông số Kỹ thuật</h2>
                  </td>
                </tr>
                {allSpecLabels.map((label, i) => (
                  <tr key={label} className={i % 2 === 0 ? "bg-muted/30" : ""}>
                    <td className="p-4 text-sm font-medium text-muted-foreground whitespace-nowrap">{label}</td>
                    {products.map((p) => {
                      const spec = p!.specs.find((s) => s.label === label);
                      return (
                        <td key={p!.slug} className="p-4 text-center text-sm font-semibold text-foreground">
                          {spec ? spec.value : <Minus size={16} className="mx-auto text-muted-foreground/30" />}
                        </td>
                      );
                    })}
                  </tr>
                ))}

                {/* Section: Features */}
                <tr>
                  <td colSpan={colCount + 1} className="pt-10 pb-3 px-4">
                    <h2 className="text-lg font-bold text-foreground">Tính năng</h2>
                  </td>
                </tr>
                {allFeatures.map((feature, i) => (
                  <tr key={feature} className={i % 2 === 0 ? "bg-muted/30" : ""}>
                    <td className="p-4 text-sm text-muted-foreground max-w-[200px]">{feature}</td>
                    {products.map((p) => (
                      <td key={p!.slug} className="p-4 text-center">
                        {p!.features.includes(feature) ? (
                          <CheckCircle size={20} className="mx-auto text-secondary" />
                        ) : (
                          <Minus size={16} className="mx-auto text-muted-foreground/30" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}

                {/* Section: Use cases */}
                <tr>
                  <td colSpan={colCount + 1} className="pt-10 pb-3 px-4">
                    <h2 className="text-lg font-bold text-foreground">Ứng dụng</h2>
                  </td>
                </tr>
                <tr>
                  <td className="p-4 text-sm text-muted-foreground">Trường hợp sử dụng</td>
                  {products.map((p) => (
                    <td key={p!.slug} className="p-4 text-center">
                      <div className="flex flex-wrap justify-center gap-1.5">
                        {p!.useCases.map((uc) => (
                          <span key={uc} className="text-xs bg-secondary/10 text-secondary px-2 py-0.5 rounded-full">{uc}</span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* CTA */}
          <ScrollReveal>
            <div className="text-center mt-16 bg-primary rounded-2xl p-10">
              <h2 className="text-2xl font-bold text-primary-foreground mb-3">Cần tư vấn chọn sản phẩm?</h2>
              <p className="text-primary-foreground/70 mb-6">Đội ngũ chuyên gia Viconnec sẵn sàng hỗ trợ bạn chọn giải pháp phù hợp nhất.</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link to="/contact">
                  <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 gap-2">
                    Liên hệ Tư vấn <ArrowRight size={16} />
                  </Button>
                </Link>
                <Link to="/products">
                  <Button size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground bg-transparent hover:bg-primary-foreground/10 gap-2">
                    <ArrowLeft size={16} /> Xem thêm Sản phẩm
                  </Button>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default CompareProducts;
