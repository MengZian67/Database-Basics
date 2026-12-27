// Sample data for the SQL demo
const students = [
  [1, "Ana", "BSIM"],
  [2, "Ben", "BSIT"],
  [3, "Carla", "BSIM"],
  [4, "David", "BSIT"]
];

const rows = document.getElementById("rows");
const query = document.getElementById("query");
const filterButtons = document.querySelectorAll(".filters button");

function showStudents(course) {
  const list = students.filter(s => course === "All" || s[2] === course);
  rows.innerHTML = list.map(s => `<tr><td>${s[0]}</td><td>${s[1]}</td><td>${s[2]}</td></tr>`).join("");
  query.textContent = course === "All"
    ? "SELECT * FROM students;"
    : `SELECT * FROM students WHERE course = '${course}';`;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.toggle("active", b === button));
    showStudents(button.dataset.course);
  });
});
showStudents("All");

// Dark mode
const theme = document.getElementById("theme");
theme.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  theme.textContent = dark ? "Light mode" : "Dark mode";
});

// Scroll progress bar
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById("progress").style.width = (window.scrollY / max) * 100 + "%";
});