import imgNfcTag from "@/assets/products/nfc-tag-pro.jpg";
import imgRfidReader from "@/assets/products/rfid-reader-r200.jpg";
import imgIotGateway from "@/assets/products/iot-gateway-g1.jpg";
import imgSmartScanner from "@/assets/products/smart-scanner-s50.jpg";
import imgPlatform from "@/assets/products/viconnec-platform.jpg";
import imgAnalytics from "@/assets/products/viconnec-analytics.jpg";
import imgMobileSdk from "@/assets/products/viconnec-mobile-sdk.jpg";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  specs: ProductSpec[];
  features: string[];
  useCases: string[];
  relatedSlugs: string[];
}

export const productImages: Record<string, string> = {
  "vx-nfc-tag-pro": imgNfcTag,
  "vx-rfid-reader-r200": imgRfidReader,
  "vx-iot-gateway-g1": imgIotGateway,
  "vx-smart-scanner-s50": imgSmartScanner,
  "viconnec-platform": imgPlatform,
  "viconnec-analytics": imgAnalytics,
  "viconnec-mobile-sdk": imgMobileSdk,
};

export const allProducts: Product[] = [
  {
    slug: "vx-nfc-tag-pro",
    name: "VX-NFC Tag Pro",
    category: "Phần cứng",
    tagline: "Thẻ NFC cấp công nghiệp, bền bỉ vượt trội",
    description: "VX-NFC Tag Pro được thiết kế cho môi trường khắc nghiệt nhất — từ nhà máy sản xuất đến kho hàng ngoài trời. Với chuẩn IP68 chống nước chống bụi và bộ nhớ 8KB, đây là giải pháp lý tưởng cho theo dõi tài sản, kiểm soát truy cập và xác thực sản phẩm.",
    specs: [
      { label: "Chuẩn giao tiếp", value: "ISO 14443A/B" },
      { label: "Tần số", value: "13.56 MHz" },
      { label: "Bộ nhớ", value: "8KB EEPROM" },
      { label: "Chống nước/bụi", value: "IP68" },
      { label: "Khoảng cách đọc", value: "1–5 cm" },
      { label: "Tuổi thọ dữ liệu", value: "10 năm" },
      { label: "Kích thước", value: "Ø30mm × 2mm" },
      { label: "Vật liệu", value: "PVC / Epoxy / Kim loại" },
    ],
    features: [
      "Chống giả mạo với mã UID duy nhất",
      "Tương thích mọi đầu đọc NFC chuẩn ISO",
      "Ghi/đọc không giới hạn lần",
      "Hoạt động không cần pin",
      "Tùy chỉnh in ấn logo & thông tin",
    ],
    useCases: ["Theo dõi tài sản", "Kiểm soát truy cập", "Xác thực sản phẩm", "Quản lý bảo trì"],
    relatedSlugs: ["vx-rfid-reader-r200", "vx-iot-gateway-g1"],
  },
  {
    slug: "vx-rfid-reader-r200",
    name: "VX-RFID Reader R200",
    category: "Phần cứng",
    tagline: "Đầu đọc RFID UHF tầm xa, hiệu suất cao",
    description: "VX-RFID Reader R200 cho phép quét hàng trăm thẻ mỗi giây ở khoảng cách lên đến 12m.",
    specs: [
      { label: "Dải tần", value: "UHF 860–960 MHz" },
      { label: "Tầm đọc", value: "Tối đa 12m" },
      { label: "Tốc độ quét", value: "500+ thẻ/giây" },
      { label: "Kết nối", value: "USB / Ethernet / RS-232" },
      { label: "Anten", value: "4 cổng anten ngoài" },
      { label: "Nguồn", value: "PoE / DC 12V" },
      { label: "Kích thước", value: "260 × 260 × 35mm" },
      { label: "Chuẩn bảo vệ", value: "IP52" },
    ],
    features: [
      "Quét đồng thời hàng trăm thẻ",
      "Firmware cập nhật OTA",
      "API REST tích hợp sẵn",
      "Hỗ trợ đa giao thức EPC Gen2",
      "Cảnh báo thời gian thực qua webhook",
    ],
    useCases: ["Quét kho hàng", "Tự động cổng bến", "Quản lý tồn kho", "Kiểm soát dây chuyền"],
    relatedSlugs: ["vx-nfc-tag-pro", "vx-iot-gateway-g1"],
  },
  {
    slug: "vx-iot-gateway-g1",
    name: "VX-IoT Gateway G1",
    category: "Phần cứng",
    tagline: "Cổng kết nối IoT thông minh, xử lý biên mạnh mẽ",
    description: "VX-IoT Gateway G1 là trung tâm kết nối giữa đầu đọc RFID/NFC và hệ thống quản lý đám mây.",
    specs: [
      { label: "Kết nối", value: "WiFi / 4G LTE / Ethernet" },
      { label: "Xử lý", value: "ARM Cortex-A53, 2GB RAM" },
      { label: "Lưu trữ", value: "16GB eMMC" },
      { label: "Nguồn", value: "PoE / DC 12–48V" },
      { label: "Cổng I/O", value: "4× USB, 2× RS-485, GPIO" },
      { label: "Hệ điều hành", value: "Linux (Yocto)" },
      { label: "Kích thước", value: "150 × 120 × 35mm" },
      { label: "Chuẩn bảo vệ", value: "IP40, -20°C ~ 60°C" },
    ],
    features: [
      "Edge computing giảm độ trễ xuống < 10ms",
      "Hoạt động offline với bộ đệm dữ liệu",
      "Quản lý từ xa qua dashboard",
      "Cập nhật firmware OTA an toàn",
      "Hỗ trợ MQTT, HTTP, WebSocket",
    ],
    useCases: ["Truyền dữ liệu thời gian thực", "Xử lý biên", "Quản lý đa đầu đọc", "Giám sát từ xa"],
    relatedSlugs: ["vx-rfid-reader-r200", "vx-smart-scanner-s50"],
  },
  {
    slug: "vx-smart-scanner-s50",
    name: "VX-Smart Scanner S50",
    category: "Phần cứng",
    tagline: "Máy quét di động thông minh, đa chức năng",
    description: "VX-Smart Scanner S50 là thiết bị di động chạy Android 12 tích hợp NFC, barcode scanner và màn hình cảm ứng 5 inch.",
    specs: [
      { label: "Hệ điều hành", value: "Android 12" },
      { label: "Màn hình", value: "5\" IPS, 1080p" },
      { label: "Quét", value: "NFC + 1D/2D Barcode" },
      { label: "Pin", value: "5000mAh, sạc nhanh" },
      { label: "Bộ nhớ", value: "4GB RAM / 64GB ROM" },
      { label: "Kết nối", value: "WiFi / 4G / Bluetooth 5.0" },
      { label: "Chuẩn bảo vệ", value: "IP65, rơi 1.5m" },
      { label: "Trọng lượng", value: "280g" },
    ],
    features: [
      "Quét NFC + mã vạch cùng lúc",
      "Chạy ứng dụng Android tùy chỉnh",
      "Pin sử dụng cả ngày dài",
      "Chống rơi & chống nước",
      "Tích hợp camera 13MP",
    ],
    useCases: ["Kiểm kho di động", "Xác nhận giao hàng", "Dịch vụ hiện trường", "Bán hàng POS"],
    relatedSlugs: ["vx-nfc-tag-pro", "viconnec-mobile-sdk"],
  },
  {
    slug: "viconnec-platform",
    name: "Viconnec Platform",
    category: "Phần mềm",
    tagline: "Nền tảng quản lý trung tâm, cloud-native",
    description: "Viconnec Platform là hệ thống quản lý tập trung cloud-native, cho phép giám sát toàn bộ thiết bị, dữ liệu và quy trình từ một dashboard duy nhất.",
    specs: [
      { label: "Kiến trúc", value: "Cloud-native, Microservices" },
      { label: "Multi-tenant", value: "Có" },
      { label: "API", value: "REST API, GraphQL" },
      { label: "Xác thực", value: "OAuth 2.0, SSO, SAML" },
      { label: "Uptime SLA", value: "99.9%" },
      { label: "Mã hóa", value: "AES-256, TLS 1.3" },
      { label: "Tích hợp", value: "SAP, Oracle, WMS" },
      { label: "Ngôn ngữ", value: "Việt / Anh" },
    ],
    features: [
      "Dashboard real-time toàn diện",
      "Quản lý người dùng & phân quyền",
      "Tự động hóa quy trình (workflow)",
      "Webhook & event-driven alerts",
      "Audit log đầy đủ",
    ],
    useCases: ["Quản lý tập trung", "Dashboard phân tích", "Tự động hóa quy trình", "Tích hợp ERP"],
    relatedSlugs: ["viconnec-analytics", "viconnec-mobile-sdk"],
  },
  {
    slug: "viconnec-analytics",
    name: "Viconnec Analytics",
    category: "Phần mềm",
    tagline: "Phân tích dữ liệu thời gian thực, dự báo thông minh",
    description: "Viconnec Analytics biến dữ liệu RFID/NFC thô thành insight hành động.",
    specs: [
      { label: "BI Engine", value: "Real-time OLAP" },
      { label: "Báo cáo", value: "Tùy chỉnh, lên lịch tự động" },
      { label: "Cảnh báo", value: "Email, SMS, Webhook" },
      { label: "Xuất dữ liệu", value: "CSV, PDF, API" },
      { label: "AI/ML", value: "Dự báo nhu cầu, anomaly detection" },
      { label: "Lưu trữ", value: "12 tháng lịch sử mặc định" },
      { label: "Tích hợp", value: "Power BI, Tableau, Google Sheets" },
      { label: "Người dùng", value: "Không giới hạn" },
    ],
    features: [
      "Dashboard kéo-thả tùy chỉnh",
      "Phân tích xu hướng & dự báo",
      "Cảnh báo anomaly tự động",
      "So sánh hiệu suất đa chi nhánh",
      "Export báo cáo theo lịch",
    ],
    useCases: ["Giám sát hiệu suất", "Phân tích dự báo", "Theo dõi KPI", "Báo cáo quản trị"],
    relatedSlugs: ["viconnec-platform", "viconnec-mobile-sdk"],
  },
  {
    slug: "viconnec-mobile-sdk",
    name: "Viconnec Mobile SDK",
    category: "Phần mềm",
    tagline: "SDK di động cho phát triển ứng dụng tùy chỉnh",
    description: "Viconnec Mobile SDK cung cấp bộ công cụ phát triển cho iOS, Android, React Native và Flutter.",
    specs: [
      { label: "Nền tảng", value: "iOS / Android" },
      { label: "Framework", value: "React Native, Flutter, Native" },
      { label: "NFC", value: "Đọc/ghi thẻ NFC" },
      { label: "Barcode", value: "1D + 2D (QR)" },
      { label: "Offline", value: "Sync tự động khi có mạng" },
      { label: "Tài liệu", value: "API docs, code samples" },
      { label: "Hỗ trợ", value: "Slack community + email" },
      { label: "Giấy phép", value: "Per-app license" },
    ],
    features: [
      "Quét NFC/barcode trong 1 dòng code",
      "Offline-first architecture",
      "Push notification tích hợp",
      "UI components sẵn có",
      "Sample app & template",
    ],
    useCases: ["Phát triển ứng dụng tùy chỉnh", "Tích hợp NFC", "Quét mã vạch", "App nội bộ doanh nghiệp"],
    relatedSlugs: ["viconnec-platform", "vx-smart-scanner-s50"],
  },
];
