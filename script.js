const form = document.getElementById("bookingForm");
const message = document.getElementById("formMessage");
const year = document.getElementById("year");
const revealItems = document.querySelectorAll("[data-reveal]");
const tiltCards = document.querySelectorAll(".tilt-card");
const cursorGlow = document.querySelector(".cursor-glow");
const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");
const siteMenu = document.getElementById("siteMenu");
const drawerLinks = document.querySelectorAll(".drawer-link");
const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (year) {
  year.textContent = new Date().getFullYear();
}

if (form) {
  const dateInput = form.elements.date;
  const guestsInput = form.elements.guests;
  const minDate = new Date().toISOString().split("T")[0];

  dateInput.min = minDate;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      message.textContent = "Te rugam sa completezi corect toate campurile obligatorii.";
      message.className = "form-message error";
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const booking = {
      name: formData.get("name").toString().trim(),
      phone: formData.get("phone").toString().trim(),
      date: formData.get("date").toString(),
      time: formData.get("time").toString(),
      guests: Number(formData.get("guests")),
      note: formData.get("note").toString().trim(),
      createdAt: new Date().toISOString(),
    };

    const storageKey = "oasis-garden-demo-bookings";
    const currentBookings = JSON.parse(localStorage.getItem(storageKey) || "[]");
    currentBookings.push(booking);
    localStorage.setItem(storageKey, JSON.stringify(currentBookings));

    message.textContent = `Multumim, ${booking.name}! Rezervarea pentru ${booking.date} la ora ${booking.time} a fost salvata local.`;
    message.className = "form-message success";

    form.reset();
    guestsInput.value = "2";
    dateInput.min = minDate;
  });
}

if ("IntersectionObserver" in window && revealItems.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

if (cursorGlow) {
  window.addEventListener("pointermove", (event) => {
    cursorGlow.style.transform = `translate(${event.clientX - 160}px, ${event.clientY - 160}px)`;
  });
}

const openMenu = () => {
  if (!siteMenu || !menuToggle) {
    return;
  }

  document.body.classList.add("menu-open");
  siteMenu.hidden = false;
  menuToggle.setAttribute("aria-expanded", "true");
};

const closeMenu = () => {
  if (!siteMenu || !menuToggle) {
    return;
  }

  document.body.classList.remove("menu-open");
  siteMenu.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
};

if (menuToggle && siteMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = document.body.classList.contains("menu-open");
    if (isOpen) {
      closeMenu();
      return;
    }

    openMenu();
  });
}

if (menuClose) {
  menuClose.addEventListener("click", closeMenu);
}

drawerLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

if (supportsHover) {
  tiltCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}
