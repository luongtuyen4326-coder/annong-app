"use strict";
// =====================================================================
// app.js - giao diện và điều khiển. Quy tắc tính điểm nằm ở engine.js,
// dữ liệu nằm ở data.js, ảnh nằm trong thư mục anh/.
// =====================================================================
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// bỏ dấu tiếng Việt để gõ "diet chuot" vẫn tìm được "diệt chuột"
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
const PRODUCT = id => PRODUCTS.find(p => p.id === id);
const APP_VERSION = "3.0";
// tên hiển thị lấy từ Excel của nhóm (đã bỏ tiền tố "THUỐC TRỪ …")
PRODUCTS.forEach(p => { const d = SCEN.products[p.id]; if (d && d.name) p.name = d.name; });
// Quy tắc T13 trong Excel: chỉ nhắc tránh tiếp xúc, theo nhãn/SDS và liên hệ y tế; KHÔNG tự đưa ra hướng dẫn điều trị.
const INCIDENT = "Khi có sự cố (tràn đổ, dính vào mắt hoặc da, nuốt nhầm, nghi ngộ độc): tránh tiếp xúc thêm, làm theo hướng dẫn xử lý trên nhãn hoặc bảng an toàn hóa chất (SDS) và liên hệ cơ sở y tế gần nhất; mang theo nhãn hoặc bao bì sản phẩm. Ứng dụng không đưa ra hướng dẫn điều trị.";

// ---------- Ảnh: thử .jpg trước (bản nén), rồi đến tên file gốc ----------
const IMG_DIR = "anh/";
function imgCandidates(file) {
  const base = file.replace(/\.[^.]+$/, ""), ext = (file.match(/\.[^.]+$/) || [""])[0];
  return [...new Set([base + ".jpg", file, base + ".jpeg", base + ".webp", base + ".png"])].map(f => IMG_DIR + f);
}
function imgTag(file, alt) {
  const c = imgCandidates(file);
  return `<img src="${esc(c[0])}" data-c='${esc(JSON.stringify(c))}' data-i="0" alt="${esc(alt)}" loading="lazy">`;
}
document.addEventListener("error", e => {
  const im = e.target;
  if (!(im instanceof HTMLImageElement) || !im.dataset.c) return;
  const c = JSON.parse(im.dataset.c); const i = +im.dataset.i + 1;
  if (i < c.length) { im.dataset.i = i; im.src = c[i]; } else { im.closest(".gal-item")?.remove(); fixGallery(); }
}, true);
function fixGallery() { const g = $("#gal"); if (g && !g.children.length) g.outerHTML = `<div class="gal-empty">Chưa có ảnh nhãn trong thư mục <b>anh/</b> cho sản phẩm này.</div>`; }

// ---------- Điều hướng ----------
const SUBS = {
  search: "Tra cứu thuốc BVTV và cảnh báo tình huống sử dụng · Sơn La",
  assess: "Chọn công đoạn, trả lời câu hỏi riêng theo dạng thuốc",
  about: "Nguyên tắc đánh giá, nguồn và giới hạn của ứng dụng"
};
function show(view) {
  $$(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.view === view));
  $$(".view").forEach(v => v.classList.toggle("active", v.id === "view-" + view));
  $("#sub").textContent = SUBS[view];
  $("#search-zone").style.display = view === "search" ? "" : "none";   // ô tìm kiếm chỉ hiện ở tab Tra cứu
  window.scrollTo(0, 0);
}
$$(".tab-btn").forEach(b => b.addEventListener("click", () => { closeSheet(true); show(b.dataset.view); }));

