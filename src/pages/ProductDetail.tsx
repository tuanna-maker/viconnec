import { useParams, Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, ArrowRight, CheckCircle, Cpu, Download, ShieldCheck, Zap } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { allProducts, productImages } from "@/data/products";

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = allProducts.find((p) => p.slug === slug);

  if (!product) {
    return (
      <Layout>
        <section className="section-padding min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Không tìm thấy sản phẩm</h1>
            <Link to="/products">
              <Button variant="outline" className="gap-2">
                <ArrowLeft size={16} /> Quay lại Sản phẩm
              </Button>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const relatedProducts = allProducts.filter((p) => product.relatedSlugs.includes(p.slug));

  return (
    <Layout>
      {/* Breadcrumb */}
      <section className="border-b border-border">
        <div className="container-wide py-4 flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">Trang chủ</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-foreground transition-colors">Sản phẩm</Link>
          <span>/</span>
          <span className="text-foreground font-medium">{product.name}</span>
        </div>
      </section>

      {/* Hero */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div className="bg-muted rounded-2xl aspect-square flex items-center justify-center border border-border overflow-hidden">
                {productImages[product.slug] ? (
                  <img src={productImages[product.slug]} alt={product.name} className="w-full h-full object-cover" loading="lazy" width={800} height={800} />
                ) : (
                  <Cpu size={120} className="text-muted-foreground/20" />
                )}
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div>
                <Badge variant="secondary" className="mb-4">{product.category}</Badge>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-3">
                  {product.name}
                </h1>
                <p className="text-lg text-secondary font-semibold mb-4">{product.tagline}</p>
                <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {product.useCases.map((uc) => (
                    <Badge key={uc} variant="outline" className="text-xs">{uc}</Badge>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link to="/contact">
                    <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 gap-2">
                      Yêu cầu Báo giá <ArrowRight size={16} />
                    </Button>
                  </Link>
                  <Link to="/contact">
                    <Button size="lg" variant="outline" className="gap-2">
                      <Download size={16} /> Tải Datasheet
                    </Button>
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Tabs: Specs, Features */}
      <section className="section-padding bg-muted/30">
        <div className="container-wide">
          <Tabs defaultValue="specs" className="max-w-4xl mx-auto">
            <TabsList className="w-full grid grid-cols-2 mb-8">
              <TabsTrigger value="specs">Thông số Kỹ thuật</TabsTrigger>
              <TabsTrigger value="features">Tính năng Nổi bật</TabsTrigger>
            </TabsList>

            <TabsContent value="specs">
              <ScrollReveal>
                <div className="bg-card rounded-2xl border border-border overflow-hidden">
                  {product.specs.map((spec, i) => (
                    <div
                      key={spec.label}
                      className={`flex justify-between items-center px-6 py-4 ${
                        i < product.specs.length - 1 ? "border-b border-border" : ""
                      } ${i % 2 === 0 ? "bg-card" : "bg-muted/30"}`}
                    >
                      <span className="text-sm font-medium text-muted-foreground">{spec.label}</span>
                      <span className="text-sm font-semibold text-foreground">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </TabsContent>

            <TabsContent value="features">
              <ScrollReveal>
                <div className="bg-card rounded-2xl border border-border p-8">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {product.features.map((f) => (
                      <div key={f} className="flex items-start gap-3">
                        <CheckCircle size={20} className="text-secondary mt-0.5 shrink-0" />
                        <span className="text-sm text-foreground">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Trust badges */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              {[
                { icon: ShieldCheck, label: "Bảo hành 24 tháng" },
                { icon: Zap, label: "Triển khai nhanh" },
                { icon: CheckCircle, label: "Hỗ trợ 24/7" },
                { icon: Download, label: "Tài liệu đầy đủ" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mx-auto mb-3">
                    <item.icon size={24} />
                  </div>
                  <span className="text-sm font-medium text-foreground">{item.label}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section className="section-padding bg-muted/30">
          <div className="container-wide">
            <ScrollReveal>
              <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Sản phẩm Liên quan</h2>
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {relatedProducts.map((rp, i) => (
                <ScrollReveal key={rp.slug} delay={i * 100}>
                  <Link to={`/products/${rp.slug}`} className="bg-card rounded-2xl p-6 border border-border hover-lift block group">
                    <div className="w-full h-28 bg-muted rounded-xl mb-3 flex items-center justify-center overflow-hidden">
                      {productImages[rp.slug] ? (
                        <img src={productImages[rp.slug]} alt={rp.name} className="w-full h-full object-cover" loading="lazy" width={400} height={224} />
                      ) : (
                        <Cpu size={32} className="text-muted-foreground/30" />
                      )}
                    </div>
                    <h3 className="font-bold text-foreground mb-1">{rp.name}</h3>
                    <p className="text-xs text-muted-foreground mb-3">{rp.tagline}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-secondary group-hover:gap-2 transition-all">
                      Xem chi tiết <ArrowRight size={14} />
                    </span>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default ProductDetail;
