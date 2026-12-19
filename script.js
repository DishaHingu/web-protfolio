const projects = [
  { name: "Pangaea Pathways", url: "https://pangaeapathways.com/", type: "Education · Website", category: "websites", accent: "#efb38c", image: "assets/projects/pangaea.webp", case: "https://www.hexafusioninfotech.com/work/pangaea", tag: "Case study", headline: "Your next chapter starts here.", description: "Study-abroad website and connected CRM for student enquiries." },
  { name: "Pangaea CRM", url: "https://crm.pangaeapathways.com/", type: "Custom software · CRM", category: "software", accent: "#72a9ba", case: "https://www.hexafusioninfotech.com/work/pangaea", tag: "Case study", headline: "Every student journey, connected.", description: "A central place for counsellor assignments and enquiry follow-up." },
  { name: "Collectors Cage", url: "https://collectorscage.dk/", type: "E-commerce · Luxury resale", category: "ecommerce", accent: "#c7a4d7", image: "assets/projects/collectorscage.webp", case: "https://www.hexafusioninfotech.com/work/collectorscage", tag: "Case study", headline: "Find the next piece for your collection.", description: "Luxury resale storefront for collectors in Denmark." },
  { name: "Kirti Construction", url: "https://kirticonstruction.co.in/", type: "Construction · Corporate", category: "websites", accent: "#d89c6c", image: "assets/projects/kirti.webp", case: "https://www.hexafusioninfotech.com/work/kirti", tag: "Case study", headline: "Building with confidence.", description: "Corporate website for a construction brand in India." },
  { name: "Alaknanda Diamond", url: "https://alaknandadiamond.com/", type: "Jewellery · Catalogue", category: "ecommerce", accent: "#a7b9c7", image: "assets/projects/alaknanda.webp", case: "https://www.hexafusioninfotech.com/work/alaknanda", tag: "Case study", headline: "A closer look at every detail.", description: "Digital jewellery catalogue for a diamond brand." },
  { name: "Ziblon Fashion", url: "https://ziblonfashion.com/", type: "E-commerce · Fashion · India", category: "ecommerce", accent: "#d68f83", image: "assets/projects/ziblon.webp", headline: "A new look, made yours.", description: "Fashion storefront." },
  { name: "Indian Rani", url: "https://www.indianrani.com/", type: "E-commerce · Ethnic wear", category: "ecommerce", accent: "#df9a72", image: "assets/projects/indianrani.webp", case: "https://www.hexafusioninfotech.com/work/indianrani", tag: "Case study", headline: "Tradition, styled for today.", description: "Ethnic wear storefront." },
  { name: "Venutaloza", url: "https://venutaloza.com/", type: "E-commerce · Kidswear", category: "ecommerce", accent: "#e6bf7c", image: "assets/projects/venutaloza.webp", headline: "Little looks, big personality.", description: "Kidswear storefront." },
  { name: "Nordic Zen", url: "https://nordiczen.dk/", type: "E-commerce · Sleep & comfort", category: "ecommerce", accent: "#a5b5a1", image: "assets/projects/nordiczen.webp", headline: "Make space to unwind.", description: "Sleep and comfort store in Denmark." },
  { name: "Optima Sport", url: "https://optimasport.dk/", type: "Fitness · Denmark", category: "ecommerce", accent: "#86a8c2", image: "assets/projects/optimasport.webp", headline: "Find your next gear.", description: "Sports and fitness storefront." },
  { name: "Mat Med Lassen", url: "https://matmedlassen.dk/", type: "Education · Website · Denmark", category: "websites", accent: "#cf956d", image: "assets/projects/matmedlassen.webp", headline: "Good food, made with care.", description: "Educational website." },
  { name: "Aquitaz", url: "https://aquitaz.se/", type: "E-commerce · Trading cards · Sweden", category: "ecommerce", accent: "#9ca8d2", image: "assets/projects/aquitaz.webp", case: "https://www.hexafusioninfotech.com/work/aquitaz", tag: "Case study", headline: "A place for every rare find.", description: "Trading card storefront for collectors in Sweden." },
  { name: "Stride Ahead", url: "https://www.strideahead.io/", type: "EdTech · Web platform", category: "software", accent: "#8ba9bd", image: "assets/projects/strideahead.webp", headline: "Make your next step count.", description: "A platform for learning and growth." },
  { name: "Silica Kart", url: "https://silicakart.in/", type: "E-commerce · Home storage · India", category: "ecommerce", accent: "#d9a77c", image: "assets/projects/silicakart.webp", headline: "A little more room for living.", description: "Home storage storefront." },
  { name: "Biontech India", url: "https://biontechindia.com/", type: "E-commerce · Water ionizers · India", category: "ecommerce", accent: "#78b7b4", image: "assets/projects/biontech.webp", headline: "Better water, thoughtfully made.", description: "Water ionizer storefront." },
  { name: "Take Impact", url: "https://takeimpact.com/", type: "E-commerce · Wellness", category: "ecommerce", accent: "#d9a183", image: "assets/projects/takeimpact.webp", headline: "Small choices. Positive impact.", description: "Wellness storefront." },
  { name: "Gharoo Care", url: "https://www.gharoocare.com/", type: "Care · Services", category: "websites", accent: "#bb9d8a", image: "assets/projects/gharoocare-home.png", headline: "Care that feels close to home.", description: "Care services website." },
  { name: "Eleos App", url: "https://www.eleosapp.com/", type: "App · Digital", category: "software", accent: "#8fac9a", headline: "A simpler way to stay connected.", description: "Digital application website." },
  { name: "Lemkus", url: "https://lemkus.com/", type: "Retail · E-commerce", category: "ecommerce", accent: "#c8a180", image: "assets/projects/lemkus-home.png", headline: "Discover your next favourite.", description: "Retail storefront." },
  { name: "William Abraham", url: "https://williamabraham.com/", type: "Fashion · E-commerce", category: "ecommerce", accent: "#a89b8a", image: "assets/projects/williamabraham-home.png", headline: "Everyday essentials, refined.", description: "Fashion storefront." },
  { name: "Houseplant", url: "https://www.houseplant.com/", type: "Lifestyle · E-commerce", category: "ecommerce", accent: "#8aa18a", image: "assets/projects/houseplant-home.png", headline: "Bring a little life indoors.", description: "Lifestyle storefront." },
  { name: "Material Creative", url: "https://materialcreative.co.nz/", type: "Creative studio", category: "websites", accent: "#c6a18c", image: "assets/projects/materialcreative-home.png", headline: "Ideas with substance.", description: "Creative studio website." },
  { name: "Drink Perfy", url: "https://drinkperfy.com/", type: "Beverage · E-commerce", category: "ecommerce", accent: "#e18d72", image: "assets/projects/perfy-home.jpg", headline: "A brighter kind of refreshment.", description: "Beverage storefront." },
  { name: "Fiat Lux SF", url: "https://fiatluxsf.com/", type: "Jewellery · Retail", category: "ecommerce", accent: "#c7ae79", image: "assets/projects/fiatlux-home.jpg", headline: "Find the piece that feels like you.", description: "Jewellery retail website." },
  { name: "SimplyNoted", url: "https://simplynoted.com/", type: "Digital · Services", category: "websites", accent: "#94a9bb", image: "assets/projects/simplynoted-home.png", headline: "A personal note, made simple.", description: "Digital service website." },
  { name: "Oak & Eden", url: "https://oakandeden.com/", type: "Spirits · E-commerce", category: "ecommerce", accent: "#a28168", image: "assets/projects/oakandeden-home.png", headline: "A spirit of its own.", description: "Spirits storefront." },
  { name: "Allbirds", url: "https://www.allbirds.com/", type: "Footwear · E-commerce", category: "ecommerce", accent: "#b3b5a8", headline: "Comfort, made to move.", description: "Footwear storefront." },
  { name: "Maiden Home", url: "https://maidenhome.com/", type: "Furniture · E-commerce", category: "ecommerce", accent: "#c4aa92", headline: "Made for the way you live.", description: "Furniture storefront." },
  { name: "Shwood Shop", url: "https://shwoodshop.com/", type: "Eyewear · E-commerce", category: "ecommerce", accent: "#8ca28a", image: "assets/projects/shwood-home.png", headline: "Naturally different.", description: "Eyewear storefront." },
  { name: "Studio Proper", url: "https://www.studioproper.com/", type: "Design · Technology", category: "ecommerce", accent: "#a4a7b1", image: "assets/projects/studioproper-home.png", headline: "Everyday, considered.", description: "Design and technology storefront." },
  { name: "Hauser Stores", url: "https://hauserstores.com/", type: "Retail · E-commerce", category: "ecommerce", accent: "#c1a283", image: "assets/projects/hauser-home.png", headline: "Find something to love.", description: "Retail storefront." },
  { name: "Pop Chart", url: "https://popchart.co/", type: "Art · E-commerce", category: "ecommerce", accent: "#db9a69", image: "assets/projects/popchart-home.png", headline: "Make room for curiosity.", description: "Art and print storefront." },
  { name: "Nature's Nctar", url: "https://naturesnctar.dk/", type: "Wellness · E-commerce", category: "ecommerce", accent: "#9cac83", image: "assets/projects/naturesnctar-home.png", headline: "A little goodness from nature.", description: "Wellness storefront." },
  { name: "FE226", url: "https://fe226.com/", type: "Sportswear · E-commerce", category: "ecommerce", accent: "#83a8aa", headline: "Made to move with you.", description: "Sportswear storefront." },
  { name: "Lucid Blanks", url: "https://lucidblanks.com/", type: "Apparel · E-commerce", category: "ecommerce", accent: "#b5a1c8", headline: "Start with a blank canvas.", description: "Apparel storefront." },
  { name: "Laphont", url: "https://laphont.com/", type: "Lifestyle · E-commerce", category: "ecommerce", accent: "#c79a82", headline: "A considered everyday.", description: "Lifestyle storefront." },
  { name: "Mayas", url: "https://mayas.co/", type: "Brand · E-commerce", category: "ecommerce", accent: "#d4ad8a", headline: "A world of your own.", description: "Brand storefront." },
  { name: "Audrey Vallens", url: "https://audreyvallens.com/", type: "Fashion · E-commerce", category: "ecommerce", accent: "#b99ba7", headline: "Personal style, refined.", description: "Fashion storefront." },
  { name: "Reactivate", url: "https://reactivate.dk/", type: "Fitness · Wellness", category: "websites", accent: "#86a98e", headline: "Feel good in your movement.", description: "Fitness and wellness website." },
  { name: "Krucible", url: "https://www.krucible.world/", type: "Digital · Community", category: "websites", accent: "#c08d7b", headline: "A place to make things happen.", description: "Digital community website." },
  { name: "A. Jensen Fly Fishing", url: "https://ajensenflyfishing.com/", type: "Outdoor · E-commerce", category: "ecommerce", accent: "#83a49a", headline: "Made for the water.", description: "Fly fishing storefront." },
  { name: "DB Shield", url: "https://db-shield.store/", type: "Protection · E-commerce", category: "ecommerce", accent: "#9ba8a5", headline: "Protection for everyday carry.", description: "Product storefront." },
  { name: "Color Culture", url: "https://colorculture.com/", type: "Beauty · E-commerce", category: "ecommerce", accent: "#d98188", headline: "Color your own way.", description: "Beauty storefront." },
  { name: "Meotine", url: "https://meotine.no/", type: "Fashion · E-commerce", category: "ecommerce", accent: "#c6a8a1", headline: "A softer kind of statement.", description: "Fashion storefront." },
  { name: "Didi Rose Jewelry", url: "https://www.didirosejewelry.com/", type: "Jewellery · E-commerce", category: "ecommerce", accent: "#d2ae80", headline: "Little treasures, made to keep.", description: "Jewellery storefront." },
];