// ---------- Tra cứu ----------
const GROUPS = [
  { id: "all", label: "Tất cả", test: () => true },
  { id: "sau", label: "Trừ sâu", test: p => /^Trừ sâu/.test(p.category) },
  { id: "benh", label: "Trừ bệnh", test: p => p.category === "Trừ bệnh" },
  { id: "co", label: "Trừ cỏ", test: p => p.category === "Trừ cỏ" },
  { id: "ba", label: "Bả chuột, trừ ốc", test: p => p.bait || p.category === "Diệt chuột" || p.category === "Trừ ốc" },
  { id: "chua", label: "Chưa phân loại", test: p => p.category === "Chưa xác định sản phẩm" }
];
let group = "all";
PRODUCTS.forEach(p => {
  p._s = norm([p.id, p.name, p.alias, (SCEN.products[p.id] || {}).formGroup, p.category, p.formulation, ...p.actives.map(a => a.name + " " + a.cas)].join(" "));
});
function renderChips() {
  $("#chips").innerHTML = GROUPS.map(g => `<button class="chip ${g.id === group ? "active" : ""}" data-g="${g.id}">${esc(g.label)} (${PRODUCTS.filter(g.test).length})</button>`).join("");
  $$("#chips .chip").forEach(c => c.addEventListener("click", () => { group = c.dataset.g; renderChips(); renderList(); }));
}
function evBadge(p) {
  return p.labelVerified ? `<span class="badge ok">Đã đối chiếu nhãn</span>` : `<span class="badge wait">Chi tiết</span>`;
}
function renderList() {
  const terms = norm($("#q").value).split(/\s+/).filter(Boolean);
  const g = GROUPS.find(x => x.id === group);
  const rows = PRODUCTS.filter(p => g.test(p) && terms.every(t => p._s.includes(t)));
  $("#count").innerHTML = `Hiển thị ${rows.length} / ${PRODUCTS.length} sản phẩm<br>Danh sách khảo sát tại điểm bán, không phải xác nhận pháp lý hay độ an toàn của sản phẩm.`;
  $("#list").innerHTML = rows.length ? rows.map(p => `
    <div class="card tap" data-id="${p.id}" role="button" tabindex="0">
      <div class="card-row"><div>
        <p class="card-title">${esc(p.name)}</p>
        <p class="card-sub">${esc((SCEN.products[p.id] || {}).ing || p.summary)}</p>
        <div class="tags"><span class="tag">${esc(p.category === "Chưa xác định sản phẩm" ? "Chưa phân loại" : p.category)}</span>
          <span class="tag gray">${esc(p.formulation)}</span>${evBadge(p)}</div>
      </div><span class="chev">›</span></div></div>`).join("")
    : `<div class="empty">Không tìm thấy sản phẩm phù hợp.<br>Thử gõ tên hoạt chất hoặc bỏ bớt từ khóa.</div>`;
}
$("#q").addEventListener("input", renderList);
$("#list").addEventListener("click", e => { const c = e.target.closest(".card[data-id]"); if (c) openDetail(c.dataset.id); });
$("#list").addEventListener("keydown", e => { if (e.key === "Enter") { const c = e.target.closest(".card[data-id]"); if (c) openDetail(c.dataset.id); } });

// ---------- Chi tiết sản phẩm ----------
const sheet = $("#sheet"), backdrop = $("#backdrop");
let sheetOpen = false;
function openDetail(id) {
  const p = PRODUCT(id); if (!p) return;
  $("#sheet-body").innerHTML = detailHTML(p);
  sheet.scrollTop = 0; sheet.classList.add("open"); backdrop.classList.add("open");
  if (!sheetOpen) { history.pushState({ sheet: 1 }, ""); sheetOpen = true; }
  $("#d-assess")?.addEventListener("click", () => { closeSheet(true); show("assess"); $("#pick").value = id; $("#pick-q").value = PRODUCT(id).name; onPick(); });
  $("#d-close").addEventListener("click", () => closeSheet());
  $$("#gal img").forEach(im => im.addEventListener("click", () => { $("#lb-img").src = im.currentSrc || im.src; $("#lb").classList.add("open"); }));
}
function closeSheet(silent) {
  if (!sheetOpen) return;
  sheet.classList.remove("open"); backdrop.classList.remove("open"); sheetOpen = false;
  if (!silent) history.back();
}
window.addEventListener("popstate", () => { if (sheetOpen) { sheet.classList.remove("open"); backdrop.classList.remove("open"); sheetOpen = false; } });
backdrop.addEventListener("click", () => closeSheet());
$("#lb").addEventListener("click", () => $("#lb").classList.remove("open"));

