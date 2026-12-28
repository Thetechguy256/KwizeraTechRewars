const config = window.KWIZERA_CONFIG || {};
const campaignLink = document.getElementById("campaign-link");
if (config.campaignPostUrl) campaignLink.href = config.campaignPostUrl;
document.getElementById("year").textContent = new Date().getFullYear();

const completed = new Set();
const count = document.getElementById("count");
const bar = document.getElementById("bar");
const unlock = document.getElementById("unlock");
function update() {
  count.textContent = `${completed.size}/3`;
  bar.style.width = `${completed.size / 3 * 100}%`;
  unlock.disabled = completed.size !== 3;
  unlock.textContent = completed.size === 3 ? "Tasks submitted — continue to offer" : "Complete all tasks to continue";
}
document.querySelectorAll(".confirm").forEach(button => {
  button.addEventListener("click", () => {
    const task = button.dataset.task;
    if (completed.has(task)) { completed.delete(task); button.textContent = task === "follow" ? "I followed" : "I joined"; button.classList.remove("done"); }
    else { completed.add(task); button.textContent = "Confirmed ✓"; button.classList.add("done"); }
    update();
  });
});
unlock.addEventListener("click", () => {
  window.open("https://aifreeforever.com/", "_blank", "noopener,noreferrer");
});
update();