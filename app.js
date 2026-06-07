document.getElementById("issueForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  let issue = {
    name: document.getElementById("name").value,
    type: document.getElementById("type").value,
    desc: document.getElementById("desc").value,
    location: document.getElementById("location").value,
    status: "Pending",
    date: new Date().toLocaleDateString()
  };

  let issues = JSON.parse(localStorage.getItem("issues")) || [];
  issues.push(issue);

  localStorage.setItem("issues", JSON.stringify(issues));

  alert("Issue submitted successfully!");
  this.reset();
});

window.onload = function () {
  loadIssues();
};

function loadIssues() {
  let issues = JSON.parse(localStorage.getItem("issues")) || [];
  displayIssues(issues);
}

function displayIssues(issues) {
  let issueList = document.getElementById("issueList");
  if (!issueList) return;

  issueList.innerHTML = "";

  if (issues.length === 0) {
    issueList.innerHTML = "<p>No issues reported yet 🚧</p>";
    return;
  }

  issues.forEach((issue) => {
    let card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${issue.type}</h3>
      <p><b>Name:</b> ${issue.name}</p>
      <p><b>Location:</b> ${issue.location}</p>
      <p>${issue.desc}</p>
      <span class="status">${issue.status}</span>
    `;

    issueList.appendChild(card);
  });
}