// Chạy: node tools/test_engine.js   (từ thư mục app)  -  kiểm thử engine v3 + dữ liệu kịch bản
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
eval(fs.readFileSync(path.join(root, "kich-ban.js"), "utf8") + ";global.SCEN=SCEN;");
const { evaluate, canAssess } = require(path.join(root, "engine.js"));
eval(fs.readFileSync(path.join(root, "data.js"), "utf8") + ";global.PRODUCTS=PRODUCTS;");
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("HỎNG:", m); } };

// 1) Dữ liệu
ok(PRODUCTS.length === 70, "phải có 70 sản phẩm");
ok(PRODUCTS.every(p => SCEN.products[p.id]), "mọi sản phẩm phải có trong kịch bản");
const viewOnly = PRODUCTS.filter(p => !canAssess(p.id)).map(p => p.id).sort();
console.log("Chỉ tra cứu:", viewOnly.join(", "));
ok(JSON.stringify(viewOnly) === JSON.stringify(["SP021", "SP034", "SP057", "SP061", "SP093"]), "5 sản phẩm chưa rõ dạng phải chỉ tra cứu");
const NAME_T = { "Đong, pha thuốc": "T01", "Phun thuốc": "T02", "Rải hạt thuốc": "T03", "Đặt bả": "T04", "Vệ sinh dụng cụ hoặc thu gom bao bì": "T05" };

// 2) Mỗi sản phẩm × công đoạn × 27 tổ hợp B,N,M: so với phép tính độc lập
let combos = 0;
for (const p of PRODUCTS) {
  const d = SCEN.products[p.id];
  if (!canAssess(p.id)) { ok(evaluate(p.id, { T: "T02", B: "B0", N: "N0", M: "M0" }).status === "VIEW", p.id + " chưa rõ dạng phải VIEW"); continue; }
  const g = SCEN.groups[d.group];
  for (const t of d.stages) {
    const s = g.stages[t];
    ok(s && s.qB && s.qN && s.qM && s.m2, `${p.id} ${t} thiếu câu hỏi`);
    for (let b = 0; b < 3; b++) for (let n = 0; n < 3; n++) for (let m = 0; m < 3; m++) {
      combos++;
      const r = evaluate(p.id, { T: t, B: "B" + b, N: "N" + n, M: "M" + m });
      const stop = b === 2 || n >= 1 || m === 2;     // B2, N1, N2, M2
      const want = stop ? "STOP" : (b + n + m === 0 ? "OK" : "CHECK");
      ok(r.status === want && r.score === b + n + m, `${p.id} ${t} B${b}N${n}M${m}: ${r.status}/${r.score}, mong ${want}`);
    }
    // thiếu 1 câu -> CHUA_DU
    ok(evaluate(p.id, { T: t, B: "B0", N: "N0" }).status === "CHUA_DU", p.id + " thiếu M phải CHUA_DU");
  }
  ok(evaluate(p.id, { T: "T00", B: "B2", N: "N2", M: "M2" }).status === "VIEW", p.id + " T00 phải VIEW");
  ok(evaluate(p.id, { B: "B0", N: "N0", M: "M0" }).status === "CHUA_DU", p.id + " chưa chọn T phải CHUA_DU");
}
console.log("Đã duyệt", combos, "tổ hợp");

// 3) Công đoạn không hợp dạng: bả không có phun; WP không có rải/đặt bả; GR không có phun
const stagesOf = id => SCEN.products[id].stages.join(",");
ok(stagesOf("SP002") === "T04,T05", "bả: chỉ đặt bả + thu gom, thực tế " + stagesOf("SP002"));
ok(evaluate("SP002", { T: "T02", B: "B0", N: "N0", M: "M0" }).status === "CHUA_DU", "bả không được chọn Phun");
ok(stagesOf("SP001") === "T01,T02,T05", "WP: pha, phun, vệ sinh");
ok(evaluate("SP001", { T: "T03", B: "B0", N: "N0", M: "M0" }).status === "CHUA_DU", "WP không được chọn Rải hạt");
const gr = PRODUCTS.filter(p => SCEN.products[p.id].group === "GR").map(p => p.id);
ok(gr.length === 2 && gr.every(id => stagesOf(id) === "T03,T05"), "GR: rải hạt + thu gom, " + gr);

// 4) 10 tình huống mẫu trong Excel (PHIEU_THU)
const cases = JSON.parse(fs.readFileSync(path.join(__dirname, "phieu_thu_excel.json"), "utf8"));
const BN = { "Có đủ đồ bảo hộ phù hợp": "B0", "Có bảo hộ nhưng chưa đầy đủ": "B1", "Không có đồ bảo hộ cần thiết": "B2",
  "Làm theo đúng hướng dẫn đã biết rõ": "N0", "Chưa rõ liều lượng hoặc cách dùng": "N1", "Dùng quá liều hoặc khác hướng dẫn": "N2",
  "Đã kiểm tra khu vực và bảo đảm điều kiện phù hợp": "M0", "Chưa kiểm tra đầy đủ khu vực xung quanh": "M1", "Có nguy cơ ảnh hưởng đến người, vật nuôi hoặc nguồn nước": "M2" };
const RES = { VIEW: "CHỈ XEM THÔNG TIN", OK: "ĐÃ KIỂM TRA ĐIỀU KIỆN CƠ BẢN", CHECK: "CẦN BỔ SUNG TRƯỚC KHI SỬ DỤNG", STOP: "DỪNG – KHẮC PHỤC TRƯỚC KHI SỬ DỤNG" };
cases.forEach((c, i) => {
  const T = c.T === "Chỉ xem thông tin thuốc" ? "T00" : NAME_T[c.T];
  const r = evaluate(c.id, { T, B: BN[c.B], N: BN[c.N], M: BN[c.M] });
  ok(RES[r.status] === c.result.toUpperCase(), `Excel mẫu ${i + 1} (${c.id}): app "${RES[r.status]}" ≠ Excel "${c.result}"`);
  if (c.S !== null) ok(r.score === c.S, `Excel mẫu ${i + 1}: điểm ${r.score} ≠ ${c.S}`);
});
ok(SCEN.results.STOP.title.toUpperCase() === RES.STOP && SCEN.results.OK.title.toUpperCase() === RES.OK && SCEN.results.CHECK.title.toUpperCase() === RES.CHECK, "tên kết quả trong SCEN khớp Excel");

console.log(`\n${fail ? "CÓ LỖI" : "ĐẠT"}: ${pass} phép thử đạt, ${fail} hỏng`);
process.exit(fail ? 1 : 0);