const kvRow = (k, v) => v ? `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>` : "";
const MISS = "Nhãn chưa có thông tin mục này";
function detailHTML(p) {
  const D = SCEN.products[p.id] || {};
  const miss = D.missing || MISS;
  const evNote = p.evidence === "A" ? `<div class="note info">Đã đối chiếu nhãn chi tiết (mức A).</div>`
    : p.evidence === "A2" ? `<div class="note info">Đã đọc tên và thành phần trên nhãn, chưa đọc hết mặt sau (mức A2).</div>`
    : `<div class="note gray">Thành phần ghi theo bảng khảo sát, <b>chưa đọc hết ảnh nhãn</b> (mức B). Hãy đối chiếu với nhãn gốc.</div>`;

  // hàm lượng từng hoạt chất lấy từ chuỗi "Thành phần và hàm lượng" của Excel (đã bỏ phụ gia, [cần xác minh]...)
  const amounts = {};
  String(D.ing || "").split(/;\s*/).forEach(x => { const i = x.indexOf(":"); if (i > 0) amounts[x.slice(0, i).trim()] = x.slice(i + 1).trim(); });
  const acts = p.actives.map(a => {
    const info = ACTIVES[a.name] || {}; const h = SCEN.actives[a.name] || {};
    const meta = [info.group && "Nhóm hóa học: " + info.group, h.effect && "Tác dụng: " + h.effect].filter(Boolean).map(esc).join("<br>");
    return `<div class="ing">
      <div class="ing-top"><span class="ing-name">${esc(a.name)}</span><span class="ing-amt">${esc(amounts[a.name] || String(a.amount).replace(/\s*\[[^\]]*\]/g, ""))}</span></div>
      <div class="ing-meta">${meta}${a.cas ? `${meta ? "<br>" : ""}CAS ${esc(a.cas)}` : ""}</div>
    </div>`;
  }).join("");

  const L = p.label || {};
  const labelBlock = `<div class="sec"><h3>Thông tin ghi trên nhãn (trích để tra cứu)</h3>
      <dl class="kv">${kvRow("Cây trồng", L.crops)}${kvRow("Đối tượng", L.targets)}${kvRow("Liều và cách pha trên nhãn", D.dose || miss)}${kvRow("Lượng nước", L.water)}${kvRow("Thời gian cách ly", D.phi || miss)}${kvRow("Số đăng ký", L.reg)}${kvRow("Cảnh báo trên nhãn", L.warn)}</dl>
      <div class="note warn">Đây là nội dung trích từ ảnh nhãn, <b>không phải khuyến nghị liều lượng</b> của ứng dụng. Luôn đọc nhãn gốc trên bao bì trước khi dùng.</div></div>`;

  const warnBlock = (!p.label && p.labelWarn) ? `<div class="sec"><h3>Cảnh báo đọc được trên nhãn</h3><div class="note warn">${esc(p.labelWarn)}</div></div>` : "";
  const refs = p.refs.length ? `<div class="sec"><h3>Nguồn tham khảo</h3><div class="links">${p.refs.map(u => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https?:\/\//, ""))}</a>`).join("")}</div></div>` : "";
  const gal = p.photos.length ? `<div class="gal" id="gal">${p.photos.map((f, i) => `<div class="gal-item">${imgTag(f, p.name + " – ảnh " + (i + 1))}</div>`).join("")}</div>`
    : `<div class="gal-empty">Chưa có ảnh.</div>`;
  const expo = D.expo || p.routes, prev = D.prev || p.prevention;
  const actNote = D.activeNote ? `<div class="sec"><h3>Lưu ý về hoạt chất</h3><div class="note gray">${esc(D.activeNote)}<br><span class="fine">Chỉ để tham khảo, không cộng vào điểm tình huống.</span></div></div>` : "";
  const assessBtn = canAssess(p.id)
    ? `<button class="btn" id="d-assess">Đánh giá tình huống sử dụng sản phẩm này</button>`
    : `<div class="note gray">Sản phẩm này hiện <b>chỉ để tra cứu</b>: dạng chế phẩm chưa xác định rõ nên chưa có phần đánh giá tình huống.</div>`;

  return `
    <p class="s-name">${esc(p.name)}</p>
    <div class="tags"><span class="s-id">${esc(p.id)}</span><span class="tag">${esc(p.category === "Chưa xác định sản phẩm" ? "Chưa phân loại" : p.category)}</span><span class="tag gray">Dạng: ${esc(p.formulation)}</span>${evBadge(p)}</div>
    ${evNote}
    <div class="sec"><h3>${p.ingredientsVerified ? "Thành phần (đã đối chiếu nhãn)" : "Thành phần (theo bảng khảo sát, tham khảo)"}</h3>${acts}</div>
    ${labelBlock}${warnBlock}
    <div class="sec"><h3>Tiếp xúc cần chú ý và cách phòng tránh</h3>
      <dl class="kv">${kvRow("Tiếp xúc cần chú ý", expo)}${kvRow("Cách phòng tránh", prev)}</dl></div>
    ${actNote}
    <div class="sec"><h3>Ảnh nhãn sản phẩm (${p.photos.length})</h3>${gal}</div>
    ${refs}
    <div class="note stop"><b>Sự cố, nghi ngộ độc.</b> ${esc(INCIDENT)}</div>
    ${assessBtn}
    <button class="btn ghost" id="d-close">Đóng</button>
    <p class="fine">${esc(p.disclaimer)}</p>`;
}

// ---------- Đánh giá tình huống (câu hỏi riêng theo dạng thuốc và công đoạn) ----------
// T chỉ chọn công đoạn (không cộng điểm); B, N, M là điểm 0-1-2; S = B + N + M.
const A = { T: "", B: "", N: "", M: "" };
let curId = "";
const QNAME = { T: "Công đoạn sử dụng", B: "Trang bị bảo hộ", N: "Cách sử dụng", M: "Điều kiện tại nơi sử dụng" };
const QFULL = { B: "Bảo hộ", N: "Cách sử dụng", M: "Điều kiện xung quanh" };
// ô nhập tên thuốc + gợi ý (thay cho danh sách chọn)
const pickIn = $("#pick-q"), pickList = $("#pick-list");
let sugg = [], suggAct = -1;
function suggest() {
  const terms = norm(pickIn.value).split(/\s+/).filter(Boolean);
  if (!terms.length) { sugg = []; pickList.hidden = true; pickIn.setAttribute("aria-expanded", "false"); return; }
  sugg = PRODUCTS.filter(p => terms.every(t => p._s.includes(t)))
    .sort((a, b) => (norm(a.name).startsWith(terms[0]) ? 0 : 1) - (norm(b.name).startsWith(terms[0]) ? 0 : 1)).slice(0, 8);
  suggAct = sugg.length ? 0 : -1;
  pickList.innerHTML = sugg.length ? sugg.map((p, i) => {
    const D = SCEN.products[p.id] || {};
    return `<button type="button" class="pick-item ${i === 0 ? "act" : ""}" role="option" data-id="${p.id}"><b>${esc(p.name)}</b><span>${esc(D.ing || p.summary)} · ${esc(p.formulation)}${canAssess(p.id) ? "" : " · chỉ tra cứu"}</span></button>`;
  }).join("") : `<div class="pick-empty">Không tìm thấy sản phẩm nào khớp. Thử gõ tên khác hoặc tên hoạt chất.</div>`;
  pickList.hidden = false; pickIn.setAttribute("aria-expanded", "true");
}
function choose(id) {
  $("#pick").value = id; pickIn.value = PRODUCT(id).name;
  pickList.hidden = true; pickIn.setAttribute("aria-expanded", "false"); pickIn.blur();
  onPick();
}
pickIn.addEventListener("input", () => {
  if ($("#pick").value) { $("#pick").value = ""; onPick(); }   // gõ lại -> bỏ sản phẩm đã chọn
  suggest();
});
pickIn.addEventListener("focus", () => { if (!$("#pick").value) suggest(); });
pickIn.addEventListener("keydown", e => {
  const items = $$(".pick-item", pickList);
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    if (!items.length) return; e.preventDefault();
    suggAct = (suggAct + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
    items.forEach((b, i) => b.classList.toggle("act", i === suggAct));
  } else if (e.key === "Enter") { e.preventDefault(); if (sugg[suggAct]) choose(sugg[suggAct].id); }
  else if (e.key === "Escape") { pickList.hidden = true; }
});
pickList.addEventListener("mousedown", e => e.preventDefault());   // giữ focus để chạm không bị mất danh sách
pickList.addEventListener("click", e => { const b = e.target.closest(".pick-item"); if (b) choose(b.dataset.id); });
document.addEventListener("click", e => { if (!e.target.closest(".pick-wrap")) pickList.hidden = true; });
const stageOf = () => { const d = SCEN.products[curId]; return d && d.group && A.T && A.T !== "T00" ? SCEN.groups[d.group].stages[A.T] : null; };
const choiceLabel = (L, c, st) => (L === "M" && c.points === 2 && st && st.m2) ? st.m2 : c.label;
function optBtns(f, list) {
  return list.map(o => `<button class="opt ${A[f] === o.code ? "sel" : ""}" data-f="${f}" data-c="${o.code}"><span class="dot"></span><span>${esc(o.label)}</span></button>`).join("");
}
function renderQuestions() {
  const box = $("#questions");
  if (!curId) { box.innerHTML = ""; $("#go").style.display = "none"; return; }
  const d = SCEN.products[curId];
  if (!canAssess(curId)) {
    $("#go").style.display = "none";
    box.innerHTML = `<div class="note gray" style="margin-top:12px;"><b>Chỉ tra cứu.</b> Dạng chế phẩm của sản phẩm này chưa xác định rõ, nên ứng dụng chưa đưa ra công đoạn và câu hỏi riêng. Hãy xem thông tin sản phẩm và đọc nhãn gốc.</div>
      <button class="btn ghost" id="q-info">Xem thông tin sản phẩm</button>`;
    $("#q-info").addEventListener("click", () => openDetail(curId));
    return;
  }
  $("#go").style.display = "";
  const g = SCEN.groups[d.group];
  const tOpts = d.stages.map(t => ({ code: t, label: g.stages[t].name })).concat([{ code: "T00", label: "Chỉ xem thông tin thuốc" }]);
  const st = stageOf();
  let html = `<div class="card q-card" data-f="T"><p class="q-label"><span class="q-letter">T</span>${QNAME.T}</p>${optBtns("T", tOpts)}
      ${st ? `<div class="fine" style="margin-top:8px;"><b>Lưu ý khi thao tác:</b> ${esc(st.note)}</div>` : ""}</div>`;
  if (st) {
    html += ["B", "N", "M"].map(L => `<div class="card q-card" data-f="${L}"><p class="q-label"><span class="q-letter">${L}</span>${esc(st["q" + L])}</p>
      ${optBtns(L, SCEN.choices[L].map(c => ({ code: c.code, label: choiceLabel(L, c, st) })))}</div>`).join("");
  }
  box.innerHTML = html;
}
$("#questions").addEventListener("click", e => {
  const o = e.target.closest(".opt"); if (!o) return;
  const f = o.dataset.f;
  A[f] = o.dataset.c;
  if (f === "T") { A.B = A.N = A.M = ""; $("#result").innerHTML = ""; renderQuestions(); return; }   // đổi công đoạn -> câu hỏi đổi theo
  $$(`.opt[data-f="${f}"]`).forEach(b => b.classList.toggle("sel", b === o));
  o.closest(".q-card").classList.remove("miss");
});
function onPick() {
  curId = $("#pick").value;
  A.T = A.B = A.N = A.M = "";
  const p = PRODUCT(curId), D = SCEN.products[curId];
  $("#prod-sum").innerHTML = p ? `<b>Thành phần:</b> ${esc((SCEN.products[p.id] || {}).ing || p.summary)}<br><b>Dạng thuốc:</b> ${esc(p.formulation)}${D && D.formGroup ? " (" + esc(D.formGroup.toLowerCase()) + ")" : ""}${D && D.expo ? `<br><b>Tiếp xúc cần chú ý:</b> ${esc(D.expo)}` : ""}` : "";
  $("#result").innerHTML = "";
  renderQuestions();
}

$("#go").addEventListener("click", () => {
  const p = PRODUCT(curId);
  if (!p) { toast("Hãy nhập tên thuốc và chọn một gợi ý."); pickIn.focus(); return; }
  const r = evaluate(curId, A);
  $$(".q-card").forEach(c => c.classList.remove("miss"));
  if (r.status === "CHUA_DU") {
    r.missing.forEach(f => $(`.q-card[data-f="${f}"]`)?.classList.add("miss"));
    $("#result").innerHTML = `<div class="note stop" style="margin-top:14px;"><b>Chưa chọn đủ thông tin.</b> Hãy trả lời tất cả các câu hỏi để nhận kết quả.</div>`;
    $(`.q-card[data-f="${r.missing[0]}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  $("#result").innerHTML = resultHTML(p, r);
  $("#result").scrollIntoView({ behavior: "smooth", block: "start" });
  $("#r-again")?.addEventListener("click", () => { A.T = A.B = A.N = A.M = ""; renderQuestions(); $("#result").innerHTML = ""; window.scrollTo({ top: 0, behavior: "smooth" }); });
  $("#r-info")?.addEventListener("click", () => openDetail(p.id));
});

