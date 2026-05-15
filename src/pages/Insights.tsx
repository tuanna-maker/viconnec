import Layout from "@/components/layout/Layout";
import { Clock } from "lucide-react";

const posts = [
  {
    title: "NFC đang Cách mạng hóa Ngành Sản xuất Việt Nam như thế nào",
    category: "Xu hướng Ngành",
    date: "15 Th3, 2026",
    readTime: "5 phút",
    excerpt: "Khám phá cách công nghệ NFC đang thúc đẩy cải thiện hiệu suất tại các nhà máy Việt Nam.",
  },
  {
    title: "RFID vs. Mã vạch: Phân tích Chi phí-Lợi ích cho Nhà bán lẻ",
    category: "Hướng dẫn",
    date: "8 Th3, 2026",
    readTime: "7 phút",
    excerpt: "So sánh toàn diện giúp nhà bán lẻ chọn công nghệ phù hợp cho vận hành.",
  },
  {
    title: "5 Dấu hiệu Chuỗi cung ứng Cần Chuyển đổi Số",
    category: "Chiến lược",
    date: "28 Th2, 2026",
    readTime: "4 phút",
    excerpt: "Những chỉ báo quan trọng cho thấy hoạt động logistics của bạn đã sẵn sàng nâng cấp.",
  },
  {
    title: "ROI của Hệ thống Kiểm soát Truy cập Thông minh",
    category: "Nghiên cứu",
    date: "20 Th2, 2026",
    readTime: "6 phút",
    excerpt: "Dữ liệu thực tế về tiết kiệm chi phí và cải thiện bảo mật từ hệ thống NFC.",
  },
  {
    title: "Xây dựng Nhà máy Sẵn sàng IoT: Hướng dẫn Từng bước",
    category: "Hướng dẫn",
    date: "12 Th2, 2026",
    readTime: "8 phút",
    excerpt: "Khung thực tế cho lãnh đạo sản xuất lập kế hoạch hành trình IoT.",
  },
  {
    title: "Viconnec tại Vietnam Tech Summit 2026",
    category: "Tin tức",
    date: "5 Th2, 2026",
    readTime: "3 phút",
    excerpt: "Điểm nhấn từ bài phát biểu về tương lai doanh nghiệp kết nối tại Đông Nam Á.",
  },
];

const Insights = () => (
  <Layout>
    <section className="section-padding">
      <div className="container-wide">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-secondary tracking-wider uppercase">Tin tức</span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-foreground mt-3">Blog & Tài nguyên</h1>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">Góc nhìn chuyên gia về NFC, RFID và chuyển đổi số.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {posts.map((post) => (
            <article key={post.title} className="bg-card rounded-2xl border border-border overflow-hidden hover-lift cursor-pointer group">
              <div className="h-40 bg-muted flex items-center justify-center">
                <span className="text-xs font-medium bg-secondary/10 text-secondary px-3 py-1 rounded-full">{post.category}</span>
              </div>
              <div className="p-6">
                <h3 className="text-base font-bold text-foreground mb-2 group-hover:text-secondary transition-colors leading-snug">{post.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{post.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Insights;
