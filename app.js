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
document.getElementById("repost-form").addEventListener("submit", event => {
  event.preventDefault();
  const field = document.getElementById("repost-url");
  const message = document.getElementById("repost-message");
  let url;
  try { url = new URL(field.value.trim()); } catch { message.textContent = "Please enter a valid URL."; return; }
  const validHost = ["x.com","www.x.com","twitter.com","www.twitter.com"].includes(url.hostname.toLowerCase());
  const isStatus = /^\/[^/]+\/status\/\d+/.test(url.pathname);
  if (url.protocol !== "https:" || !validHost || !isStatus) {
    message.textContent = "Please paste the link to your own public X post, such as https://x.com/username/status/123456789.";
    return;
  }
  completed.add("repost");
  message.textContent = "Link accepted for review in this demo. Server-side verification and secure storage must be connected before launch.";
  update();
});
unlock.addEventListener("click", () => {
  window.open("https://aifreeforever.com/", "_blank", "noopener,noreferrer");
});
update();