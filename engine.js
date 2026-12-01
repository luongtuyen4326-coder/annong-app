// =====================================================================
// engine.js - QUY TẮC ĐÁNH GIÁ TÌNH HUỐNG (không có giao diện) - bản 3.0
// Công thức:  S = B + N + M   (điểm 0–6)
//   T = công đoạn sử dụng: chỉ dùng để chọn đúng câu hỏi theo dạng thuốc, KHÔNG cộng điểm
//   B = bảo hộ, N = cách sử dụng (hướng dẫn/liều), M = điều kiện tại nơi sử dụng
// Điểm và điều kiện DỪNG nằm trong SCEN (kich-ban.js, tự sinh từ Excel của nhóm).
// File này chỉ ĐỌC SCEN, nên đổi lời hoặc điểm trong Excel không cần sửa file này.
// =====================================================================

/** Sản phẩm này được phép đánh giá tình huống không? (dạng đã rõ và có công đoạn) */
function canAssess(productId) {
  const d = SCEN.products[productId];
  return !!(d && d.group && d.stages.length);
}

/**
 * @param {string} productId  ví dụ "SP001"
 * @param {object} ans        { T:'T02', B:'B0', N:'N0', M:'M1' }  (mã trong THANG_DIEM)
 * @returns {object} status: 'VIEW' | 'CHUA_DU' | 'STOP' | 'CHECK' | 'OK'
 */
function evaluate(productId, ans) {
  const d = SCEN.products[productId];
  // 1) Chỉ tra cứu: sản phẩm chưa rõ dạng, hoặc người dùng chọn "Chỉ xem thông tin thuốc"
  if (!canAssess(productId) || ans.T === "T00") return { status: "VIEW" };

  // 2) Công đoạn phải thuộc danh sách của sản phẩm
  if (!ans.T) return { status: "CHUA_DU", missing: ["T"] };
  if (!d.stages.includes(ans.T)) return { status: "CHUA_DU", missing: ["T"] };

  // 3) Thiếu B, N hoặc M -> không kết luận
  const missing = ["B", "N", "M"].filter(L => !ans[L]);
  if (missing.length) return { status: "CHUA_DU", missing };

  // 4) Cộng điểm B + N + M, gom điều kiện DỪNG
  let score = 0; const picks = [], stops = [];
  for (const L of ["B", "N", "M"]) {
    const c = SCEN.choices[L].find(x => x.code === ans[L]);
    if (!c) return { status: "CHUA_DU", missing: [L] };
    score += c.points; picks.push({ L, c });
    if (c.stop) stops.push({ L, c });
  }

  // 5) DỪNG được ưu tiên, bất kể tổng điểm; không có DỪNG: 0 điểm = OK, còn lại = CHECK
  if (stops.length) return { status: "STOP", score, picks, stops };
  return { status: score === 0 ? "OK" : "CHECK", score, picks, stops };
}

// Cho phép chạy thử bằng Node (không ảnh hưởng khi chạy trong trình duyệt)
if (typeof module !== "undefined") module.exports = { evaluate, canAssess };
