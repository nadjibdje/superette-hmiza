export function setMood(id, mood) {
  const el = document.querySelector(`.npc[data-id="${id}"]`);
  if (el) el.dataset.mood = mood;
}
