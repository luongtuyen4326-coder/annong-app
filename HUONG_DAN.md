# AnNông v2 – Hướng dẫn đặt code, ảnh và cập nhật

## 0. Bản này khác bản cũ ở đâu
- Bỏ công thức tạm "mối nguy × phơi nhiễm" và dữ liệu mẫu. Thay bằng **điểm cảnh báo tình huống S = T + B + N + M** và **70 sản phẩm thật** của nhóm.
- 4 câu hỏi (công việc, bảo hộ, tuân thủ nhãn, điều kiện xung quanh), kết quả **Mức 1 / Mức 2 / Mức 3** hoặc **DỪNG – Khắc phục trước khi sử dụng**, đúng như file Word và file JSON của nhóm.
- Trang sản phẩm: thành phần, thông tin ghi trên nhãn (trích dẫn), tiếp xúc và phòng ngừa, cảnh báo hoạt chất (tham khảo, không cộng điểm), ảnh nhãn, nguồn.
- Tìm kiếm gõ không dấu vẫn ra ("diet chuot"). Ô tìm kiếm chỉ hiện ở tab Tra cứu.

## 1. Cấu trúc thư mục (giữ nguyên như dưới đây)
```
AnNong/
├── index.html        giao diện
├── app.js            điều khiển giao diện
├── engine.js         QUY TẮC TÍNH ĐIỂM (S = T+B+N+M, điều kiện Dừng)
├── data.js           DỮ LIỆU + QUY TẮC (file tự sinh, đừng sửa tay)
├── sw.js             giúp chạy offline (có dòng VERSION để đổi khi cập nhật)
├── manifest.json     khai báo cài đặt như app
├── icon-192.png, icon-512.png
├── anh/              TOÀN BỘ ẢNH NHÃN (xem mục 3)
└── tools/            công cụ hỗ trợ (không cần đưa lên mạng cũng được)
    ├── tao_data.py   chuyển 2 file JSON -> data.js
    ├── nen_anh.py    nén ảnh và kiểm tra thiếu/thừa ảnh
    ├── test_engine.js chạy kiểm thử phần tính điểm
    └── 2 file AnNong_*.json (nguồn dữ liệu)
```

## 2. Code đúng rồi thì dán vào đâu?
Không cần dán từng đoạn. Cách làm:
1. Giải nén `AnNong-app-v2.zip` ra một thư mục, mở thư mục đó bằng **Visual Studio Code** (File → Open Folder).
2. Nếu bạn đang có thư mục app cũ: **xóa các file cũ** (index.html, app.js, data.js, sw.js) rồi chép các file mới vào, hoặc đơn giản là dùng luôn thư mục mới.
3. Mỗi loại thay đổi sửa ở đúng một nơi:

| Muốn đổi | Sửa ở | Cách làm |
|---|---|---|
| Thêm/sửa sản phẩm, hoạt chất, nhãn | 2 file JSON | Sửa JSON (hoặc gửi file mới), rồi chạy `python tools/tao_data.py tools data.js` để sinh lại `data.js` |
| Điểm, ngưỡng, câu hỏi, điều kiện Dừng | file JSON `AnNong_Du_lieu_danh_gia_tinh_huong_70SP.json` | Sửa JSON rồi chạy lại `tao_data.py`. Không phải sửa `engine.js` |
| Cách tính (logic) | `engine.js` | Sửa rồi chạy `node tools/test_engine.js` để kiểm tra |
| Màu sắc, kiểu chữ, bố cục | phần `<style>` trong `index.html` | Sửa các biến ở đầu `:root{...}` |
| Chữ hiển thị trong trang | `app.js` | Tìm đoạn chữ cần đổi |

Xem thử trên máy tính: cài tiện ích **Live Server** trong VS Code, bấm phải `index.html` → Open with Live Server (mở bằng cách bấm đúp file cũng được nhưng ảnh/offline có thể khác khi chạy thật).

