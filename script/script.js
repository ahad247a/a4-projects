// =======================
// ELEMENT SELECT
// =======================

const jobContainer = document.getElementById("job-container");

const totalCountEl = document.getElementById("total-count");
const interviewCountEl = document.getElementById("interview-count");
const rejectedCountEl = document.getElementById("rejected-count");
const availableCountEl = document.getElementById("available-count");

const filterBtns = document.querySelectorAll("main .flex.gap-3 button");

const placeholder = document.getElementById("empty-placeholder");

// =======================
// INITIAL STATUS
// =======================

for (const card of jobContainer.children) {
  card.dataset.status = "not-applied";
}

// =======================
// DASHBOARD UPDATE
// =======================

function updateDashboard() {
  let total = 0;
  let interview = 0;
  let rejected = 0;

  for (const card of jobContainer.children) {
    total++;
    if (card.dataset.status === "interview") interview++;
    if (card.dataset.status === "rejected") rejected++;
  }

  totalCountEl.innerText = total;
  interviewCountEl.innerText = interview;
  rejectedCountEl.innerText = rejected;
}

// =======================
// AVAILABLE COUNT UPDATE
// =======================

function updateAvailableCount(filterType = "all") {
  const allCards = jobContainer.children;
  let total = allCards.length;
  let filtered = 0;

  for (const card of allCards) {
    if (filterType === "all") filtered++;
    else if (filterType === "interview" && card.dataset.status === "interview") filtered++;
    else if (filterType === "rejected" && card.dataset.status === "rejected") filtered++;
  }

  if (filterType === "all") availableCountEl.innerText = total + " jobs";
  else availableCountEl.innerText = `${filtered} of ${total} jobs`;

  // =======================
  // EMPTY PLACEHOLDER LOGIC
  // =======================
  if (filterType !== "all" && filtered === 0) placeholder.classList.remove("hidden");
  else placeholder.classList.add("hidden");
}

// =======================
// CARD BUTTON HANDLER
// =======================

jobContainer.addEventListener("click", function (e) {
  const card = e.target.closest("#job-container > div");
  if (!card) return;

  const badge = card.querySelector(".status-badge");

  // INTERVIEW BUTTON
  if (e.target.innerText === "Interview") {
    card.dataset.status = "interview";

    badge.innerText = "INTERVIEW";
    badge.className =
      "status-badge inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded mb-5";
  }

  // REJECTED BUTTON
  if (e.target.innerText === "Rejected") {
    card.dataset.status = "rejected";

    badge.innerText = "REJECTED";
    badge.className =
      "status-badge inline-block px-3 py-1 bg-red-100 text-red-600 text-xs font-bold rounded mb-5";
  }

  // DELETE BUTTON
  if (e.target.closest(".fa-trash-can")) {
    card.remove();
  }

  // Update all counts
  updateDashboard();

  // Check which filter is active
  let activeFilter = "all";
  for (const btn of filterBtns) {
    if (btn.classList.contains("bg-blue-600")) {
      activeFilter = btn.innerText.toLowerCase();
      break;
    }
  }
  updateAvailableCount(activeFilter);
  applyFilter(activeFilter);
});

// =======================
// FILTER SYSTEM
// =======================

function applyFilter(filterType) {
  const allCards = jobContainer.children;

  for (const card of allCards) {
    if (filterType === "all") card.style.display = "block";
    else if (filterType === "interview")
      card.style.display = card.dataset.status === "interview" ? "block" : "none";
    else if (filterType === "rejected")
      card.style.display = card.dataset.status === "rejected" ? "block" : "none";
  }
}

for (const btn of filterBtns) {
  btn.addEventListener("click", function () {
    // Reset button styles
    for (const b of filterBtns) {
      b.classList.remove("bg-blue-600", "text-white");
      b.classList.add("bg-white", "text-gray-500");
    }
    // Set active button style
    btn.classList.remove("bg-white", "text-gray-500");
    btn.classList.add("bg-blue-600", "text-white");

    const filterType = btn.innerText.toLowerCase();
    updateAvailableCount(filterType);
    applyFilter(filterType);
  });
}

// =======================
// INITIAL CALL
// =======================

updateDashboard();
updateAvailableCount();