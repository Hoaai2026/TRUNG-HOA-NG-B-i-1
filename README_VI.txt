HỌC TRUNG HOA NGỮ – BẢN TỔNG HỢP DỮ LIỆU + HÌNH ẢNH + NGHE/NÓI
=================================================================

CẤU TRÚC
- index.html, app.js: giao diện học và chức năng tương tác.
- data/corpus.json: bộ dữ liệu 13.250 câu, 14 chặng (Lớp Mầm + Lớp 1–13).
- data/mapping_14_levels.csv: bản đồ hình bìa theo 14 chặng.
- assets/stage/: 16 ảnh bìa/chủ đề theo chặng.
- assets/topic/: 16 ảnh minh họa từ vựng/chủ đề.

CHỨC NĂNG CÓ TRONG BẢN NÀY
- Chọn chặng, chuyển câu trước/sau.
- Hiển thị chữ Hán giản thể, Pinyin, nghĩa tiếng Việt.
- Ảnh minh họa theo chủ đề; ảnh bìa theo chặng nếu không có ảnh chủ đề phù hợp.
- Đọc tiếng Trung bằng SpeechSynthesis/TTS có sẵn của thiết bị/trình duyệt; nút giọng nữ, giọng nam (nếu thiết bị có giọng tương ứng) và nghe chậm.
- Luyện nói qua SpeechRecognition nếu trình duyệt hỗ trợ; hiện độ khớp văn bản nhận dạng, KHÔNG phải điểm chấm phát âm/thanh điệu bằng AI.
- Tìm kiếm câu theo chữ Hán, Pinyin hoặc nghĩa tiếng Việt.

LƯU Ý QUAN TRỌNG VỀ CHẤT LƯỢNG VÀ PHÁT HÀNH
1. Bộ 13.250 câu hiện là dữ liệu bản nháp tạo theo khung câu/chủ đề. Chính metadata của dữ liệu ghi rõ cần chuyên gia tiếng Trung rà soát ngữ pháp, Pinyin, biến điệu, tính tự nhiên và bản dịch. Không nên dùng làm giáo trình thương mại chính thức trước khi thẩm định.
2. Không có 13.250 tệp âm thanh thu âm sẵn. Ứng dụng tạo giọng đọc tại thiết bị bằng TTS. Giọng nam/nữ tùy hệ điều hành/trình duyệt, không đảm bảo mọi máy đều có đủ hai giọng tiếng Trung.
3. Chức năng micro phụ thuộc trình duyệt và quyền micro, thường cần HTTPS. Chấm điểm AI thực sự cần backend/dịch vụ nhận dạng và đánh giá phát âm; chưa được triển khai trong gói tĩnh này.
4. Ảnh hiện là thư viện hình theo chủ đề/chặng được tái sử dụng, không phải 13.250 ảnh độc lập cho từng câu. Các ảnh theo chủ đề được chọn theo nhãn chủ đề; ảnh bìa dùng làm ảnh dự phòng.
5. Đây là gói web tĩnh có thể đưa lên GitHub Pages để chạy thử. Đây chưa phải ứng dụng native iOS/Android, chưa có tài khoản, đồng bộ đa thiết bị, thanh toán, quảng cáo, quản trị hoặc backend.

CÁCH CHẠY THỬ
- Giải nén ZIP.
- Đưa toàn bộ thư mục lên một repository GitHub, giữ nguyên cấu trúc.
- Vào Settings > Pages > Deploy from a branch, chọn nhánh main và thư mục /(root), Save.
- Mở URL GitHub Pages được cấp. Không đổi tên hoặc di chuyển riêng index.html/data/assets.
- Trên iPhone, mở bằng Safari; cấp quyền micro nếu được hỏi. Để nghe tiếng Trung, thiết bị cần có giọng đọc tiếng Trung trong cài đặt hệ thống.

BẢN NÀY ĐƯỢC ĐÓNG GÓI NGÀY 29-11-2026.

KIỂM TRA TRÙNG LẶP – BẢN ĐIỀU CHỈNH
- Đã kiểm tra đủ 13.250 bản ghi.
- Không phát hiện câu giản thể hoặc phồn thể trùng nguyên văn sau khi chuẩn hóa dấu câu/khoảng trắng.
- Có 4.416 nhóm Pinyin lặp và 4.417 nhóm nghĩa tiếng Việt lặp. Đây là tín hiệu cần rà soát theo ngữ cảnh, không đồng nghĩa tất cả đều là câu trùng nghĩa.
- Đã gắn dedup_review_flags vào bản ghi liên quan và thêm CSV liệt kê các nhóm cần rà soát.
- Không tự động thay câu tiếng Trung/Pinyin bằng câu phỏng đoán vì có nguy cơ tạo lỗi ngôn ngữ. Vì vậy đây là bản kiểm tra và đánh dấu lặp, chưa phải bản biên tập ngôn ngữ cuối cùng.
