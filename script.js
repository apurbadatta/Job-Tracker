document.addEventListener("DOMContentLoaded", function () {

  const totalCountEl = document.getElementById("totalCount");
  const interviewCountEl = document.getElementById("interviewCount");
  const rejectedCountEl = document.getElementById("rejectedCount");
  const jobsCountText = document.getElementById("jobsCountText");

  const allTab = document.getElementById("allTab");
  const interviewTab = document.getElementById("interviewTab");
  const rejectedTab = document.getElementById("rejectedTab");

  const allJobs = [
    "job1","job2","job3","job4",
    "job5","job6","job7","job8"
  ];

  let currentTab = "all";

  function getAllCards() {
    return allJobs
      .map(id => document.getElementById(id))
      .filter(card => card !== null);
  }

  function updateDashboard() {
    const cards = getAllCards();

    let total = cards.length;
    let interview = 0;
    let rejected = 0;

    cards.forEach(card => {
      const status = card.dataset.status;
      if (status === "interview") interview++;
      if (status === "rejected") rejected++;
    });

    totalCountEl.textContent = total;
    interviewCountEl.textContent = interview;
    rejectedCountEl.textContent = rejected;

    if (currentTab === "all") jobsCountText.textContent = total + " jobs";
    if (currentTab === "interview") jobsCountText.textContent = interview + " jobs";
    if (currentTab === "rejected") jobsCountText.textContent = rejected + " jobs";
  }

  function showEmptyMessage() {
    const container = document.querySelector(".max-w-6xl");
    const oldMessage = document.getElementById("emptyMessage");
    if (oldMessage) oldMessage.remove();

    const div = document.createElement("div");
    div.id = "emptyMessage";
    div.className = "bg-white p-10 rounded-lg shadow text-center";

    div.innerHTML = `
      <div><img class=" mx-auto" src="./image/jobs.png"></div>
      <h3 class="text-lg font-semibold">No jobs Available</h3>
      <p class="text-gray-500 text-sm mt-2">
        There are no jobs in this section yet.
      </p>
    `;

    container.appendChild(div);
  }

  function removeEmptyMessage() {
    const msg = document.getElementById("emptyMessage");
    if (msg) msg.remove();
  }


  function filterJobs(tab) {

    function highlightTab(tabEl) {
      const tabs = [allTab, interviewTab, rejectedTab];
      tabs.forEach(t => {
        if (t === tabEl) {
          t.classList.add("bg-blue-500", "text-white");
          t.classList.remove("bg-gray-200", "text-gray-600");
        } else {
          t.classList.remove("bg-blue-500", "text-white");
          t.classList.add("bg-gray-200", "text-gray-600");
        }
      });
    }

    if(tab === "all") highlightTab(allTab);
    else if(tab === "interview") highlightTab(interviewTab);
    else if(tab === "rejected") highlightTab(rejectedTab);

    
    
    currentTab = tab; 

    const cards = getAllCards();
    let visible = 0;

    cards.forEach(card => {

      if (tab === "all") {
        card.style.display = "block";
        visible++;
      }

      else if (card.dataset.status === tab) {
        card.style.display = "block";
        visible++;
      }

      else {
        card.style.display = "none";
      }

    });

    if (visible === 0 && tab !== "all") {
      showEmptyMessage();
    } else {
      removeEmptyMessage();
    }

    updateDashboard();
  }

  function setStatus(card, status) {
    if (card.dataset.status === status) {
      card.dataset.status = "none";
    } else {
      card.dataset.status = status;
    }

    const badge = card.querySelector("span");

    if (card.dataset.status === "interview") {
      badge.textContent = "INTERVIEW";
      badge.className = "inline-block bg-green-100 text-green-600 text-xs px-3 py-1 rounded mt-3";
    }
    else if (card.dataset.status === "rejected") {
      badge.textContent = "REJECTED";
      badge.className = "inline-block bg-red-100 text-red-600 text-xs px-3 py-1 rounded mt-3";
    }
    else {
      badge.textContent = "NOT APPLIED";
      badge.className = "inline-block bg-gray-200 text-gray-600 text-xs px-3 py-1 rounded mt-3";
    }

    filterJobs(currentTab);
  }

  allJobs.forEach(id => {

    const card = document.getElementById(id);
    if (!card) return;

    card.dataset.status = "none";

    const interviewBtn = document.getElementById("interview-" + id);
    const rejectedBtn = document.getElementById("rejected-" + id);
    const deleteBtn = document.getElementById("delete-" + id);

    interviewBtn.addEventListener("click", function () {
      setStatus(card, "interview");
    });

    rejectedBtn.addEventListener("click", function () {
      setStatus(card, "rejected");
    });

    deleteBtn.addEventListener("click", function () {
      card.remove();
      filterJobs(currentTab);
    });

  });

  allTab.addEventListener("click", function () {
    filterJobs("all");
  });

  interviewTab.addEventListener("click", function () {
    filterJobs("interview");
  });

  rejectedTab.addEventListener("click", function () {
    filterJobs("rejected");
  });

});
   


