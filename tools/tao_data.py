#!/usr/bin/env python3
"""
tao_data.py - chuyển 2 file JSON của nhóm thành data.js cho app AnNông.

Cách dùng (cần cài Python 3):
    python tao_data.py  <thư mục chứa 2 file JSON>  <đường dẫn data.js cần ghi>
Ví dụ (chạy từ thư mục tools):
    python tao_data.py  .  ../data.js

Hai file JSON cần có (tên bắt đầu như sau):
    AnNong_Du_lieu_danh_gia_tinh_huong_70SP*.json   -> bộ quy tắc + 70 sản phẩm
    AnNong_70_SP_bo_sung_nguon_khoa_hoc_*.json      -> dữ liệu sản phẩm đầy đủ + hoạt chất
"""
import glob, json, os, re, sys

def find(folder, prefix):
    hits = sorted(glob.glob(os.path.join(folder, prefix + "*.json")))
    if not hits:
        sys.exit(f"LỖI: không thấy file JSON bắt đầu bằng '{prefix}' trong '{folder}'")
    return hits[-1]

def load(p):
    with open(p, encoding="utf-8") as f:
        return json.load(f)

# Quy tắc "bả chuột không chọn phun/rải":
#   False = chỉ áp dụng cho sản phẩm nhóm "Diệt chuột" (đúng như Excel/JSON: SP002).
#   True  = áp dụng thêm cho mọi sản phẩm có công đoạn "Đặt/thu gom bả" (thêm SP021 BROMA, bả chuột nhưng nhóm "Chưa xác định").
EXTRA_BAIT_BY_PROCESS = True

BOILERPLATE = "Chưa tìm thấy phân loại nguy hại đặc thù của toàn chế phẩm"

