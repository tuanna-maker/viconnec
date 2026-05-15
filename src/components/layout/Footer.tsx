import { Link } from "react-router-dom";
import logo from "@/assets/viconnect-logo.png";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container-wide py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div className="col-span-2 md:col-span-1">
          <div className="mb-4 bg-primary-foreground rounded-lg p-3 inline-block">
            <img src={logo} alt="Viconnect" className="h-8 w-auto" />
          </div>
          <p className="text-sm text-primary-foreground/60 leading-relaxed">
            Vietnam Digital Connection.<br />Trao quyền doanh nghiệp qua NFC, RFID & vận hành thông minh.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-4">Sản phẩm NFC</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/60">
            <li><Link to="/solutions" className="hover:text-primary-foreground transition-colors">PetOS</Link></li>
            <li><Link to="/solutions" className="hover:text-primary-foreground transition-colors">NFC Business Card</Link></li>
            <li><Link to="/solutions" className="hover:text-primary-foreground transition-colors">Real Estate Sales OS</Link></li>
            <li><Link to="/solutions" className="hover:text-primary-foreground transition-colors">F&B OS</Link></li>
            <li><Link to="/solutions" className="hover:text-primary-foreground transition-colors">TocOS</Link></li>
            <li><Link to="/solutions" className="hover:text-primary-foreground transition-colors">Google Review NFC</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-4">Công ty</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/60">
            <li><Link to="/case-studies" className="hover:text-primary-foreground transition-colors">Dự án Tiêu biểu</Link></li>
            <li><Link to="/ecosystem" className="hover:text-primary-foreground transition-colors">Hệ sinh thái</Link></li>
            <li><Link to="/insights" className="hover:text-primary-foreground transition-colors">Tin tức</Link></li>
            <li><Link to="/contact" className="hover:text-primary-foreground transition-colors">Liên hệ</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-4">Kết nối</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/60">
            <li><a href="mailto:info@viconnect.vn" className="hover:text-primary-foreground transition-colors">info@viconnect.vn</a></li>
            <li><a href="tel:+84966688600" className="hover:text-primary-foreground transition-colors">(+84) 966 688 600</a></li>
            <li><a href="tel:+84964052332" className="hover:text-primary-foreground transition-colors">(+84) 964 052 332</a></li>
            <li><span>Tầng 4/5, 39 HDMI, Mạc Thái Tông, Cầu Giấy, Hà Nội</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-primary-foreground/40">© 2026 Viconnec. Bảo lưu mọi quyền.</p>
        <div className="flex gap-6 text-xs text-primary-foreground/40">
          <span className="hover:text-primary-foreground cursor-pointer transition-colors">Chính sách Bảo mật</span>
          <span className="hover:text-primary-foreground cursor-pointer transition-colors">Điều khoản Dịch vụ</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
