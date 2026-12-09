// Camera shake: restarts a short CSS animation on the whole game frame.
export function shake(level = 1) {
  const g = document.querySelector("#game");
  g.style.setProperty("--k", 3 + level * 4);
  g.classList.remove("shk");
  void g.offsetWidth;
  g.classList.add("shk");
}