## 3. Ảnh: tạo thư mục thế nào?
**Chỉ cần MỘT thư mục tên `anh` (viết thường, không dấu), nằm cạnh `index.html`. Không tạo thư mục con theo từng sản phẩm.**
```
anh/SP001_Anh01.png
anh/SP001_Anh02.png
anh/SP002_Anh01.png   ...  (tổng 153 ảnh)
```
- Tên file phải **giống hệt** tên trong dữ liệu (SP + 3 số + `_Anh` + 2 số). Tên ảnh trong 4 file zip của nhóm (SP_001_025.zip, SP_026_050.zip, SP_051_075.zip, SP_076_100.zip) đã đúng, không trùng nhau nên gộp chung được.
- App tự thử cả `.jpg` lẫn `.png`, nên ảnh đã nén thành `.jpg` vẫn hiện đúng dù dữ liệu ghi `.png`.
- Sản phẩm nào chưa có ảnh thì trang sản phẩm báo "chưa có ảnh", app không bị lỗi.

**Nên nén ảnh** (ảnh gốc thường 1–5 MB mỗi tấm, 153 tấm sẽ rất nặng cho điện thoại và gói dữ liệu của người dùng):
1. Giải nén 4 file zip vào một thư mục tạm, ví dụ `anh_goc/`.
2. Cài Python và chạy một lần `pip install Pillow`.
3. Từ thư mục gốc của app chạy: `python tools/nen_anh.py nen anh_goc`  → ảnh nén (tối đa 1000 px, .jpg) tự vào `anh/`.
4. Kiểm tra thiếu/thừa: `python tools/nen_anh.py kiemtra`.
Không có Python thì dùng trang squoosh.app để nén, rồi chép vào `anh/` giữ nguyên tên.

## 4. Làm xong thì cập nhật thế nào?
1. **Kiểm tra trên máy**: chạy `node tools/test_engine.js` (nếu có Node) và mở thử bằng Live Server: tìm kiếm, mở vài sản phẩm, làm vài tình huống.
2. **Đổi số phiên bản** trong `sw.js`: dòng `const VERSION = "annong-v1";` → `"annong-v2"` (lần sau `v3`...). Việc này để điện thoại bỏ bản cũ.
3. **Đưa lên Netlify – cập nhật đúng site cũ để giữ nguyên link**:
   - Vào https://app.netlify.com, đăng nhập (miễn phí). Nếu site cũ tạo bằng Netlify Drop khi chưa đăng nhập, hãy "claim" (nhận) site bằng tài khoản để không mất.
   - Mở site AnNông → mục **Deploys** (hoặc **Production deploys**) → kéo thả **thư mục AnNong đã cập nhật** vào khung thả file.
   - Nhớ thả **cả thư mục** gồm `index.html` ở ngoài cùng, có `anh/`. Không thả file .zip nguyên vẹn nếu chưa chắc.
   - Link vẫn giữ nguyên, nội dung được thay bằng bản mới.
4. **Trên điện thoại**: mở app khi có mạng, chờ trang tải xong; nếu còn bản cũ thì đóng hẳn app mở lại một lần. App đã cài rồi **không cần cài lại**.

## 5. Kết quả đối chiếu với 2 file Excel (27/11/2026)
**Đã khớp:** 70 sản phẩm (tên, nhóm, dạng, thành phần, mức kiểm chứng), 101 liên kết sản phẩm–hoạt chất (hàm lượng, CAS), 153 ảnh (tên file, không trùng), thông tin nhãn của 27 sản phẩm, 13 cảnh báo PPDB, 60 hoạt chất (CAS, nhóm hóa học, nhóm tác động), bảng điểm 14/14 lựa chọn, và **10/10 tình huống mẫu trong sheet PHIEU_THU** (chạy `node tools/test_phieu_thu.js`).

