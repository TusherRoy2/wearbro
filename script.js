// ===============================
// 🕓 প্রি-লোডার ফাংশন (optional)
// ===============================
let pre_loader = document.querySelector(".pre_loader");
let app = document.querySelector(".app");

function loader() {
  if (!pre_loader || !app) return;
  pre_loader.classList.add("none");
  app.classList.add("active");
  if (pre_loader.classList.contains("none")) {
    clearInterval(interval);
  }
}
let interval = setInterval(loader, 1000);

// ===============================
// 🛍️ প্রোডাক্ট লিস্ট দেখানোর ফাংশন
// ===============================
let productCards = document.querySelector(".productCards");
let productData = typeof data !== "undefined" ? data.data : [];

function getProductVariants(ele) {
  if (Array.isArray(ele.variants) && ele.variants.length) {
    return ele.variants;
  }
  return String(ele.color || "")
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean)
    .map((name) => ({ name, image: ele.image }));
}

function initCardVariants() {
  document.querySelectorAll(".product-card").forEach((card) => {
    const id = card.dataset.id;
    const ele = productData.find((p) => String(p._id) === String(id));
    if (!ele) return;

    const variants = getProductVariants(ele);
    const sizes = Array.isArray(ele.available_sizes) ? ele.available_sizes : [];
    const colorWrap = card.querySelector(".color-options");
    const sizeWrap = card.querySelector(".size-options");
    const imgEl = card.querySelector(".pro-img");
    const addBtn = card.querySelector(".add-cart-btn");
    const confirmBtn = card.querySelector(".confirm-order-btn");
    const waBtn = card.querySelector(".whatsapp-btn");

    let selectedVariant = variants[0] || { name: ele.color, image: ele.image };
    let selectedSize = sizes[0] || "";

    const syncButtons = () => {
      if (imgEl && selectedVariant.image) {
        imgEl.src = selectedVariant.image;
      }
      const label = `${ele.name} (${selectedVariant.name}${
        selectedSize ? `, ${selectedSize}` : ""
      })`;
      if (addBtn) {
        addBtn.onclick = () =>
          addToCart(
            `Name: ${label} / Product-Code: ${ele.product_code}`,
            ele.price.discount_price
          );
      }
      if (confirmBtn) {
        confirmBtn.onclick = () =>
          confirmOrder(
            `Name: ${label} / Product-Code: ${ele.product_code}`,
            ele.price.discount_price
          );
      }
      if (waBtn) {
        waBtn.dataset.title = ele.name;
        waBtn.dataset.size = `${selectedVariant.name}${
          selectedSize ? ` - ${selectedSize}` : ""
        }`;
      }
    };

    if (colorWrap) {
      colorWrap.innerHTML = variants
        .map(
          (v, i) =>
            `<button type="button" class="color-pill px-2 py-1 text-xs border rounded ${
              i === 0 ? "bg-black text-white" : "bg-white text-gray-800"
            }" data-idx="${i}">${v.name}</button>`
        )
        .join("");

      colorWrap.querySelectorAll(".color-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          colorWrap
            .querySelectorAll(".color-pill")
            .forEach((b) => b.classList.remove("bg-black", "text-white"));
          btn.classList.add("bg-black", "text-white");
          selectedVariant = variants[Number(btn.dataset.idx)];
          syncButtons();
        });
      });
    }

    if (sizeWrap) {
      sizeWrap.innerHTML = sizes
        .map(
          (s, i) =>
            `<button type="button" class="size-pill px-2 py-1 text-xs border rounded ${
              i === 0 ? "bg-blue-700 text-white" : "bg-white text-gray-800"
            }" data-size="${s}">${s}</button>`
        )
        .join("");

      sizeWrap.querySelectorAll(".size-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          sizeWrap
            .querySelectorAll(".size-pill")
            .forEach((b) => b.classList.remove("bg-blue-700", "text-white"));
          btn.classList.add("bg-blue-700", "text-white");
          selectedSize = btn.dataset.size;
          syncButtons();
        });
      });
    }

    syncButtons();
  });
}

