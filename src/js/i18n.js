// Language of the game: French (the original) or English.
// Chosen on the title screen, remembered in localStorage, and can be forced with ?lang=en or ?lang=fr.
const pickLang = () => {
  const q = new URLSearchParams(location.search).get("lang");
  const saved = (() => { try { return localStorage.getItem("lang"); } catch { return null; } })();
  return [q, saved].find((l) => l === "fr" || l === "en") || "fr";
};

export const LANG = pickLang();

// tr("texte", "text"): the string for the current language. Used for short UI strings.
export const tr = (fr, en) => (LANG === "en" ? en : fr);

// Switching language reloads the page, so every module starts again in the new language.
export function setLang(l) {
  try { localStorage.setItem("lang", l); } catch {}
  const u = new URL(location.href);
  u.searchParams.delete("lang");
  location.href = u.toString();
}

// Static text of index.html (title screen, buttons) and the language switch.
export function initLangUI() {
  document.documentElement.lang = LANG;
  document.title = tr("La Supérette de Hmiza", "Hmiza's Corner Shop");
  const t = document.querySelector("#title");
  t.querySelector("h1").textContent = tr("La Supérette de Hmiza", "Hmiza's Corner Shop");
  t.querySelector("p").textContent = tr(
    "Fais le tour des rayons, rencontre les clients et le personnel, et gagne un panier gratuit.",
    "Walk around the aisles, meet the shoppers and the staff, and win a free basket.");
  t.querySelector("#enter").textContent = tr("Entrer dans le magasin", "Enter the shop");
  document.querySelector("#pl").setAttribute("aria-label", tr("Aller à gauche", "Go left"));
  document.querySelector("#pr").setAttribute("aria-label", tr("Aller à droite", "Go right"));
  const sw = document.createElement("div");
  sw.className = "lang";
  sw.setAttribute("role", "group");
  sw.setAttribute("aria-label", tr("Langue", "Language"));
  sw.innerHTML = [["fr", "Français"], ["en", "English"]]
    .map(([l, label]) => `<button type="button" data-lang="${l}" aria-pressed="${l === LANG}">${label}</button>`).join("");
  sw.onclick = (e) => {
    const l = e.target.closest("[data-lang]")?.dataset.lang;
    if (l && l !== LANG) setLang(l);
  };
  t.appendChild(sw);
}
