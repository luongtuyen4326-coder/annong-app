#!/usr/bin/env python3
"""
tao_kich_ban.py - đọc file Excel của nhóm (bản đã sửa diễn đạt) và sinh kich-ban.js.

Cách dùng (chạy trong thư mục tools):
    python tao_kich_ban.py  AnNong_Du_lieu_70_san_pham_chi_tiet.xlsx  ../kich-ban.js

Các sheet được đọc:
    THANG_DIEM            -> lựa chọn B/N/M, điểm, điều kiện DỪNG, lời nhắc
    QUY_TAC               -> tên 4 kết quả hiển thị
    KICH_BAN_THEO_DANG    -> công đoạn + câu hỏi B/N/M + lời nhắc theo từng nhóm dạng thuốc
    DU_LIEU_HIEN_THI_APP  -> nội dung hiển thị và công đoạn được chọn của từng sản phẩm
    HOAT_CHAT_DE_HIEU     -> mô tả hoạt chất dễ hiểu + lưu ý có nguồn
Sửa lời trong Excel rồi chạy lại lệnh này là app cập nhật, không cần sửa code.
"""
import json, re, sys
import openpyxl

src = sys.argv[1] if len(sys.argv) > 1 else "AnNong_Du_lieu_70_san_pham_chi_tiet.xlsx"
out = sys.argv[2] if len(sys.argv) > 2 else "../kich-ban.js"
wb = openpyxl.load_workbook(src)
S = lambda v: ("" if v is None else str(v).strip())

def table(ws, key):
    """trả về (tiêu đề, các dòng) - tìm dòng tiêu đề chứa ô `key`"""
    rows = list(ws.iter_rows(values_only=True))
    for i, r in enumerate(rows):
        if key in [S(c) for c in r]:
            head = [S(c) for c in r]
            return head, [dict(zip(head, r)) for r in rows[i + 1:] if any(c is not None for c in r)]
    sys.exit(f"LỖI: không thấy dòng tiêu đề '{key}' trong sheet {ws.title}")

# ---- THANG_DIEM -> lựa chọn B, N, M ----
_, td = table(wb["THANG_DIEM"], "Nhóm câu hỏi")
LET = {"Bảo hộ": "B", "Hướng dẫn dùng thuốc": "N", "Điều kiện xung quanh": "M"}
choices = {"B": [], "N": [], "M": []}
for r in td:
    L = LET.get(S(r["Nhóm câu hỏi"]))
    if not L: continue
    choices[L].append({"code": S(r["Mã"]), "label": S(r["Lựa chọn hiển thị trên app"]), "points": int(r["Điểm"]),
                       "stop": S(r["Cảnh báo ưu tiên"]).upper() == "DỪNG", "remind": S(r["Lời nhắc hiển thị"])})
for L in "BNM":
    assert [c["points"] for c in choices[L]] == [0, 1, 2], f"THANG_DIEM nhóm {L} phải có đúng 3 mức 0/1/2"

# ---- QUY_TAC -> kết quả ----
_, qt = table(wb["QUY_TAC"], "Mã")
results = {S(r["Mã"]): {"title": S(r["Kết quả hiển thị trên app"]), "when": S(r["Khi nào xuất hiện"]), "note": S(r["Lưu ý"])} for r in qt if S(r["Mã"])}
for k in ("VIEW", "OK", "CHECK", "STOP"):
    assert k in results, f"QUY_TAC thiếu mã {k}"

# ---- KICH_BAN_THEO_DANG -> kịch bản theo nhóm dạng ----
_, kb = table(wb["KICH_BAN_THEO_DANG"], "Nhóm dạng thuốc")
GROUP_KEY = {"Bột thấm nước": "WP", "Hạt pha nước": "WG", "Dạng lỏng": "LONG", "Hạt rải trực tiếp": "GR", "Bả diệt chuột": "BA"}
groups = {}
form_to_group = {}
for r in kb:
    name = S(r["Nhóm dạng thuốc"])
    if name not in GROUP_KEY: continue
    g = groups.setdefault(GROUP_KEY[name], {"label": name, "forms": [x.strip() for x in S(r["Mã dạng áp dụng"]).split(",")], "stages": {}})
    for f in g["forms"]: form_to_group[f] = GROUP_KEY[name]
    g["stages"][S(r["Mã công đoạn T"])] = {
        "name": S(r["Tên công đoạn trên app"]), "note": S(r["Lưu ý khi thao tác"]),
        "qB": S(r["Câu hỏi B"]), "qN": S(r["Câu hỏi N"]), "qM": S(r["Câu hỏi M"]), "m2": S(r["Khi điều kiện không phù hợp"])}

