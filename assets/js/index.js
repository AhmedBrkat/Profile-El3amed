let tabs = document.querySelectorAll(".nav-links a");
let sections = document.querySelectorAll("main section");
let filterBtns = document.querySelectorAll(".portfolio-filter");
let portfolioItems = document.querySelectorAll(".portfolio-item");
let btnTheme = document.getElementById("theme-toggle-button");
const toTopBtn = document.getElementById("scroll-to-top");
const settingsToggle = document.getElementById("settings-toggle");
  const settingsSidebar = document.getElementById("settings-sidebar");
  const closeSettings = document.getElementById("close-settings");
  const fontOptions = document.querySelectorAll(".font-option");
  




let html = document.documentElement;

/*     1     */
const options = {
  threshold: 0.2
};
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      tabs.forEach(link => link.classList.remove("active")); 
      const activeLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
}, options);

sections.forEach(section => {
  observer.observe(section);
});


tabs.forEach(tab=>{
    tab.addEventListener('click',function(){
        tabs.forEach(t=>t.classList.remove("active"));
        this.classList.add("active")
    })
})

/*      2      */

btnTheme.addEventListener("click", function() {
  html.classList.toggle("dark"); 
});

/*   3          */
filterBtns.forEach(btn => {
  btn.addEventListener("click", function() {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    let filter = btn.getAttribute("data-filter");

    portfolioItems.forEach(item => {
      if (filter === "all" || item.getAttribute("data-category") === filter) {
        item.classList.remove("hidden"); 
      } else {
        item.classList.add("hidden"); 
      }
    });
  });
});

/*      4     */

const carousel = document.getElementById("testimonials-carousel");
const cards = document.querySelectorAll(".testimonial-card");
const nextBtn = document.getElementById("next-testimonial");
const prevBtn = document.getElementById("prev-testimonial");
const indicators = document.querySelectorAll(".carousel-indicator");

let currentIndex = 0;
const visibleCards = 3;

function updateCarousel() {
  const cardWidth = cards[0].offsetWidth + 16; 
  carousel.style.transform = `translateX(${currentIndex * cardWidth}px)`;

  indicators.forEach((ind, idx) => {
    ind.classList.remove("bg-accent");
    ind.setAttribute("aria-selected", "false");
    if (idx === currentIndex) {
      ind.classList.add("bg-accent");
      ind.setAttribute("aria-selected", "true");
    }
  });
}

nextBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = cards.length - visibleCards;
  }
  updateCarousel();
});

prevBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex > cards.length - visibleCards) {
    currentIndex = 0; 
  }
  updateCarousel();
});

indicators.forEach(ind => {
  ind.addEventListener("click", () => {
    currentIndex = parseInt(ind.dataset.index);
    updateCarousel();
  });
});

updateCarousel();


/*   5     */
settingsToggle.addEventListener("click", () => {
    settingsSidebar.classList.remove("translate-x-full");
    settingsToggle.classList.add("stick-to-sidebar");
    settingsSidebar.setAttribute("aria-hidden", "false");
    settingsToggle.setAttribute("aria-expanded", "true");
  });

closeSettings.addEventListener("click", () => {
    settingsSidebar.classList.add("translate-x-full");
    settingsToggle.classList.remove("stick-to-sidebar");
    settingsSidebar.setAttribute("aria-hidden", "true");
    settingsToggle.setAttribute("aria-expanded", "false");
  });

document.addEventListener("click", (e) => {
  if (
    !settingsSidebar.contains(e.target) && !settingsToggle.contains(e.target)
  ) {
    settingsSidebar.classList.add("translate-x-full");
    settingsSidebar.setAttribute("aria-hidden", "true");
    settingsToggle.setAttribute("aria-expanded", "false");
    settingsToggle.classList.remove("stick-to-sidebar");
  }
});

fontOptions.forEach(btn => {
  btn.addEventListener("click", function () {

    fontOptions.forEach(b => {
      b.classList.remove("active");
      b.setAttribute("aria-checked", "false");
    });

    this.classList.add("active");
    this.setAttribute("aria-checked", "true");

    document.body.classList.remove(
      "font-alexandria",
      "font-tajawal",
      "font-cairo"
    );

    document.body.classList.add(`font-${this.dataset.font}`);
  });
});

const colors = [
  { primary: "#7761f4", secondary: "#8b5cf6", accent: "#a78bfa" },
  { primary: "#22c55e", secondary: "#10b981", accent: "#34d399" },
  { primary: "#ef4444", secondary: "#f43f5e", accent: "#fb7185" },
  { primary: "#f59e0b", secondary: "#ea580c", accent: "#fbbf24" },
  { primary: "#18c6e2", secondary: "#06b6d4", accent: "#22d3ee" },
  { primary: "#f7576f", secondary: "#ec4899", accent: "#f472b6" }
];

const colorsGrid = document.getElementById("theme-colors-grid");

colors.forEach(color => {
  const btn = document.createElement("button");

  btn.style.background =` linear-gradient( 135deg , ${color.primary}, ${color.secondary})`;

  btn.className = "w-12 h-12 ml-2 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm";

  btn.addEventListener("click", () => {
    document.documentElement.style.setProperty("--color-primary", color.primary);
    document.documentElement.style.setProperty("--color-secondary", color.secondary);
    document.documentElement.style.setProperty("--color-accent", color.accent);

    colorsGrid.querySelectorAll("button").forEach(b => b.classList.remove("ring-2", "ring-offset-2", "ring-primary"));

    btn.classList.add("ring-2", "ring-offset-2", "ring-primary");
  });

  colorsGrid.appendChild(btn);
});

const resetButton = document.getElementById("reset-settings");

resetButton.addEventListener("click", () => {
  const defaultColor = colors[0]; 
  document.documentElement.style.setProperty("--color-primary", defaultColor.primary);
  document.documentElement.style.setProperty("--color-secondary", defaultColor.secondary);
  document.documentElement.style.setProperty("--color-accent", defaultColor.accent);

  colorsGrid.querySelectorAll("button").forEach(b => b.classList.remove("ring-2", "ring-offset-2", "ring-primary"));
  colorsGrid.querySelector("button").classList.add("ring-2", "ring-offset-2", "ring-primary");

  fontOptions.forEach(b => {
    b.classList.remove("active");
    b.setAttribute("aria-checked", "false");
  });

  const defaultFont = document.querySelector('.font-option[data-font="tajawal"]');
  defaultFont.classList.add("active");
  defaultFont.setAttribute("aria-checked", "true");

  document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
  document.body.classList.add("font-tajawal");
});





/*    6      */

window.addEventListener('scroll',()=>{
  if(window.scrollY >200){
    toTopBtn.classList.remove('opacity-0','invisible');
    toTopBtn.classList.add('opacity-100','visible');
  }else{
    toTopBtn.classList.add('opacity-0','invisible');
    toTopBtn.classList.remove('opacity-100','visible');
  }
})
toTopBtn.addEventListener('click',()=>{
  window.scrollTo({
    top:0,
    behavior:"smooth"
  })
})