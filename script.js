// ========== 1. Content (edit this part to update the site) ==========

const skills = {
  Languages: ["Java", "Python", "SQL", "C++", "JavaScript", "HTML", "CSS"],
  Web: ["React.js", "Node.js", "Next.js", "MongoDB", "MySQL", "REST APIs"],
  Data: ["Excel", "Pandas", "NumPy", "Matplotlib", "Data cleaning"],
  Tools: ["Git", "GitHub", "VS Code", "Google Analytics", "Search Console"]
};

// Small helpers for the demo screens
const box = (text) => `<div class="box">${text}</div>`;
const input = (label) => `<input class="box" placeholder="${label}" aria-label="${label}">`;

const projects = [
  {
    name: "InterviewAI",
    type: "AI",
    colour: "#4b3df0",
    description: "Answer by text or voice and get a score out of 100, with progress tracking.",
    screens: [
      { title: "Choose topic", content: box("Java") + box("SQL") + box("Python"), button: "Start practice" },
      { title: "Answer", content: box("What is method overloading?") + input("Type your answer"), button: "Submit answer" },
      { title: "Score", content: box("<b>72 / 100</b>") + box("Sample feedback: add an example."), button: "See progress" },
      { title: "Progress", content: box("Sample attempts: 35, 50, 45, 62, 72"), button: "Practise again" }
    ]
  },
  {
    name: "E-commerce website",
    type: "Web",
    colour: "#b4235a",
    description: "Product listing, filters, search, cart and checkout.",
    screens: [
      { title: "Shop", content: input("Search products") + box("Running shoes, ₹1,499"), button: "Add to cart" },
      { title: "Cart", content: box("Running shoes, ₹1,499") + box("Delivery, ₹50") + box("<b>Total, ₹1,549</b>"), button: "Checkout" },
      { title: "Checkout", content: input("Full name") + input("Phone number") + input("Address"), button: "Place order" },
      { title: "Done", content: box("This is a demo, so nothing was bought."), button: "Back to shop" }
    ]
  },
  {
    name: "Faculty management",
    type: "Database",
    colour: "#0b7268",
    description: "Admin interface to store and update teacher profiles.",
    screens: [
      { title: "Search", content: input("Search by name") + box("Teacher A, Computer Science"), button: "Open profile" },
      { title: "Profile", content: box("Teacher A") + box("Computer Science") + box("M.Tech"), button: "Edit profile" },
      { title: "Edit", content: input("Name") + input("Department") + input("Qualification"), button: "Save changes" },
      { title: "Saved", content: box("Demo profile saved."), button: "Back to search" }
    ]
  }
];

const roles = ["Aspiring software developer", "Full-stack web builder", "Problem solver"];

// ========== 2. Helpers ==========

const find = (id) => document.getElementById(id);

// Makes a row of buttons and highlights the one that is clicked
function createButtons(container, names, onClick) {
  names.forEach((name) => {
    const button = document.createElement("button");
    button.textContent = name;
    button.onclick = () => {
      container.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
      button.classList.add("active");
      onClick(name);
    };
    container.appendChild(button);
  });
  container.firstElementChild.click(); // select the first one at the start
}

// ========== 3. Skills ==========

function showSkills(group) {
  find("skill-list").innerHTML = skills[group].map(box).join("");
}

// ========== 4. Projects and demos ==========

function showProjects(filter) {
  const cards = find("project-cards");
  cards.innerHTML = "";

  const matches = projects.filter((p) => filter === "All" || p.type === filter);

  matches.forEach((project) => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.setProperty("--accent", project.colour);
    card.innerHTML = `
      <h3>${project.name}</h3>
      <p>${project.description}</p>
      <button>Try the demo</button>`;
    card.querySelector("button").onclick = () => openDemo(project);
    cards.appendChild(card);
  });
}

function showScreen(project, number) {
  const screen = project.screens[number];
  find("demo-screen").innerHTML = `
    <div class="phone">
      <h3>${screen.title}</h3>
      ${screen.content}
      <button>${screen.button}</button>
    </div>`;

  // Go to the next screen, and back to the first after the last one
  const next = (number + 1) % project.screens.length;
  find("demo-screen").querySelector("button").onclick = () => showScreen(project, next);
}

function openDemo(project) {
  find("demo").style.setProperty("--accent", project.colour);
  showScreen(project, 0);
  find("demo").showModal();
}

// ========== 5. Typing effect ==========

let roleNumber = 0;
let letters = 0;
let step = 1; // 1 = typing, -1 = deleting

function type() {
  const role = roles[roleNumber];
  letters += step;
  find("typing").textContent = role.slice(0, letters);

  let delay = step === 1 ? 80 : 35;
  if (letters === role.length) {
    step = -1;
    delay = 1500;
  } else if (letters === 0) {
    step = 1;
    roleNumber = (roleNumber + 1) % roles.length;
  }
  setTimeout(type, delay);
}

// ========== 6. Theme, copy email, scroll effect ==========

function toggleTheme() {
  const page = document.documentElement;
  page.dataset.theme = page.dataset.theme === "dark" ? "light" : "dark";
}

function copyEmail() {
  navigator.clipboard.writeText(find("email").textContent).then(
    () => (find("copy-button").textContent = "Copied"),
    () => (find("copy-button").textContent = "Select the email above to copy")
  );
}

function revealOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.remove("hidden");
    });
  });
  document.querySelectorAll("section").forEach((section) => {
    section.classList.add("hidden");
    observer.observe(section);
  });
}

// ========== 7. Start the page ==========

createButtons(find("skill-tabs"), Object.keys(skills), showSkills);
createButtons(find("project-filters"), ["All", "AI", "Web", "Database"], showProjects);

find("theme-button").onclick = toggleTheme;
find("copy-button").onclick = copyEmail;
find("close-button").onclick = () => find("demo").close();

if (window.matchMedia("(prefers-color-scheme: dark)").matches) toggleTheme();

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  find("typing").textContent = roles[0];
} else {
  type();
}

revealOnScroll();