function productList() {
  if (!productCards || !productData.length) return;

  productCards.innerHTML = `${[...productData]
    .reverse()
    .map((ele) => {
      return `
      <div class="mainProBox">
        <i class="fa-solid fa-circle-xmark"></i>
        <div class="flex">
          <div>
            <img src="${ele.image}" alt="Product" class="mb-4 rounded" />
          </div>
          <div>
            <h4 class="text-2xl font-semibold">Name: ${ele.name}</h4>
            <em class="text-gray-500">
              Price: ৳${ele.price.discount_price} - 
              <del class="text-gray-500">৳${ele.price.regular_price}</del>
            </em>
            <p class="text-gray-500">Category: ${ele.category}</p>
            <p class="text-gray-500">Type: ${ele.type}</p>
            <p class="text-gray-500">Colour: ${ele.color}</p>
            <p class="text-gray-500">Available Sizes: ${ele.available_sizes}</p>
            <p class="text-gray-500">Fabric: ${ele.fabric}</p>
            <p class="text-gray-500">Features: ${ele.features}</p>
            <p class="text-gray-500">For: ${ele.gender}</p>
            <p class="text-gray-500">Brand: ${ele.brand}</p>
            <p class="text-gray-500">Product-Code: ${ele.product_code}</p>
            <p class="text-gray-500">Availability: ${ele.availability[0]}</p>
            <p class="text-gray-500">Delivery: ${ele.delivery.method[3]}</p>
            <p class="text-gray-500">Coverage: <code>${ele.delivery.coverage}</code></p>
          </div>
        </div>
      </div>

      <!-- Product Card -->
      <div class="product-card mainPro border rounded-xl p-4 shadow hover:shadow-lg" data-id="${ele._id}">
        <img src="${ele.image}" alt="Product" class="pro-img mb-4 rounded" />
        <h4 class="text-xl font-semibold">${ele.name}</h4>
        <p class="text-gray-500">৳${ele.price.discount_price}</p>
        <span class="text-gray-500">${ele.type}</span> / <span class="text-gray-500">${ele.color}</span> / <span class="text-gray-500">${ele.gender}</span> / <span class="text-gray-500">${ele.category}</span>
        <h3 class="text-gray-500">Brand: ${ele.brand}</h3>

        <div class="variant-picker mt-3 mb-2 space-y-2">
          <div class="flex flex-wrap items-center gap-1.5 color-options"></div>
          <div class="flex flex-wrap items-center gap-1.5 size-options"></div>
        </div>

        <div class="allBtn">
          <button class="custom-btn w-full bg-blue-700 text-white rounded hover:bg-blue-800" onclick="checkDetails(this)">
            Check Details
          </button>

          <button class="btn custom-btn add-cart-btn" onclick="addToCart('Name: ${ele.name} / Product-Code: ${ele.product_code}', ${ele.price.discount_price})">
            Add to Cart
          </button>

          <button class="btn custom-btn confirm-order-btn" onclick="confirmOrder('Name: ${ele.name} / Product-Code: ${ele.product_code}', ${ele.price.discount_price})">
            Confirm Order
          </button>

          <button class="tryon-btn custom-btn w-full bg-purple-700 text-white rounded hover:bg-purple-800" 
            onclick="openTryOnModal('${ele.name}', '${ele.image}', '${ele.product_code}', ${ele.price.discount_price})">
            ✨ Try Now
          </button>

          <button class="whatsapp-btn w-full bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800"
            data-title="${ele.name}" data-price="৳${ele.price.discount_price}" data-size="${ele.available_sizes}">
            WhatsApp-এ মেসেজ করুন
          </button>
        </div>
      </div>`;
    })
    .join("")}`;

  initCardVariants();
}

function confirmOrder(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  window.location.href = "cart.html";
}

function checkDetails(e) {
  let box = e.parentElement.parentElement.previousElementSibling;
  box.style.display = "flex";
  let xMark = box.children[0];
  if (xMark) {
    xMark.addEventListener("click", () => {
      box.style.display = "none";
    });
  }
}

// যদি প্রোডাক্ট সেকশন থাকে তবে লোড করো
productList();

// ===============================
// 📱 মোবাইল মেনু (সব পেজে কাজ করবে)
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".fa-bars-staggered");
  const closeBtn = document.querySelector(".fa-xmark");
  const mobileMenu = document.querySelector(".mobileMenu");

  if (menuBtn && closeBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.style.right = "0";
      menuBtn.style.display = "none";
      closeBtn.style.display = "block";
    });

    closeBtn.addEventListener("click", () => {
      mobileMenu.style.right = "-100%";
      closeBtn.style.display = "none";
      menuBtn.style.display = "block";
    });
  }

  // ===============================
  // 🔝 Scroll to Top Button
  // ===============================
  const scrollTopBtn = document.querySelector(".scrTop");
  if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 200) {
        scrollTopBtn.style.display = "block";
      } else {
        scrollTopBtn.style.display = "none";
      }
    });

    scrollTopBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const scrollInterval = setInterval(() => {
        window.scrollBy(0, -50);
        if (window.scrollY <= 0) {
          clearInterval(scrollInterval);
        }
      }, 10);
    });
  }

  // ===============================
  // 📰 Text Scroller Hover Pause
  // ===============================
  const scroller = document.querySelector(".text-scroller p");
  if (scroller) {
    scroller.addEventListener("mouseenter", () => {
      scroller.style.animationPlayState = "paused";
    });
    scroller.addEventListener("mouseleave", () => {
      scroller.style.animationPlayState = "running";
    });
  }
});

// ?Search Filter
function filterProducts(query) {
  const productCards = document.querySelectorAll(".product-card");
  const noResultsMessage = document.getElementById("noResultsMessage");
  const normalizedQuery = query.toLowerCase().trim();

  let productsFound = false;

  productCards.forEach((card) => {
    const cardText = card.textContent.toLowerCase();
    console.log(cardText);

    if (cardText.includes(normalizedQuery) || normalizedQuery === "") {
      card.style.display = "block";
      productsFound = true;
    } else {
      card.style.display = "none";
    }
  });

  if (!productsFound && normalizedQuery !== "") {
    noResultsMessage.style.display = "block";
  } else {
    noResultsMessage.style.display = "none";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("productSearchInput");
  const searchButton = document.getElementById("productSearchButton");

  if (searchButton) {
    searchButton.addEventListener("click", () => {
      filterProducts(searchInput.value);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      filterProducts(searchInput.value);
    });

    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        filterProducts(searchInput.value);
      }
    });
  }

  const urlParams = new URLSearchParams(window.location.search);
  const initialQuery = urlParams.get("search");

  if (initialQuery) {
    searchInput.value = initialQuery;
    filterProducts(initialQuery);
  } else {
    filterProducts("");
  }
});

// ===============================
// 🛍️ Year Upgradation
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("copy-year");
  const startYear = 2025;
  const currentYear = new Date().getFullYear();

  if (yearEl) {
    yearEl.textContent =
      currentYear > startYear ? `${startYear}–${currentYear}` : `${currentYear}`;
  }

  // Footer-এ সরাসরি "2025" লেখা থাকলে সেটি প্রতিস্থাপনের ফলব্যাক
  const footer = document.querySelector("footer p");
  if (!yearEl && footer) {
    footer.innerHTML = footer.innerHTML.replace(/\b2025\b/g, currentYear);
  }
});
