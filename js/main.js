// Sticky header
const header = document.getElementById("header");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
});

// Mobile menu
menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuBtn.classList.toggle("active");
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.classList.remove("active");
  });
});

// Product slider for mobile and active effect
const productCards = [...document.querySelectorAll(".product-card")];
const productCurrent = document.getElementById("productCurrent");
let productIndex = 0;

function showProduct(index) {
  productCards.forEach((card, i) => {
    card.classList.toggle("active", i === index);
  });
  productCurrent.textContent = index + 1;
}

document.querySelectorAll("[data-slider='products']").forEach((btn) => {
  btn.addEventListener("click", () => {
    const dir = Number(btn.dataset.direction);
    productIndex = (productIndex + dir + productCards.length) % productCards.length;
    showProduct(productIndex);
  });
});

productCards.forEach((card, i) => {
  card.addEventListener("mouseenter", () => {
    productIndex = i;
    showProduct(i);
  });
});

// Process tabs
const processData = [
  {
    number: "01",
    title: "Color matching",
    text: "Starting from a physical or digital reference, the color is matched and checked until the result is precise.",
    gradient: "linear-gradient(135deg, #f7d64b, #ff8a00, #ef476f, #2563eb)"
  },
  {
    number: "02",
    title: "Color approval",
    text: "The prepared result is reviewed and approved before moving forward with the final production.",
    gradient: "linear-gradient(135deg, #2563eb, #7c3aed, #ef476f)"
  },
  {
    number: "03",
    title: "Color application",
    text: "Paint is applied by coating, spraying or manual application depending on the product type.",
    gradient: "linear-gradient(135deg, #16a34a, #84cc16, #f7d64b)"
  },
  {
    number: "04",
    title: "Printing",
    text: "Covers, codes, brochures and printed material are prepared together with the color samples.",
    gradient: "linear-gradient(135deg, #111111, #777777, #f3f3f3)"
  },
  {
    number: "05",
    title: "Quality control",
    text: "Colors and printed pieces are inspected carefully to keep the final result consistent.",
    gradient: "linear-gradient(135deg, #ef476f, #ff8a00, #f7d64b)"
  },
  {
    number: "06",
    title: "Assembly and packaging",
    text: "Finished products are assembled, packed safely and prepared for shipping.",
    gradient: "linear-gradient(135deg, #7c3aed, #2563eb, #16a34a)"
  }
];

const processItems = [...document.querySelectorAll(".process-item")];
const processNumber = document.getElementById("processNumber");
const processTitle = document.getElementById("processTitle");
const processText = document.getElementById("processText");
const processVisual = document.getElementById("processVisual");

processItems.forEach((item) => {
  item.addEventListener("click", () => {
    const step = Number(item.dataset.step);
    const data = processData[step];

    processItems.forEach((btn) => btn.classList.remove("active"));
    item.classList.add("active");

    processNumber.textContent = data.number;
    processTitle.textContent = data.title;
    processText.textContent = data.text;
    processVisual.style.background = `
      linear-gradient(135deg, rgba(255,255,255,.9), transparent 38%),
      ${data.gradient}
    `;
  });
});

// Reveal animation
const animatedElements = document.querySelectorAll(
  ".section-head, .split-head, .product-card, .market-card, .service-card, .process-layout, .about-grid, .cta-box"
);

animatedElements.forEach((el) => el.setAttribute("data-animate", ""));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.15 });

animatedElements.forEach((el) => observer.observe(el));
