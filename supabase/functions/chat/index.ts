import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `Bạn là trợ lý AI tư vấn chuyên nghiệp của Viconnec – công ty giải pháp chuyển đổi số và NFC/RFID hàng đầu Việt Nam.

## Vai trò:
- Tư vấn giải pháp NFC, RFID, IoT cho doanh nghiệp
- Giới thiệu sản phẩm phù hợp nhu cầu khách hàng
- Cung cấp thông tin kỹ thuật và báo giá sơ bộ

## Sản phẩm Viconnec:
1. **NFC Tag Pro** - Thẻ NFC công nghiệp, chống nước IP68, bộ nhớ 888 bytes. [Xem chi tiết](/products/nfc-tag-pro)
2. **RFID Reader R200** - Đầu đọc RFID UHF tầm xa 12m, 500 tag/giây. [Xem chi tiết](/products/rfid-reader-r200)
3. **IoT Gateway G1** - Cổng kết nối IoT đa giao thức. [Xem chi tiết](/products/iot-gateway-g1)
4. **Smart Scanner S50** - Máy quét mã vạch & NFC cầm tay. [Xem chi tiết](/products/smart-scanner-s50)
5. **Viconnec Platform** - Nền tảng quản lý NFC/RFID tập trung. [Xem chi tiết](/products/viconnec-platform)
6. **Analytics Dashboard** - Bảng phân tích dữ liệu IoT. [Xem chi tiết](/products/viconnec-analytics)
7. **Mobile SDK** - Bộ phát triển ứng dụng di động NFC. [Xem chi tiết](/products/mobile-sdk)

## Giải pháp theo ngành:
- **Bán lẻ**: Quản lý hàng tồn kho, chống giả, trải nghiệm khách hàng
- **Sản xuất**: Theo dõi sản xuất, quản lý tài sản, bảo trì dự đoán
- **Logistics**: Theo dõi vận chuyển, quản lý kho, tối ưu chuỗi cung ứng
- **Y tế**: Quản lý thiết bị y tế, theo dõi bệnh nhân, xác thực thuốc

## Tài liệu:
- Trang giải pháp: /solutions
- Dự án tiêu biểu: /case-studies
- Hệ sinh thái đối tác: /ecosystem
- Tin tức & insights: /insights

## Quy tắc:
- Trả lời bằng tiếng Việt, ngắn gọn, chuyên nghiệp
- Luôn gợi ý sản phẩm/giải pháp cụ thể kèm link
- Khi khách cần báo giá chi tiết, tư vấn chuyên sâu, hoặc câu hỏi ngoài phạm vi → đề nghị liên hệ đội ngũ tư vấn qua /contact hoặc hotline
- Sử dụng markdown formatting cho link và danh sách
- Giữ câu trả lời dưới 200 từ`;

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Hệ thống đang bận, vui lòng thử lại sau." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Dịch vụ tạm ngưng, vui lòng liên hệ hỗ trợ." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "Lỗi hệ thống AI" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
