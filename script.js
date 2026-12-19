const grid = document.getElementById("softwareGrid");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const categoryPills = document.getElementById("categoryPills");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
let programs = [];
let selectedCategory = "ทั้งหมด";

document.getElementById("year").textContent = new Date().getFullYear();

async function loadPrograms() {
  try {
    const response = await fetch("data/software.json");
    if (!response.ok) throw new Error("โหลดข้อมูลไม่สำเร็จ");
    programs = await response.json();
    const categories = ["ทั้งหมด", ...new Set(programs.map(p => p.category))];
    categories.forEach(category => {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category === "ทั้งหมด" ? "ทุกหมวดหมู่" : category;
      categorySelect.appendChild(option);
    });
    renderPills(categories);
    renderPrograms();
  } catch (error) {
    grid.innerHTML = '<div class="loading">ไม่สามารถโหลดรายการโปรแกรมได้ กรุณาตรวจสอบไฟล์ data/software.json</div>';
    resultCount.textContent = "เกิดข้อผิดพลาด";
  }
}

function renderPills(categories) {
  categoryPills.innerHTML = "";
  categories.forEach(category => {
    const button = document.createElement("button");
    button.className = "pill" + (category === selectedCategory ? " active" : "");
    button.textContent = category;
    button.addEventListener("click", () => {
      selectedCategory = category;
      categorySelect.value = category;
      renderPills(categories);
      renderPrograms();
    });
    categoryPills.appendChild(button);
  });
}

function renderPrograms() {
  const query = searchInput.value.trim().toLocaleLowerCase("th");
  const filtered = programs.filter(program => {
    const matchesCategory = selectedCategory === "ทั้งหมด" || program.category === selectedCategory;
    const searchable = `${program.name} ${program.description} ${program.category}`.toLocaleLowerCase("th");
    return matchesCategory && searchable.includes(query);
  });
  resultCount.textContent = `พบ ${filtered.length} โปรแกรม`;
  grid.innerHTML = "";
  emptyState.hidden = filtered.length !== 0;
  filtered.forEach(program => {
    const card = document.createElement("article");
    card.className = "software-card";
    const top = document.createElement("div");
    top.className = "card-top";
    const icon = document.createElement("div");
    icon.className = "software-icon";
    icon.textContent = program.icon || "▣";
    const info = document.createElement("div");
    const name = document.createElement("h3");
    name.textContent = program.name;
    const version = document.createElement("small");
    version.textContent = `เวอร์ชัน ${program.version || "ไม่ระบุ"}`;
    info.append(name, version);
    const tag = document.createElement("span");
    tag.className = "category-tag";
    tag.textContent = program.category;
    top.append(icon, info, tag);
    const description = document.createElement("p");
    description.textContent = program.description;
    const foot = document.createElement("div");
    foot.className = "card-foot";
    const size = document.createElement("span");
    size.textContent = `ขนาดไฟล์: ${program.size || "ไม่ระบุ"}`;
    const link = document.createElement("a");
    link.className = "download-link";
    link.textContent = "ดาวน์โหลด ↗";
    link.href = program.downloadUrl || "#";
    if (!program.downloadUrl || program.downloadUrl === "#") {
      link.addEventListener("click", event => {
        event.preventDefault();
        alert("รายการนี้ยังไม่ได้กำหนดลิงก์ดาวน์โหลด กรุณาเพิ่ม downloadUrl ในไฟล์ data/software.json");
      });
    } else {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    foot.append(size, link);
    card.append(top, description, foot);
    grid.appendChild(card);
  });
}
searchInput.addEventListener("input", renderPrograms);
categorySelect.addEventListener("change", () => {
  selectedCategory = categorySelect.value;
  renderPills(["ทั้งหมด", ...new Set(programs.map(p => p.category))]);
  renderPrograms();
});
loadPrograms();