def main():
    folder = sys.argv[1] if len(sys.argv) > 1 else "."
    out = sys.argv[2] if len(sys.argv) > 2 else "data.js"
    A = load(find(folder, "AnNong_Du_lieu_danh_gia_tinh_huong"))
    B = load(find(folder, "AnNong_70_SP_bo_sung_nguon_khoa_hoc"))

    # ---------- 1. QUY TẮC ----------
    letters = re.findall(r"\b([a-z_]+)\.points", A["formula"])         # thứ tự cong_viec, bao_ho, ...
    LET = dict(zip(letters, ["T", "B", "N", "M"]))
    SHORT = {"cong_viec": "Công việc", "bao_ho": "Bảo hộ", "tuan_thu_nhan": "Tuân thủ nhãn", "xung_quanh": "Điều kiện xung quanh"}
    questions = []
    for q in A["questions"]:
        questions.append({
            "field": q["field"], "label": q["label"],
            "short": SHORT.get(q["field"], q["field"]), "letter": LET.get(q["field"], "?"),
            "choices": [{"code": c["code"], "label": c["label"], "points": c["points"],
                         "stop": bool(c["stop"]), "message": c["message"]} for c in q["choices"]],
        })
    bands = [{"id": b["id"], "level": "Mức " + b["id"].lstrip("M"), "label": b["label"],
              "min": b["min"], "max": b["max"], "message": b["message"]} for b in A["bands"]]

    pri = {}
    for r in A["priority_logic"]:
        cond = r["condition"]
        if "stop == true" in cond:
            pri["stop"] = {"message": r["message"]}
        elif "Diệt chuột" in cond:
            m = re.search(r"cong_viec\.code == '([A-Z0-9]+)'", cond)
            pri["bait"] = {"workChoice": m.group(1) if m else "CV01", "message": r["message"]}
        elif "Missing" in cond:
            pri["missing"] = {"message": r["message"]}
    for k in ("stop", "bait", "missing"):
        if k not in pri:
            sys.exit(f"LỖI: priority_logic thiếu quy tắc '{k}'")

    RULES = {
        "modelName": A["model_name"], "scope": A["scope"], "formula": A["formula"],
        "scoringOrigin": A["scoring_origin"], "productHazardPolicy": A["product_hazard_policy"],
        "operationalPolicy": A["operational_policy"], "researchValidation": A["research_validation"],
        "basis": A["basis"], "required": A["required_fields"],
        "questions": questions, "bands": bands, "priority": pri,
    }

    # ---------- 2. HOẠT CHẤT ----------
    ACT = {}
    for s in B["active_substances"]:
        ACT[s["name"]] = {
            "cas": s.get("cas", ""), "casStatus": s.get("cas_status", ""),
            "formula": s.get("formula", ""), "group": s.get("chemical_group", ""),
            "mechanism": s.get("mechanism", ""), "moa": s.get("mode_of_action_group", ""),
            "use": s.get("use", ""), "source": s.get("source", ""),
            "pht": s.get("ppdb_pht"),
        }

    # ---------- 3. SẢN PHẨM ----------
    byA = {p["id"]: p for p in A["products"]}
    P = []
    for p in B["products"]:
        a = byA.get(p["id"], {})
        rs, rc, ad = p["risk_screening"], p["research_chemistry"], p["app_display"]
        label = None
        if ad.get("show_label_info_as_quote") and p.get("label"):
            L = p["label"]
            label = {k: L.get(src, "") for k, src in [
                ("crops", "cay_trong"), ("targets", "doi_tuong"), ("dose", "lieu_luong_ghi_nhan"),
                ("mix", "cach_pha_ghi_nhan"), ("water", "luong_nuoc_ghi_nhan"),
                ("phi", "thoi_gian_cach_ly_ghi_nhan"), ("reg", "so_dang_ky_ghi_nhan"),
                ("warn", "canh_bao_ghi_nhan")]}
        ev = p["evidence_level"].split(" ")[0]          # 'A', 'A2', 'B'
        acts = []
        for i in p["ingredients"]:
            acts.append({"name": i["name"], "amount": i.get("amount", ""),
                         "cas": i.get("cas", ""), "casCheck": i.get("cas_old") == "Cần xác minh"})
        notes = [n for n in rc.get("hazard_research_notes", []) if not n.startswith(BOILERPLATE)]
        refs = [u.strip() for u in rs.get("scientific_references", "").split(";") if u.strip()]
        alias = p.get("student_workbook_name", "")
        P.append({
            "id": p["id"], "name": p["name"], "alias": alias if alias and alias != p["name"] else "",
            "category": p["category"], "formulation": p["formulation"], "summary": p["ingredient_summary"],
            "evidence": ev, "evidenceText": p["evidence_level"],
            "labelVerified": bool(p["label_verified"]), "ingredientsVerified": bool(p["ingredient_verified_on_photo"]),
            "photos": [r["file"] for r in p["photo_refs"]],
            "actives": acts, "label": label,
            "process": rs.get("process", ""), "routes": rs.get("possible_exposure_routes", ""),
            "prevention": rs.get("practical_prevention", ""), "env": rs.get("environmental_scenario", ""),
            "formNote": rs.get("formulation_note", ""),
            "bait": p["category"] == "Diệt chuột" or (EXTRA_BAIT_BY_PROCESS and rs.get("process", "").startswith("Đặt/thu gom bả")),
            "labelWarn": (p.get("label") or {}).get("canh_bao_ghi_nhan", "") if label is None else "",
            "pht": rc.get("ppdb_pht_verified_individual_actives") or {},
            "notes": notes, "refs": refs,
            "mixtureGhs": a.get("formulated_product_ghs_status", "CHƯA XÁC MINH GHS CỦA TOÀN CHẾ PHẨM"),
            "disclaimer": ad.get("disclaimer", ""),
        })
    P.sort(key=lambda x: x["id"])

    rev = B["scientific_data_revision"]
    META = {
        "version": "2.1", "date": rev["date"], "products": len(P), "actives": len(ACT),
        "photos": sum(len(x["photos"]) for x in P), "note": B["metadata"]["ghi_chu_tinh_trang"],
        "scope": rev["scope"], "dataNote": rev["application_note"], "quality": rev["data_quality_note"],
    }
    SOURCES = B["sources"]

    def dump(name, obj):
        return f"const {name} = " + json.dumps(obj, ensure_ascii=False, separators=(",", ":")) + ";\n"

    with open(out, "w", encoding="utf-8") as f:
        f.write("// FILE TỰ SINH bởi tools/tao_data.py - đừng sửa tay; muốn đổi dữ liệu hãy sửa file JSON rồi chạy lại script.\n")
        f.write(dump("META", META)); f.write(dump("RULES", RULES))
        f.write(dump("ACTIVES", ACT)); f.write(dump("SOURCES", SOURCES))
        f.write("const PRODUCTS = [\n" + ",\n".join(json.dumps(x, ensure_ascii=False, separators=(",", ":")) for x in P) + "\n];\n")
    print(f"OK: {len(P)} sản phẩm, {len(ACT)} hoạt chất, {META['photos']} ảnh -> {out} ({os.path.getsize(out)//1024} KB)")

main()
