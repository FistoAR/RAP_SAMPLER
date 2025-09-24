// Section 1
const itemsHeight1 = document.querySelector(".container1__right").clientHeight;
const items1 = gsap.utils.toArray(".container1__item");



gsap.to(".container1__right", {
  y: -itemsHeight1 + 400,
  ease: "none",
  scrollTrigger: {
    trigger: ".container1",
    start: "top top",
    end: () => "+=" + (itemsHeight1 - 300),
    scrub: 1,
    pin: true,
    pinSpacing: true,
    // snap: {
    //   snapTo: 1 / (items1.length - 1),
    //   duration: 0.2,
    //   delay: 0,
    // },
  },
});

items1.forEach((item) => {
  gsap.from(item, {
    scrollTrigger: {
      trigger: item,
      start: "top 50%",
      end: "bottom 50%",
      toggleClass: "active",
    },
  });
});

// Section 2
const itemsHeight2 = document.querySelector(".container2__inner").clientHeight;
const items2 = gsap.utils.toArray(".container2__item");

gsap.to(".container2__inner", {
  y: -itemsHeight2 + 400,
  ease: "none",
  scrollTrigger: {
    trigger: ".container2",
    start: "top top",
    end: () => "+=" + (itemsHeight2 - 300),
    scrub: 1,
    pin: true,
    pinSpacing: true,
    // snap: {
    //   snapTo: 1 / (items2.length - 1),
    //   duration: 0.2,
    //   delay: 0,
    // },
  },
});

items2.forEach((item) => {
  gsap.from(item, {
    scrollTrigger: {
      trigger: item,
      start: "top 50%",
      end: "bottom 50%",
      toggleClass: "active",
    },
  });
});

const buttons = document.querySelectorAll(".faq-button");
const image = document.getElementById("faq-image");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    // Update image
    const imgSrc = button.getAttribute("data-image");
    image.src = imgSrc;

    // Remove 'active' class from all buttons
    buttons.forEach((btn) => btn.classList.remove("active"));

    // Add 'active' to clicked button
    button.classList.add("active");
  });
});

// faq section
class RapEngFAQManager {
  constructor() {
    this.faqItems = document.querySelectorAll(".rapeng-faq-item");
    this.initializeEventListeners();
  }

  initializeEventListeners() {
    this.faqItems.forEach((item) => {
      const header = item.querySelector(".rapeng-faq-header");
      header.addEventListener("click", () => this.toggleFAQItem(item));
    });
  }

  toggleFAQItem(clickedItem) {
    const isExpanded = clickedItem.classList.contains("rapeng-expanded");

    if (isExpanded) {
      this.collapseFAQItem(clickedItem);
    } else {
      // Close other items in the same panel
      const parentPanel = clickedItem.closest(
        ".rapeng-left-panel, .rapeng-right-panel"
      );
      const siblingItems = parentPanel.querySelectorAll(".rapeng-faq-item");

      siblingItems.forEach((item) => {
        if (item !== clickedItem) {
          this.collapseFAQItem(item);
        }
      });

      this.expandFAQItem(clickedItem);
    }
  }

  expandFAQItem(item) {
    item.classList.add("rapeng-expanded");
    const answerContainer = item.querySelector(".rapeng-answer-container");
    const answerContent = item.querySelector(".rapeng-answer-content");

    // Calculate the height needed
    const contentHeight = answerContent.scrollHeight;
    answerContainer.style.maxHeight = `${contentHeight + 24}px`; // Add padding
  }

  collapseFAQItem(item) {
    item.classList.remove("rapeng-expanded");
    const answerContainer = item.querySelector(".rapeng-answer-container");
    answerContainer.style.maxHeight = "0px";
  }
}

// Initialize the FAQ manager when the page loads
document.addEventListener("DOMContentLoaded", () => {
  new RapEngFAQManager();
});

// Add some interactive hover effects
document.addEventListener("DOMContentLoaded", () => {
  const faqHeaders = document.querySelectorAll(".rapeng-faq-header");

  faqHeaders.forEach((header) => {
    header.addEventListener("mouseenter", function () {
      this.style.transform = "translateX(4px)";
    });

    header.addEventListener("mouseleave", function () {
      this.style.transform = "translateX(0)";
    });
  });
});


document.addEventListener("DOMContentLoaded", ()=>{
  document.getElementById("globalPreloader").style.display = 'none';
});
