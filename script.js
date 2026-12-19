const API_URL = "https://wap-download-backend.onrender.com/api/software";

// HTML Elements
const grid = document.getElementById("softwareGrid");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const categoryPills = document.getElementById("categoryPills");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

// Application State
let programs = [];
let selectedCategory = "ทั้งหมด";

// Footer Year
document.getElementById("year").textContent =
  new Date().getFullYear();


// ==========================================
// LOAD SOFTWARE FROM RENDER API
// ==========================================

async function loadPrograms() {

  try {

    grid.innerHTML =
      '<div class="loading">กำลังโหลดรายการโปรแกรม...</div>';

    resultCount.textContent = "กำลังโหลดรายการ...";

    const response = await fetch(API_URL, {
      method: "GET",
      headers: {
        "Accept": "application/json"
      },
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error(`HTTP Error ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error(
        data.error || "ข้อมูลจาก API ไม่ถูกต้อง"
      );
    }

    programs = data;

    // สร้างรายการหมวดหมู่จาก API
    const categories = [
      "ทั้งหมด",
      ...new Set(
        programs
          .map(program => program.category)
          .filter(Boolean)
      )
    ];

    // ล้างหมวดหมู่เดิมก่อนสร้างใหม่
    categorySelect.innerHTML = "";

    categories.forEach(category => {

      const option = document.createElement("option");

      option.value = category;

      option.textContent =
        category === "ทั้งหมด"
          ? "ทุกหมวดหมู่"
          : category;

      categorySelect.appendChild(option);

    });

    selectedCategory = "ทั้งหมด";
    categorySelect.value = "ทั้งหมด";

    renderPills(categories);
    renderPrograms();

  } catch (error) {

    console.error(
      "ไม่สามารถโหลดโปรแกรมได้:",
      error
    );

    grid.innerHTML = "";

    const errorMessage = document.createElement("div");

    errorMessage.className = "loading";

    errorMessage.textContent =
      "ไม่สามารถโหลดรายการโปรแกรมได้ กรุณาลองใหม่อีกครั้ง";

    grid.appendChild(errorMessage);

    resultCount.textContent = "เกิดข้อผิดพลาด";

    emptyState.hidden = true;

  }

}


// ==========================================
// FORMAT FILE SIZE
// ==========================================

function formatSize(bytes) {

  const size = Number(bytes);

  if (!Number.isFinite(size) || size <= 0) {
    return "ไม่ระบุ";
  }

  if (size >= 1024 * 1024 * 1024) {

    return `${(size / (1024 * 1024 * 1024)).toFixed(2)} GB`;

  }

  if (size >= 1024 * 1024) {

    return `${(size / (1024 * 1024)).toFixed(2)} MB`;

  }

  if (size >= 1024) {

    return `${(size / 1024).toFixed(2)} KB`;

  }

  return `${size} Bytes`;

}


// ==========================================
// RENDER CATEGORY PILLS
// ==========================================

function renderPills(categories) {

  categoryPills.innerHTML = "";

  categories.forEach(category => {

    const button = document.createElement("button");

    button.className =
      "pill" +
      (
        category === selectedCategory
          ? " active"
          : ""
      );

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


// ==========================================
// RENDER SOFTWARE CARDS
// ==========================================

function renderPrograms() {

  const query = searchInput.value
    .trim()
    .toLocaleLowerCase("th");

  const filtered = programs.filter(program => {

    const matchesCategory =
      selectedCategory === "ทั้งหมด" ||
      program.category === selectedCategory;

    const searchable = [
      program.name,
      program.description,
      program.category,
      program.version,
      program.filename
    ]
      .join(" ")
      .toLocaleLowerCase("th");

    return (
      matchesCategory &&
      searchable.includes(query)
    );

  });

  // Result Count
  resultCount.textContent =
    `พบ ${filtered.length} โปรแกรม`;

  // Clear Old Cards
  grid.innerHTML = "";

  // Empty State
  emptyState.hidden = filtered.length !== 0;

  // Create Software Cards
  filtered.forEach(program => {

    const card = document.createElement("article");

    card.className = "software-card";


    // --------------------------------------
    // Card Top
    // --------------------------------------

    const top = document.createElement("div");

    top.className = "card-top";


    // Software Icon
    const icon = document.createElement("div");

    icon.className = "software-icon";

    icon.textContent = program.icon || "▣";


    // Software Information
    const info = document.createElement("div");

    const name = document.createElement("h3");

    name.textContent =
      program.name || "ไม่ระบุชื่อโปรแกรม";


    const version = document.createElement("small");

    version.textContent =
      `เวอร์ชัน ${program.version || "ไม่ระบุ"}`;

    info.append(name, version);


    // Category
    const tag = document.createElement("span");

    tag.className = "category-tag";

    tag.textContent =
      program.category || "อื่น ๆ";


    top.append(icon, info, tag);


    // --------------------------------------
    // Description
    // --------------------------------------

    const description = document.createElement("p");

    description.textContent =
      program.description || "ไม่มีรายละเอียดโปรแกรม";


    // --------------------------------------
    // Card Footer
    // --------------------------------------

    const foot = document.createElement("div");

    foot.className = "card-foot";


    // File Size
    const size = document.createElement("span");

    size.textContent =
      `ขนาดไฟล์: ${formatSize(program.size)}`;


    // Download Button
    const link = document.createElement("a");

    link.className = "download-link";

    link.textContent = "ดาวน์โหลด ↗";


    const downloadUrl = program.downloadUrl;


    // ตรวจสอบ URL ก่อนเปิดดาวน์โหลด
    let validDownloadUrl = false;

    try {

      const parsedUrl = new URL(downloadUrl);

      validDownloadUrl =
        parsedUrl.protocol === "https:" &&
        parsedUrl.hostname === "github.com";

    } catch (error) {

      validDownloadUrl = false;

    }


    if (validDownloadUrl) {

      link.href = downloadUrl;

      link.target = "_blank";

      link.rel = "noopener noreferrer";

    } else {

      link.href = "#";

      link.addEventListener("click", event => {

        event.preventDefault();

        alert(
          "รายการนี้ยังไม่มีลิงก์ดาวน์โหลดที่ถูกต้อง"
        );

      });

    }


    // --------------------------------------
    // Assemble Card
    // --------------------------------------

    foot.append(size, link);

    card.append(
      top,
      description,
      foot
    );

    grid.appendChild(card);

  });

}


// ==========================================
// SEARCH SOFTWARE
// ==========================================

searchInput.addEventListener("input", () => {

  renderPrograms();

});


// ==========================================
// CATEGORY SELECT
// ==========================================

categorySelect.addEventListener("change", () => {

  selectedCategory = categorySelect.value;

  const categories = [
    "ทั้งหมด",
    ...new Set(
      programs
        .map(program => program.category)
        .filter(Boolean)
    )
  ];

  renderPills(categories);

  renderPrograms();

});


// ==========================================
// START APPLICATION
// ==========================================

loadPrograms();