function resultHTML(p, r) {
  const D = SCEN.products[p.id];
  const tail = `<div class="note stop"><b>Sự cố, nghi ngộ độc.</b> ${esc(INCIDENT)}</div>
    <button class="btn ghost" id="r-info">Xem thông tin sản phẩm</button>
    <button class="btn ghost" id="r-again">Làm lại tình huống khác</button>`;
  if (r.status === "VIEW") {
    return `<div class="result M1"><div class="r-kicker">${esc(p.name)}</div><div class="r-title">${esc(SCEN.results.VIEW.title)}</div>
      <div class="r-msg">${esc(SCEN.results.VIEW.when)} ${esc(SCEN.results.VIEW.note)}</div></div>${tail}`;
  }
  const st = SCEN.groups[D.group].stages[A.T];
  const stop = r.status === "STOP";
  const cls = { STOP: "DUNG", CHECK: "M2", OK: "M1" }[r.status];
  const res = SCEN.results[r.status];
  const stopList = stop ? `<div class="note stop" style="margin-top:12px;"><b>Lý do dừng:</b><br>${r.stops.map(s => "• " + esc(QFULL[s.L]) + ": " + esc(s.c.remind)).join("<br>")}</div>` : "";
  const factors = r.picks.map(({ L, c }) => {
    const k = c.stop ? "stop" : c.points > 0 ? "pos" : "zero";
    return `<div class="factor"><div class="f-pts ${k}">${c.stop ? "DỪNG" : "+" + c.points}</div><div><b>${esc(QFULL[L])} (${L}): ${esc(choiceLabel(L, c, st))}</b>${esc(c.remind)}</div></div>`;
  }).join("");
  const prevRows = `${kvRow("Tiếp xúc cần chú ý", D.expo)}${kvRow("Cách phòng tránh", D.prev)}`;
  return `
    <div class="result ${cls}">
      <div class="r-kicker">${esc(p.name)} · ${esc(st.name)}</div>
      <div class="r-title">${esc(res.title)}</div>
      <div class="r-score">Điểm S = B(${r.picks[0].c.points}) + N(${r.picks[1].c.points}) + M(${r.picks[2].c.points}) = ${r.score}${stop ? " · chỉ để tham khảo vì có điều kiện DỪNG" : ""}</div>
      <div class="r-msg">${esc(res.note)}</div>
    </div>
    ${stopList}
    <div class="card" style="margin-top:12px;"><div style="font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-soft);font-weight:700;margin-bottom:4px;">Các yếu tố trong tình huống</div>${factors}</div>
    <div class="card"><div style="font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-soft);font-weight:700;margin-bottom:6px;">Lưu ý theo sản phẩm</div>
      <dl class="kv">${prevRows}</dl>
      ${D.activeNote ? `<details><summary>Lưu ý hoạt chất (tham khảo, không cộng vào điểm)</summary><p class="fine">${esc(D.activeNote)}</p></details>` : ""}</div>
    <div class="note gray"><b>Lưu ý quan trọng:</b> Kết quả chỉ nhắc các điều kiện cần phòng ngừa, không đo xác suất ngộ độc và không có nghĩa thuốc an toàn.</div>
    ${tail}`;
}

