/* =========================
   GLOBAL NAVIGATION
========================= */

function goToStandards() {
  window.location.href = "standard.html";
}

/* Back button function */
function goBack() {
  window.history.back();
}

function selectStandard(std) {
  localStorage.setItem("standard", std);
  window.location.href = "subjects.html";
}

/* =========================
   SUBJECTS PAGE LOGIC
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const subjectsDiv = document.getElementById("subjects-list");
  if (!subjectsDiv) return;

  const std = localStorage.getItem("standard");
  const title = document.getElementById("std-title");

  if (!std) {
    window.location.href = "standard.html";
    return;
  }

  title.innerText = `Standard ${std} Subjects`;

  const subjectsByStd = {
    9: ["English", "Physics", "Chemistry", "Maths", "History", "Geography", "Civics", "Biology"],
    10: ["English", "Maths", "Science", "Social"],
    11: ["English", "Physics", "Chemistry", "Computer Science", "Biology"],
    12: ["English", "Physics", "Chemistry", "Computer Science", "Biology"]
  };

  const subjects = subjectsByStd[std];

  subjects.forEach(subject => {
    const btn = document.createElement("button");
    btn.className = "primary-btn";
    btn.style.marginBottom = "12px";
    btn.innerText = subject;

    btn.onclick = () => {
      localStorage.setItem("subject", subject);
      window.location.href = "chapters.html";
    };

    subjectsDiv.appendChild(btn);
  });
});

/* =========================
   CHAPTERS PAGE LOGIC
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const chaptersDiv = document.getElementById("chapters-list");
  if (!chaptersDiv) return;

  const std = localStorage.getItem("standard");
  const subject = localStorage.getItem("subject");
  const title = document.getElementById("page-title");

  if (!std || !subject) {
    window.location.href = "standard.html";
    return;
  }

  title.innerText = `${subject} - Standard ${std}`;

  // Dummy chapters & files (later DB-la varum)
  const chaptersData = [
    {
      chapter: "Chapter 1",
      files: [
        { name: "Notes PDF", type: "pdf", url: "#" },
        { name: "Diagram Image", type: "image", url: "#" }
      ]
    },
    {
      chapter: "Chapter 2",
      files: [
        { name: "Full Notes PDF", type: "pdf", url: "#" }
      ]
    }
  ];

  chaptersData.forEach(ch => {
    const card = document.createElement("div");
    card.className = "chapter-card";

    const h3 = document.createElement("h3");
    h3.innerText = ch.chapter;
    card.appendChild(h3);

    ch.files.forEach(file => {
      const link = document.createElement("a");
      link.className = "file-link";
      link.innerText = file.type === "pdf" ? "📄 " + file.name : "🖼️ " + file.name;
      link.href = file.url;
      link.target = "_blank";
      card.appendChild(link);
    });

    chaptersDiv.appendChild(card);
  });
});


/* =========================
   ADMIN LOGIC
========================= */

function checkAdmin() {
  const pass = document.getElementById("adminPass").value;

  // Simple password (later change pannalam)
  if (pass === "rupak123") {
    document.getElementById("upload-section").style.display = "block";
    alert("Admin Access Granted");
  } else {
    alert("Wrong Password");
  }
}

function uploadNote() {
  const std = document.getElementById("std").value;
  const subject = document.getElementById("subject").value;
  const chapter = document.getElementById("chapter").value;
  const file = document.getElementById("file").files[0];

  if (!std || !subject || !chapter || !file) {
    alert("Fill all fields");
    return;
  }

  // Ippo dummy alert (next step-la backend connect)
  alert(
    `Uploaded:\nStd ${std}\n${subject}\n${chapter}\nFile: ${file.name}`
  );
}