**Những điểm nhóm nên sửa/quyết định:**
1. **File Word cần sửa:** file Word nói chỉ có 3 điều kiện Dừng, nhưng Excel (sheet HUONG_DAN và THANG_DIEM) và JSON đều coi "Chưa rõ/không đọc được nhãn" là DỪNG. App theo Excel/JSON. Nên sửa file Word cho thống nhất.
2. **Hai ô cũ trong Excel:** sheet `APP_SAN_PHAM` (file nguồn khoa học) cột "Thành phần & hàm lượng" của **SP059** ("Tolfenpyrad 15% w/w: Chưa tách được...") và **SP087** (chuỗi B1a/B1b dài) chưa được cập nhật theo bản đã chuẩn hóa ở sheet `GIOI_HAN_VA_CONG_BO`, JSON và sheet `SP_RUI_RO`. App dùng bản đã chuẩn hóa (SP059 "Tolfenpyrad: 15% w/w"; SP087 "Emamectin benzoate: 5,8% w/w").
3. **Tên mức DỪNG chưa thống nhất:** `QUY_TAC` ghi "DỪNG – ĐIỀU CHỈNH TRƯỚC", `PHIEU_THU` ghi "DỪNG - KHẮC PHỤC TRƯỚC", Word và JSON ghi "Dừng – Khắc phục trước khi sử dụng". App dùng cách ghi của Word.
4. **Quy tắc bả chuột:** Excel chỉ chặn "phun/rải" cho **SP002** (công thức ghi cứng mã SP002), JSON chặn theo nhóm "Diệt chuột". App còn chặn thêm **SP021 BROMA** (bả chuột nhưng nhóm "Chưa xác định"). Nếu muốn đúng nguyên văn Excel, mở `tools/tao_data.py`, đổi `EXTRA_BAIT_BY_PROCESS = True` thành `False` rồi chạy lại.
5. **Mức 3 chỉ đạt khi điểm đúng bằng 6.** Mọi lựa chọn 4 điểm hoặc "chưa rõ nhãn" đều là điều kiện Dừng, nên khi không có Dừng điểm tối đa là 6. Nên chuẩn bị lời giải thích khi bảo vệ đề tài.
6. **Dạng thuốc nghi nhập lệch so với tên:** SP093 "SAMXACARB 145SC" ghi dạng `RB`; SP025 "CHECKSAU TSC 500EC" ghi dạng `SC`. Cần xem lại nhãn.
7. **Ảnh có thể chứa thông tin cá nhân:** sheet `GIOI_HAN_VA_CONG_BO` yêu cầu tránh công khai thông tin định danh cá nhân trong ảnh. **Trước khi đưa 153 ảnh lên mạng, hãy xem lại từng ảnh** (khuôn mặt, tên người, số điện thoại, biển số...) và che hoặc bỏ ảnh nếu có.
8. **42 sản phẩm chưa đọc hết nhãn** (sheet `CAN_KIEM_TRA_THEM`) và **SP027 mới đọc mặt trước**. App hiển thị "Chờ đọc nhãn chi tiết"; khi đọc thêm nhãn, cập nhật 2 file JSON rồi chạy lại `tao_data.py`.

**App đã bổ sung theo yêu cầu trong Excel:** dòng "khảo sát tại điểm bán, không phải xác nhận pháp lý" trên danh sách; cờ CAS "chưa đối chiếu đầy đủ"; **khung "Sự cố, nghi ngộ độc"** (theo quy tắc T13: chỉ nhắc tránh tiếp xúc, theo nhãn/SDS, liên hệ y tế, không đưa ra phác đồ điều trị); riêng **SP027** hiển thị cảnh báo "NGUY HIỂM" đọc được trên nhãn (không hiển thị hướng dẫn sử dụng vì chưa đủ cơ sở).

---
## Bản 3.0 – thay đổi
1. **iPhone:** tiêu đề không còn bị thanh trạng thái (giờ, sóng, pin) che (thêm `env(safe-area-inset-top)` ở `.topbar`).
2. **Tab "Giới thiệu" đổi thành "Nguyên tắc"**, icon quyển sách mở.
3. **Đánh giá theo dạng thuốc:** chọn sản phẩm → chọn công đoạn (T) → app hỏi 3 câu B, N, M riêng cho dạng thuốc và công đoạn đó. S = B + N + M (0–6), T không cộng điểm. DỪNG khi B=2, N=1, N=2 hoặc M=2.
4. Sản phẩm chưa rõ dạng (SP021, SP034, SP057, SP061, SP093) chỉ tra cứu.
5. Lời hiển thị lấy từ Excel đã sửa của nhóm: `tools/AnNong_Du_lieu_70_san_pham_chi_tiet.xlsx`.

## Cách sửa lời sau này (không cần sửa code)
1. Sửa trong file Excel trên (các sheet KICH_BAN_THEO_DANG, THANG_DIEM, QUY_TAC, DU_LIEU_HIEN_THI_APP, HOAT_CHAT_DE_HIEU).
2. Trong thư mục `tools` chạy: `python tao_kich_ban.py AnNong_Du_lieu_70_san_pham_chi_tiet.xlsx ../kich-ban.js`
3. Chạy kiểm thử (từ thư mục app): `node tools/test_engine.js` – phải báo ĐẠT.
4. Đổi `VERSION` trong `sw.js` (annong-v3 → annong-v4), rồi thả cả thư mục lên Netlify như cũ.