# ---- tên công đoạn chung -> mã T ----
STAGE_BY_NAME = {"Đong, pha thuốc": "T01", "Phun thuốc": "T02", "Rải hạt thuốc": "T03", "Đặt bả": "T04", "Vệ sinh dụng cụ hoặc thu gom bao bì": "T05"}

# ---- HOAT_CHAT_DE_HIEU ----
_, hc = table(wb["HOAT_CHAT_DE_HIEU"], "Hoạt chất")
actives = {}
for r in hc:
    n = S(r["Hoạt chất"])
    if not n: continue
    show = S(r["Hiển thị cảnh báo"]) == "Có nội dung nguồn" and S(r["Lưu ý từ tài liệu khoa học"])
    actives[n] = {"effect": S(r["Tác dụng chính (dễ hiểu)"]), "note": S(r["Lưu ý từ tài liệu khoa học"]) if show else "", "src": S(r["Nguồn tài liệu"]) if show else ""}

# ---- DU_LIEU_HIEN_THI_APP ----
_, du = table(wb["DU_LIEU_HIEN_THI_APP"], "Mã sản phẩm")
products = {}
for r in du:
    pid = S(r["Mã sản phẩm"])
    if not re.fullmatch(r"SP\d+", pid): continue
    names = [x.strip() for x in S(r["Công đoạn có thể chọn"]).split(";") if x.strip()]
    stages = [STAGE_BY_NAME[n] for n in names if n in STAGE_BY_NAME]
    unknown = [n for n in names if n not in STAGE_BY_NAME and n != "Chỉ xem thông tin thuốc"]
    assert not unknown, f"{pid}: công đoạn lạ {unknown}"
    form = S(r["Dạng thuốc"])
    gkey = form_to_group.get(form)
    can = S(r["Hiển thị đánh giá theo dạng"]) == "Có" and gkey and stages
    if can:   # công đoạn phải có trong kịch bản của nhóm
        miss = [t for t in stages if t not in groups[gkey]["stages"]]
        assert not miss, f"{pid}: nhóm {gkey} chưa có kịch bản cho {miss}"
    products[pid] = {
        "name": S(r["Tên hiển thị"]), "loai": S(r["Loại thuốc"]), "form": form, "formGroup": S(r["Nhóm dạng dễ hiểu"]),
        "ing": S(r["Thành phần và hàm lượng"]), "expo": S(r["Tiếp xúc cần chú ý"]), "prev": S(r["Cách phòng tránh"]),
        "dose": S(r["Liều và cách pha trên nhãn"]), "phi": S(r["Thời gian cách ly"]), "activeNote": S(r["Lưu ý hoạt chất có nguồn"]),
        "missing": S(r["Khi thiếu thông tin"]) or "Nhãn chưa có thông tin mục này",
        "group": gkey if can else "", "stages": stages if can else []}

SCEN = {"choices": choices, "results": results, "groups": groups, "formToGroup": form_to_group, "actives": actives, "products": products}
with open(out, "w", encoding="utf-8") as f:
    f.write("// kich-ban.js - TỰ SINH từ file Excel bằng tools/tao_kich_ban.py. KHÔNG sửa tay.\n")
    f.write("const SCEN = " + json.dumps(SCEN, ensure_ascii=False, indent=1) + ";\n")
print(f"OK: {len(products)} sản phẩm, {sum(1 for p in products.values() if p['group'])} có đánh giá theo dạng, {len(groups)} nhóm dạng -> {out}")