const grid = document.querySelector("#project-grid");
const filters = [...document.querySelectorAll(".filter")];
const formatDomain = (url) => new URL(url).hostname.replace(/^www\./, "");

function projectCard(project, index) {
  const card = document.createElement("article");
  card.className = "project-card";
  card.dataset.category = project.category;
  card.style.setProperty("--accent", project.accent);
  const badge = project.tag || (index < 6 ? "Selected project" : "Live website");
  const remotePreviewBlocked = ["Pangaea CRM"].includes(project.name);
  const previewImage = project.image || (!remotePreviewBlocked ? `https://image.thum.io/get/width/800/crop/700/noanimate/${project.url}` : "");
  const hasPreview = Boolean(previewImage);
  card.innerHTML = `
    <a class="project-preview${hasPreview ? " has-image" : ""}" href="${project.url}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${project.name} website">
      <span class="project-badge">${badge}</span>
      <span class="project-number">${String(index + 1).padStart(2, "0")} / ${projects.length}</span>
      ${hasPreview ? `<img class="project-thumb" src="${previewImage}" alt="${project.name} homepage preview" loading="lazy">` : ""}
      <div class="preview-fallback"${hasPreview ? " hidden" : ""}><div class="browser-window"><div class="browser-bar"><i></i><i></i><i></i><span class="browser-url">${formatDomain(project.url)}</span></div><div class="mock-page"><span class="mock-brand">${project.name}</span><span class="mock-kicker">${project.type}</span><span class="mock-title">${project.headline}</span><span class="mock-button">Explore ↗</span><span class="mock-orb"></span></div></div></div>
      <span class="project-wordmark" hidden>${project.name}</span>
      <span class="project-type">${project.type}</span>
      <span class="project-open" aria-hidden="true">↗</span>
    </a>
    <div class="project-meta"><div><h3><a href="${project.url}" target="_blank" rel="noopener noreferrer">${project.name}</a></h3><p>${project.type}</p>${project.case ? `<a class="case-link" href="${project.case}" target="_blank" rel="noopener noreferrer">Read case study ↗</a>` : "<a class=\"case-link live-link\" href=\"" + project.url + "\" target=\"_blank\" rel=\"noopener noreferrer\">View live website ↗</a>"}</div><span class="project-domain">${formatDomain(project.url)}</span></div>`;
  const preview = card.querySelector(".project-preview");
  const image = card.querySelector(".project-thumb");
  if (image) {
    image.addEventListener("error", () => {
      image.remove();
      preview.classList.remove("has-image");
      card.querySelector(".preview-fallback").hidden = false;
    }, { once: true });
  } else {
    card.querySelector(".project-wordmark").hidden = false;
  }
  return card;
}

