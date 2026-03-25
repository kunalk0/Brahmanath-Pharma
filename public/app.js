const state = {
  siteData: null,
  activeCategory: "All",
  search: "",
  cart: loadCart(),
  activeSlide: 0
};

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("brahmanath-cart") || "[]");
  } catch (error) {
    return [];
  }
}

function saveCart() {
  localStorage.setItem("brahmanath-cart", JSON.stringify(state.cart));
}

function el(id) {
  return document.getElementById(id);
}

function filteredProducts() {
  return state.siteData.products.filter((product) => {
    const categoryMatch = state.activeCategory === "All" || product.category === state.activeCategory;
    const searchMatch =
      !state.search ||
      `${product.name} ${product.category}`.toLowerCase().includes(state.search.toLowerCase());

    return categoryMatch && searchMatch;
  });
}

function cartCount() {
  return state.cart.reduce((total, item) => total + item.quantity, 0);
}

function cartTotal() {
  return state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

function renderHero() {
  const slide = state.siteData.heroSlides[state.activeSlide];
  el("heroBackdrop").style.backgroundImage = `linear-gradient(100deg, rgba(16, 31, 25, 0.8), rgba(16, 31, 25, 0.42)), url("${slide.image}")`;
  el("heroEyebrow").textContent = slide.eyebrow;
  el("heroTitle").textContent = slide.title;
  el("heroText").textContent = slide.text;
}

function renderMetrics() {
  el("metricList").innerHTML = state.siteData.metrics
    .map((metric) => `<li><span>${metric.label}</span><strong>${metric.value}</strong></li>`)
    .join("");
}

function renderAbout() {
  const { about, featureHighlights, brand } = state.siteData;
  el("brandLogo").src = brand.logoUrl;
  el("brandMeta").textContent = `${brand.officeAddress} | ${brand.email}`;
  el("aboutTitle").textContent = about.title;
  el("aboutIntro").textContent = about.intro;
  el("aboutBody").textContent = about.body;

  el("featureStack").innerHTML = featureHighlights
    .map(
      (feature) => `
        <article class="feature-card">
          <p class="eyebrow">Feature</p>
          <h3>${feature.title}</h3>
          <p>${feature.text}</p>
        </article>
      `
    )
    .join("");
}

function renderFilters() {
  const categories = ["All", ...state.siteData.categories.map((category) => category.name)];
  el("categoryFilters").innerHTML = categories
    .map(
      (category) => `
        <button class="filter-chip ${category === state.activeCategory ? "is-active" : ""}" type="button" data-category="${category}">
          ${category}
        </button>
      `
    )
    .join("");
}

function renderFeatured() {
  const featured = state.siteData.products.filter((product) => product.featured).slice(0, 4);
  el("featuredRail").innerHTML = featured
    .map(
      (product) => `
        <article class="featured-card" style="background-image: linear-gradient(180deg, rgba(21, 61, 48, 0.18), rgba(21, 61, 48, 0.82)), url('${product.image}')">
          <p class="eyebrow">${product.category}</p>
          <h3>${product.name}</h3>
          <p>${product.shortDescription}</p>
        </article>
      `
    )
    .join("");
}

function renderProducts() {
  const template = el("productCardTemplate");
  const grid = el("productGrid");
  grid.innerHTML = "";

  filteredProducts().forEach((product) => {
    const fragment = template.content.cloneNode(true);
    const img = fragment.querySelector("img");
    const category = fragment.querySelector(".product-card__category");
    const title = fragment.querySelector("h3");
    const copy = fragment.querySelector(".product-card__copy");
    const price = fragment.querySelector(".price");
    const pack = fragment.querySelector(".pack");
    const button = fragment.querySelector("button");

    img.src = product.image;
    img.alt = product.name;
    category.textContent = product.category;
    title.textContent = product.name;
    copy.textContent = product.shortDescription;
    price.textContent = money.format(product.price);
    pack.textContent = product.pack;
    button.dataset.productId = product.id;

    grid.appendChild(fragment);
  });
}

function renderServices() {
  el("servicesGrid").innerHTML = state.siteData.manufacturingServices
    .map(
      (service) => `
        <article class="service-card">
          <img src="${service.image}" alt="${service.title}" loading="lazy" />
          <h3>${service.title}</h3>
          <p>${service.text}</p>
        </article>
      `
    )
    .join("");

  el("businessModels").innerHTML = state.siteData.businessModels
    .map(
      (item) => `
        <article class="business-card">
          <p class="eyebrow">Business Model</p>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </article>
      `
    )
    .join("");
}

function renderClients() {
  el("clientGrid").innerHTML = state.siteData.clientHighlights
    .map(
      (client) => `
        <article class="client-card">
          <p class="eyebrow">${client.focus}</p>
          <h3>${client.name}</h3>
          <p>${client.line}</p>
        </article>
      `
    )
    .join("");
}

function renderFaqs() {
  el("faqList").innerHTML = state.siteData.faqs
    .map(
      (item) => `
        <article class="faq-card">
          <h3>${item.question}</h3>
          <p>${item.answer}</p>
        </article>
      `
    )
    .join("");
}

function renderContact() {
  const brand = state.siteData.brand;
  el("contactDetails").innerHTML = `
    <p><strong>Customer Support</strong>${brand.supportPhone.join(", ")}</p>
    <p><strong>Email</strong>${brand.email}</p>
    <p><strong>Office Address</strong>${brand.officeAddress}</p>
    <p><strong>Manufacturing Address</strong>${brand.manufacturingAddress}</p>
    <p><strong>Certifications</strong>${brand.certifications.join(" | ")}</p>
  `;
}

function addToCart(productId) {
  const product = state.siteData.products.find((entry) => entry.id === productId);
  if (!product) {
    return;
  }

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  openCart(true);
}

function updateQuantity(productId, delta) {
  state.cart = state.cart
    .map((item) => (item.id === productId ? { ...item, quantity: item.quantity + delta } : item))
    .filter((item) => item.quantity > 0);
  saveCart();
  renderCart();
}

function renderCart() {
  el("cartCount").textContent = cartCount();
  el("cartItemSummary").textContent = `${cartCount()} items`;
  el("cartTotal").textContent = money.format(cartTotal());

  if (!state.cart.length) {
    el("cartItems").innerHTML = `<p>Your cart is empty. Add products from the catalog to create an enquiry order.</p>`;
    return;
  }

  el("cartItems").innerHTML = state.cart
    .map(
      (item) => `
        <article class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div>
            <h4>${item.name}</h4>
            <p>${money.format(item.price)}</p>
          </div>
          <div class="qty-controls">
            <button type="button" data-qty="${item.id}" data-delta="-1">-</button>
            <span>${item.quantity}</span>
            <button type="button" data-qty="${item.id}" data-delta="1">+</button>
          </div>
        </article>
      `
    )
    .join("");
}

function openCart(open) {
  const drawer = el("cartDrawer");
  drawer.classList.toggle("is-open", open);
  drawer.setAttribute("aria-hidden", String(!open));
}

async function submitOrder(form) {
  const formData = new FormData(form);
  const customer = Object.fromEntries(formData.entries());

  if (!state.cart.length) {
    el("formMessage").textContent = "Add at least one product to cart before submitting.";
    return;
  }

  el("formMessage").textContent = "Submitting enquiry...";

  const response = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      customer,
      items: state.cart,
      summary: {
        itemCount: cartCount(),
        total: cartTotal()
      }
    })
  });

  const payload = await response.json();

  if (!response.ok) {
    el("formMessage").textContent = payload.error || "Could not submit enquiry.";
    return;
  }

  form.reset();
  state.cart = [];
  saveCart();
  renderCart();
  el("formMessage").textContent = `Enquiry submitted successfully. Reference: ${payload.order.id}`;
}

