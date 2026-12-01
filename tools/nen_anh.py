#!/usr/bin/env python3
"""
nen_anh.py - nén ảnh nhãn cho nhẹ rồi đặt vào thư mục anh/ của app, và kiểm tra thiếu/thừa ảnh.

CÀI MỘT LẦN:   pip install Pillow
CHẠY (từ thư mục gốc của app):

  1) Nén ảnh:    python tools/nen_anh.py nen  <thư mục chứa ảnh gốc>
                 (đọc cả thư mục con, ví dụ nơi bạn giải nén 4 file zip; kết quả ghi vào anh/ dạng .jpg)
  2) Kiểm tra:   python tools/nen_anh.py kiemtra
                 (so ảnh trong anh/ với danh sách ảnh trong data.js)
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ANH = os.path.join(ROOT, "anh")
EXT = (".png", ".jpg", ".jpeg", ".webp")

def wanted():
    txt = open(os.path.join(ROOT, "data.js"), encoding="utf-8").read()
    return sorted(set(re.findall(r'"(SP\d+_Anh\d+\.[A-Za-z]+)"', txt)))

def stems(folder):
    return {os.path.splitext(f)[0] for f in os.listdir(folder) if f.lower().endswith(EXT)} if os.path.isdir(folder) else set()

def kiemtra():
    want = wanted(); have = stems(ANH)
    need = {os.path.splitext(w)[0] for w in want}
    miss = sorted(need - have); extra = sorted(have - need)
    print(f"Danh sách trong data.js: {len(need)} ảnh | trong thư mục anh/: {len(have)} ảnh")
    print("THIẾU:", ", ".join(miss) if miss else "không thiếu ảnh nào")
    if extra: print("THỪA (không có trong data.js, app sẽ không dùng):", ", ".join(extra))
    tot = sum(os.path.getsize(os.path.join(ANH, f)) for f in os.listdir(ANH)) if os.path.isdir(ANH) else 0
    print(f"Tổng dung lượng anh/: {tot/1024/1024:.1f} MB")

def nen(src):
    from PIL import Image, ImageOps
    os.makedirs(ANH, exist_ok=True); n = 0; before = after = 0
    for d, _, files in os.walk(src):
        if os.path.abspath(d) == ANH: continue
        for f in files:
            if not f.lower().endswith(EXT) or not re.match(r"SP\d+_Anh\d+", f): continue
            p = os.path.join(d, f); out = os.path.join(ANH, os.path.splitext(f)[0] + ".jpg")
            im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
            im.thumbnail((1000, 1000)); im.save(out, "JPEG", quality=80, optimize=True)
            before += os.path.getsize(p); after += os.path.getsize(out); n += 1
    print(f"Đã nén {n} ảnh: {before/1024/1024:.1f} MB -> {after/1024/1024:.1f} MB (vào thư mục anh/)")
    kiemtra()

if __name__ == "__main__":
    if len(sys.argv) >= 3 and sys.argv[1] == "nen": nen(sys.argv[2])
    elif len(sys.argv) >= 2 and sys.argv[1] == "kiemtra": kiemtra()
    else: print(__doc__)