function renderProjects(filter = "all") {
  const visibleProjects = projects.filter((project) => filter === "all" || project.category === filter);
  grid.replaceChildren(...visibleProjects.map(projectCard));
  filters.forEach((button) => {
    const category = button.dataset.filter;
    const count = category === "all" ? projects.length : projects.filter((project) => project.category === category).length;
    button.querySelector("span").textContent = count;
  });
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((filter) => {
      const active = filter === button;
      filter.classList.toggle("active", active);
      filter.setAttribute("aria-pressed", String(active));
    });
    renderProjects(button.dataset.filter);
  });
});

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
});
navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
}));

const contactForm = document.querySelector("#contact-form");
contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const status = document.querySelector("#form-status");
  const details = Object.fromEntries(new FormData(contactForm));
  submitButton.disabled = true;
  status.dataset.state = "sending";
  status.textContent = "Sending your message…";
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(details),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not send the message.");
    status.dataset.state = "success";
    status.textContent = "Thanks! Your message has been sent.";
    contactForm.reset();
  } catch (error) {
    status.dataset.state = "error";
    status.textContent = error.message || "Could not send right now. Please email directly.";
  } finally {
    submitButton.disabled = false;
  }
});

renderProjects();

const projectObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

const observeProjectCards = () => document.querySelectorAll(".project-card:not(.is-visible)").forEach((card, index) => {
  card.style.transitionDelay = `${Math.min(index % 6, 5) * 65}ms`;
  projectObserver.observe(card);
});

const projectGridObserver = new MutationObserver(observeProjectCards);
projectGridObserver.observe(grid, { childList: true });
observeProjectCards();