function bindEvents() {
  el("searchInput").addEventListener("input", (event) => {
    state.search = event.target.value;
    renderProducts();
  });

  el("categoryFilters").addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) {
      return;
    }
    state.activeCategory = button.dataset.category;
    renderFilters();
    renderProducts();
  });

  el("productGrid").addEventListener("click", (event) => {
    const button = event.target.closest("[data-product-id]");
    if (!button) {
      return;
    }
    addToCart(button.dataset.productId);
  });

  el("cartItems").addEventListener("click", (event) => {
    const button = event.target.closest("[data-qty]");
    if (!button) {
      return;
    }
    updateQuantity(button.dataset.qty, Number(button.dataset.delta));
  });

  el("cartToggle").addEventListener("click", () => openCart(true));
  el("closeCart").addEventListener("click", () => openCart(false));

  el("checkoutForm").addEventListener("submit", (event) => {
    event.preventDefault();
    submitOrder(event.currentTarget);
  });
}

function startHeroRotation() {
  window.setInterval(() => {
    state.activeSlide = (state.activeSlide + 1) % state.siteData.heroSlides.length;
    renderHero();
  }, 5000);
}

async function init() {
  const response = await fetch("/api/site-data");
  state.siteData = await response.json();

  renderHero();
  renderMetrics();
  renderAbout();
  renderFilters();
  renderFeatured();
  renderProducts();
  renderServices();
  renderClients();
  renderFaqs();
  renderContact();
  renderCart();
  bindEvents();
  startHeroRotation();
}

init().catch((error) => {
  document.body.innerHTML = `<main style="padding:2rem;font-family:sans-serif">Failed to load application: ${error.message}</main>`;
});
