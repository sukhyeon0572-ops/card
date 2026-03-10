const $ = (sel, parent = document) => parent.querySelector(sel);
const $$ = (sel, parent = document) => [...parent.querySelectorAll(sel)];

function setTheme(next) {
  if (next === "light") document.documentElement.dataset.theme = "light";
  else delete document.documentElement.dataset.theme;
  localStorage.setItem("theme", next);
}

function getPreferredTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

function toast(msg) {
  const el = $(".toast");
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => {
    el.hidden = true;
  }, 1800);
}

function downloadVCard() {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "FN:박석현",
    "N:박;석현;;;",
    "TITLE:국립공주대학교 지리학과 학생",
    "EMAIL;TYPE=INTERNET:sukhyeon0572@gmail.com",
    "TEL;TYPE=CELL:010-3553-0572",
    "END:VCARD",
  ];
  const blob = new Blob([lines.join("\r\n") + "\r\n"], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "sukhyeon-park.vcf";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

(() => {
  $("#year").textContent = String(new Date().getFullYear());

  setTheme(getPreferredTheme());

  $("[data-theme]")?.addEventListener("click", () => {
    const isLight = document.documentElement.dataset.theme === "light";
    setTheme(isLight ? "dark" : "light");
    toast(isLight ? "다크 모드로 전환했어요." : "라이트 모드로 전환했어요.");
  });

  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy") ?? "";
      const ok = await copyText(text);
      toast(ok ? "복사했어요." : "복사에 실패했어요.");
    });
  });

  $("[data-vcard]")?.addEventListener("click", () => {
    downloadVCard();
    toast("vCard를 다운로드했어요.");
  });
})();