// ---------- Nguyên tắc ----------
function renderAbout() {
  const ptsTable = ["B", "N", "M"].map(L => `<tr><td colspan="3" style="padding-top:12px;"><b>${L} – ${esc(QNAME[L])}</b></td></tr>` +
    SCEN.choices[L].map(c => `<tr><td>${esc(c.label)}</td><td>${c.points}</td><td>${c.stop ? '<span class="pill-stop">DỪNG</span>' : ""}</td></tr>`).join("")).join("");
  const res = ["OK", "CHECK", "STOP"].map(k => `<tr><td><b>${esc(SCEN.results[k].title)}</b></td><td>${esc(SCEN.results[k].when)}</td></tr>`).join("");
  const stageRows = Object.values(SCEN.groups).map(g => `<tr><td><b>${esc(g.label)}</b><br><span class="fine">${esc(g.forms.join(", "))}</span></td><td>${Object.values(g.stages).map(s => esc(s.name)).join("<br>")}</td></tr>`).join("");
  $("#about").innerHTML = `
    <div class="hero"><h2>Nguyên tắc đánh giá tình huống</h2>
      <p>Dữ liệu ${META.products} sản phẩm quan sát tại điểm bán ở Sơn La, ${META.actives} hoạt chất, ${META.photos} ảnh nhãn. Phiên bản ${esc(APP_VERSION)} · dữ liệu ngày ${esc(META.date)}.</p></div>
    <div class="card"><div class="q-label">Cách dùng</div>
      <p class="card-sub">1. Tìm sản phẩm ở tab <b>Tra cứu</b> và xem thông tin, ảnh nhãn.<br>2. Chạm <b>Đánh giá tình huống</b>, chọn công đoạn đang làm (T). Ứng dụng đưa ra các câu hỏi riêng cho dạng thuốc và công đoạn đó.<br>3. Trả lời 3 câu về bảo hộ (B), cách sử dụng (N), điều kiện nơi sử dụng (M) rồi đọc kết quả.</p></div>
    <div class="card"><div class="q-label">Cách tính</div>
      <p class="card-sub"><b>S = B + N + M</b>, điểm từ 0 đến 6. Công đoạn T chỉ để chọn đúng câu hỏi theo dạng thuốc, không cộng điểm. Câu hỏi và lời nhắc khác nhau tùy dạng thuốc: bột, hạt pha nước, thuốc lỏng, hạt rải trực tiếp, bả.</p>
      <details><summary>Bảng điểm</summary><table class="rule-table"><tr><th>Lựa chọn</th><th>Điểm</th><th></th></tr>${ptsTable}</table></details>
      <details><summary>Bốn kết quả</summary><table class="rule-table"><tr><th>Kết quả</th><th>Khi nào</th></tr>${res}</table></details>
      <details><summary>Công đoạn theo dạng thuốc</summary><table class="rule-table"><tr><th>Dạng thuốc</th><th>Công đoạn</th></tr>${stageRows}</table></details>
      <div class="note warn"><b>Điều kiện DỪNG ưu tiên:</b> không có bảo hộ cần thiết, chưa rõ liều lượng hoặc cách dùng, dùng quá liều hoặc khác hướng dẫn, hoặc có nguy cơ ảnh hưởng đến người, vật nuôi, nguồn nước. DỪNG được ưu tiên bất kể tổng điểm.</div>
      <div class="note gray"><b>Giới hạn:</b> điểm và điều kiện DỪNG là đề xuất của nhóm nghiên cứu, cần được chuyên gia góp ý và kiểm thử. Ứng dụng không đo độc tính, không kết luận thuốc an toàn. Sản phẩm chưa rõ dạng chỉ để tra cứu.</div></div>
    <div class="card"><div class="q-label">Chính sách dữ liệu</div>
      <p class="card-sub">Danh sách là khảo sát tại điểm bán, không phải xác nhận tình trạng pháp lý hay độ an toàn của sản phẩm. Mục nào nhãn không có thì hiển thị “${esc(MISS)}”. Thông tin về hoạt chất lấy từ nguồn khoa học có ghi rõ, chỉ để tham khảo và không cộng vào điểm.</p></div>
    <div class="card"><div class="q-label">Giải nghĩa ký hiệu dạng thuốc</div>
      <p class="card-sub">WP: bột thấm nước · WG: hạt phân tán trong nước · EC: dạng nhũ dầu · SC: huyền phù đậm đặc · SL: dung dịch tan trong nước · OD: huyền phù trong dầu · CS: huyền phù vi nang · GR: dạng hạt · DC: dịch phân tán đậm đặc · WAX BLOCK: khối bả sáp.</p></div>
    <div class="card"><div class="q-label">Cơ sở khoa học tham khảo</div>
      <div class="links">${RULES.basis.map(u => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https?:\/\//, ""))}</a>`).join("")}
      ${Object.entries(SOURCES).map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(k)}: ${esc(u.replace(/^https?:\/\//, ""))}</a>`).join("")}</div></div>
    <p class="fine">Việc có mặt sản phẩm tại điểm bán không phải là xác nhận tình trạng pháp lý hay độ an toàn của sản phẩm.</p>`;
}

// ---------- Tiện ích ----------
let toastT;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.style.display = "block"; clearTimeout(toastT); toastT = setTimeout(() => t.style.display = "none", 2200); }
$("#lb-x").addEventListener("click", e => { e.stopPropagation(); $("#lb").classList.remove("open"); });

// ---------- Khởi động ----------
renderChips(); renderList(); renderQuestions(); renderAbout(); show("search");
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
