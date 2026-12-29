const config = window.KWIZERA_CONFIG || {};
const campaignLink = document.getElementById("campaign-link");
if (campaignLink && config.campaignPostUrl) campaignLink.href = config.campaignPostUrl;

const completed = new Set();
const count = document.getElementById("count");
const bar = document.getElementById("bar");
const offerButtons = [document.getElementById("offer-one"), document.getElementById("offer-two")];

function update() {
  count.textContent = `${completed.size}/3`;
  bar.style.width = `${completed.size / 3 * 100}%`;
  const ready = completed.size === 3;
  offerButtons.forEach((link, index) => {
    link.setAttribute("aria-disabled", String(!ready));
    link.classList.toggle("locked", !ready);
    link.textContent = ready
      ? (index === 0 ? "Claim AI offer" : "Explore 8 subscriptions") + " →"
      : "Complete steps to unlock →";
    link.tabIndex = ready ? 0 : -1;
  });
}

document.querySelectorAll(".confirm").forEach(button => {
  button.addEventListener("click", () => {
    const task = button.dataset.task;
    if (completed.has(task)) {
      completed.delete(task);
      button.textContent = task === "follow" ? "I followed" : task === "repost" ? "I reposted" : "I joined";
      button.classList.remove("done");
    } else {
      completed.add(task);
      button.textContent = "Confirmed ✓";
      button.classList.add("done");
    }
    update();
  });
});

offerButtons.forEach(link => link.addEventListener("click", event => {
  if (completed.size !== 3) event.preventDefault();
}));
update();
