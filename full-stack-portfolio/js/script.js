/* ==========================================================================
   Full Stack Development Portfolio — Custom JavaScript
   Author: Bishnu Bahadur Karki
   Module: CET138 Full Stack Development (Assignment 1)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initScrollTopButton();
  initLibrarySearchDemo();
  initFuelCalculator();
  initExampleTabs();
  initCssComparisonDemo();
  initBootstrapFormDemo();
  initJavaScriptDemos();
  initContactForm();
});

/* ==================== 1. NAVIGATION & ACTIVE LINK HIGHLIGHTING ==================== */
function initNavigation() {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link-item");
  const sections = document.querySelectorAll("main section[id]");

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navItems.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  window.addEventListener("scroll", () => {
    let currentSectionId = "home";
    const scrollPos = window.scrollY + 130;

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentSectionId = section.id;
      }
    });

    navItems.forEach((link) => {
      const targetId = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", targetId === currentSectionId);
    });
  });
}

/* ==================== 2. SCROLL TO TOP BUTTON ==================== */
function initScrollTopButton() {
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  if (!scrollTopBtn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 360) {
      scrollTopBtn.classList.add("visible");
    } else {
      scrollTopBtn.classList.remove("visible");
    }
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ==================== 3. FOLLOW A LIBRARY SEARCH (INTERACTIVE STEPPER) ==================== */
function initLibrarySearchDemo() {
  const stepButtons = document.querySelectorAll(".step-btn");
  const stepBadge = document.getElementById("stepBadge");
  const stepTitle = document.getElementById("stepTitle");
  const stepExplanation = document.getElementById("stepExplanation");
  const stepAction = document.getElementById("stepAction");
  const stepTransfer = document.getElementById("stepTransfer");

  const stepsData = {
    "1": {
      badge: "STEP 1",
      title: "Browser",
      explanation: 'The user enters the book title "Networks" into the search box and clicks Search.',
      action: "The browser captures the form input and builds an HTTP GET request to send to the library server.",
      transfer: "HTTP Request: GET /books?search=Networks"
    },
    "2": {
      badge: "STEP 2",
      title: "Web Server",
      explanation: "The server receives the search request and checks that the search term is valid.",
      action: "Node.js parses the query string, trims whitespace, checks for empty or unsafe input, and prepares a database query.",
      transfer: 'Validated Query Parameter: searchTerm = "Networks"'
    },
    "3": {
      badge: "STEP 3",
      title: "Database",
      explanation: 'The database searches for books matching the title "Networks" and returns matching records.',
      action: "SQLite executes a SQL SELECT query on the books table and finds all matching rows.",
      transfer: "SQL Query: SELECT title, author, available FROM books WHERE title LIKE '%Networks%'"
    },
    "4": {
      badge: "STEP 4",
      title: "Web Server",
      explanation: "The server processes the database results and prepares a response.",
      action: "The backend formats the matching book records into JSON (or HTML) and attaches HTTP status code 200 OK.",
      transfer: 'HTTP 200 OK JSON: [{ "title": "Computer Networks", "available": true }]'
    },
    "5": {
      badge: "STEP 5",
      title: "Browser",
      explanation: "The browser receives the response and displays the matching books to the user.",
      action: "Frontend JavaScript reads the response data and updates the page DOM so the user sees the results immediately.",
      transfer: "Rendered UI: Book list displayed on screen with availability status."
    }
  };

  stepButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const stepKey = btn.dataset.step;
      const data = stepsData[stepKey];
      if (!data) return;

      stepButtons.forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-selected", "false");
      });

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      stepBadge.textContent = data.badge;
      stepTitle.textContent = data.title;
      stepExplanation.textContent = data.explanation;
      stepAction.textContent = data.action;
      stepTransfer.textContent = data.transfer;
    });
  });
}

/* ==================== 4. FUEL COST CALCULATOR & LOCALSTORAGE ==================== */
function initFuelCalculator() {
  const STORAGE_KEY = "bk_latest_fuel_trip";

  const distanceInput = document.getElementById("fuelDistance");
  const mileageInput = document.getElementById("fuelMileage");
  const priceInput = document.getElementById("fuelPrice");
  const resultBox = document.getElementById("fuelResultBox");
  const resultValue = document.getElementById("fuelResultValue");
  const statusMsg = document.getElementById("fuelStatusMsg");
  const requestTrace = document.getElementById("fuelRequestTrace");
  const calcView = document.getElementById("fuelCalculationView");

  const saveSampleBtn = document.getElementById("saveSampleBtn");
  const readLatestBtn = document.getElementById("readLatestBtn");
  const saveTripBtn = document.getElementById("saveTripBtn");
  const resetFuelBtn = document.getElementById("resetFuelBtn");

  function setStatus(message, type = "") {
    statusMsg.textContent = message;
    statusMsg.className = "status-banner" + (type ? ` ${type}` : "");
  }

  function calculateFuel() {
    const rawDist = distanceInput.value.trim();
    const rawMileage = mileageInput.value.trim();
    const rawPrice = priceInput.value.trim();

    if (rawDist === "" || rawMileage === "" || rawPrice === "") {
      resultBox.classList.add("error");
      resultValue.textContent = "Please fill in all three fields.";
      calcView.textContent = "Waiting for valid numeric inputs...";
      return null;
    }

    const distance = Number(rawDist);
    const mileage = Number(rawMileage);
    const price = Number(rawPrice);

    if (Number.isNaN(distance) || Number.isNaN(mileage) || Number.isNaN(price)) {
      resultBox.classList.add("error");
      resultValue.textContent = "Please enter valid numbers.";
      return null;
    }

    if (distance < 0 || price < 0) {
      resultBox.classList.add("error");
      resultValue.textContent = "Distance and price cannot be negative.";
      return null;
    }

    if (mileage <= 0) {
      resultBox.classList.add("error");
      resultValue.textContent = "Mileage must be greater than zero.";
      calcView.textContent = "Error: Cannot divide by zero or negative mileage.";
      return null;
    }

    const fuelRequired = distance / mileage;
    const totalCost = fuelRequired * price;

    resultBox.classList.remove("error");
    resultValue.textContent = `${fuelRequired.toFixed(2)} L · NPR ${totalCost.toFixed(2)}`;
    calcView.textContent =
      `Fuel Required = ${distance} / ${mileage} = ${fuelRequired.toFixed(2)} L\n` +
      `Total Cost    = ${fuelRequired.toFixed(2)} × ${price} = NPR ${totalCost.toFixed(2)}`;

    return {
      distance,
      mileage,
      price,
      fuelRequired: Number(fuelRequired.toFixed(2)),
      totalCost: Number(totalCost.toFixed(2))
    };
  }

  function saveTripToStorage(tripObj, label) {
    const payload = {
      ...tripObj,
      savedAt: new Date().toLocaleString()
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    setStatus(
      `${label} saved: ${payload.distance} km at ${payload.mileage} km/L and NPR ${payload.price}/L (${payload.fuelRequired.toFixed(2)} L · NPR ${payload.totalCost.toFixed(2)}).`,
      "success"
    );

    requestTrace.textContent =
      `ACTION : localStorage.setItem("${STORAGE_KEY}", jsonPayload)\n` +
      `TYPE   : Browser Storage (Client-side only, not a backend database)\n` +
      `PAYLOAD: ${JSON.stringify(payload, null, 2)}`;
  }

  [distanceInput, mileageInput, priceInput].forEach((input) => {
    input.addEventListener("input", calculateFuel);
  });

  saveSampleBtn.addEventListener("click", () => {
    const sample = {
      distance: 120,
      mileage: 40,
      price: 160,
      fuelRequired: 3.0,
      totalCost: 480.0
    };
    saveTripToStorage(sample, "Sample ride");
  });

  readLatestBtn.addEventListener("click", () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      setStatus("No saved trip found in browser storage yet. Click 'Save sample' or 'Save trip' first.", "error");
      requestTrace.textContent = `ACTION: localStorage.getItem("${STORAGE_KEY}") -> null`;
      return;
    }

    const data = JSON.parse(stored);
    distanceInput.value = data.distance;
    mileageInput.value = data.mileage;
    priceInput.value = data.price;
    calculateFuel();

    setStatus(
      `Loaded latest trip (${data.savedAt}): ${data.distance} km · ${data.fuelRequired.toFixed(2)} L · NPR ${data.totalCost.toFixed(2)}.`,
      "success"
    );

    requestTrace.textContent =
      `ACTION : localStorage.getItem("${STORAGE_KEY}")\n` +
      `RESULT : ${JSON.stringify(data, null, 2)}`;
  });

  saveTripBtn.addEventListener("click", () => {
    const computed = calculateFuel();
    if (!computed) {
      setStatus("Cannot save trip. Please fix the highlighted input error first.", "error");
      return;
    }
    saveTripToStorage(computed, "Custom trip");
  });

  resetFuelBtn.addEventListener("click", () => {
    distanceInput.value = 112;
    mileageInput.value = 40;
    priceInput.value = 160;
    calculateFuel();
    setStatus("Calculator reset to default values (112 km, 40 km/L, NPR 160/L).");
  });

  calculateFuel();
}

/* ==================== 5. EXAMPLES TABS ==================== */
function initExampleTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.dataset.tab;

      tabButtons.forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-selected", "false");
      });

      tabPanels.forEach((panel) => {
        panel.classList.remove("active");
      });

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      const activePanel = document.getElementById(`tab-${targetTab}`);
      if (activePanel) {
        activePanel.classList.add("active");
      }
    });
  });
}

/* ==================== 6. CSS COMPARISON DEMO (WITH vs WITHOUT CSS) ==================== */
function initCssComparisonDemo() {
  const cssWithBtn = document.getElementById("cssWithBtn");
  const cssWithoutBtn = document.getElementById("cssWithoutBtn");
  const cssDemoCard = document.getElementById("cssDemoCard");
  const cssPreviewLabel = document.getElementById("cssPreviewLabel");

  if (!cssWithBtn || !cssWithoutBtn || !cssDemoCard) return;

  cssWithBtn.addEventListener("click", () => {
    cssDemoCard.classList.remove("unstyled-mode");
    cssDemoCard.classList.add("styled-mode");
    cssPreviewLabel.textContent = "Showing: HTML with CSS";
    cssWithBtn.className = "btn-primary-custom";
    cssWithoutBtn.className = "btn-secondary-custom";
  });

  cssWithoutBtn.addEventListener("click", () => {
    cssDemoCard.classList.remove("styled-mode");
    cssDemoCard.classList.add("unstyled-mode");
    cssPreviewLabel.textContent = "Showing: HTML without CSS (raw browser look)";
    cssWithoutBtn.className = "btn-primary-custom";
    cssWithBtn.className = "btn-secondary-custom";
  });
}

/* ==================== 7. BOOTSTRAP DEMO FORM ==================== */
function initBootstrapFormDemo() {
  const form = document.getElementById("bootstrapDemoForm");
  const nameInput = document.getElementById("bsNameInput");
  const trackSelect = document.getElementById("bsTrackSelect");
  const feedback = document.getElementById("bsFormFeedback");

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const studentName = nameInput.value.trim() || "Bishnu Bahadur Karki";
    feedback.textContent = `Bootstrap Form Preview: ${studentName} selected the ${trackSelect.value} track.`;
  });
}

/* ==================== 8. JAVASCRIPT TAB (6 INTERACTIVE DEMOS) ==================== */
function initJavaScriptDemos() {
  // 1. Change Text
  const changeTextBtn = document.getElementById("jsChangeTextBtn");
  const changeTextOutput = document.getElementById("jsChangeTextOutput");
  let isTextChanged = false;

  if (changeTextBtn && changeTextOutput) {
    changeTextBtn.addEventListener("click", () => {
      isTextChanged = !isTextChanged;
      changeTextOutput.textContent = isTextChanged
        ? "Text updated dynamically by JavaScript without reloading the page!"
        : "Click the button below to update this paragraph using JavaScript.";
    });
  }

  // 2. Like and Unlike Counter (cannot go below 0)
  const likeBtn = document.getElementById("likeBtn");
  const unlikeBtn = document.getElementById("unlikeBtn");
  const likeCountValue = document.getElementById("likeCountValue");
  let likeCount = 0;

  if (likeBtn && unlikeBtn && likeCountValue) {
    likeBtn.addEventListener("click", () => {
      likeCount += 1;
      likeCountValue.textContent = String(likeCount);
    });

    unlikeBtn.addEventListener("click", () => {
      if (likeCount > 0) {
        likeCount -= 1;
        likeCountValue.textContent = String(likeCount);
      }
    });
  }

  // 3. Show and Hide Content
  const toggleContentBtn = document.getElementById("toggleContentBtn");
  const toggleContentBox = document.getElementById("toggleContentBox");

  if (toggleContentBtn && toggleContentBox) {
    toggleContentBtn.addEventListener("click", () => {
      const hidden = toggleContentBox.classList.toggle("is-hidden");
      toggleContentBtn.textContent = hidden ? "Show Content" : "Hide Content";
    });
  }

  // 4. Simple Calculator
  const calcNum1 = document.getElementById("calcNum1");
  const calcNum2 = document.getElementById("calcNum2");
  const calcOperator = document.getElementById("calcOperator");
  const calcRunBtn = document.getElementById("calcRunBtn");
  const calcResultOutput = document.getElementById("calcResultOutput");

  if (calcRunBtn) {
    calcRunBtn.addEventListener("click", () => {
      if (calcNum1.value.trim() === "" || calcNum2.value.trim() === "") {
        calcResultOutput.textContent = "Please enter both numbers.";
        calcResultOutput.className = "demo-feedback error";
        return;
      }

      const n1 = Number(calcNum1.value);
      const n2 = Number(calcNum2.value);
      const op = calcOperator.value;
      let answer;

      if (op === "+") answer = n1 + n2;
      else if (op === "-") answer = n1 - n2;
      else if (op === "*") answer = n1 * n2;
      else if (op === "/") {
        if (n2 === 0) {
          calcResultOutput.textContent = "Cannot divide by zero.";
          calcResultOutput.className = "demo-feedback error";
          return;
        }
        answer = n1 / n2;
      }

      const formatted = Number.isInteger(answer) ? answer : answer.toFixed(2);
      calcResultOutput.textContent = `Result: ${formatted}`;
      calcResultOutput.className = "demo-feedback success";
    });
  }

  // 5. Grade Calculator (0-40: D, 41-70: C, 71-80: B, 81-100: A)
  const gradeMarksInput = document.getElementById("gradeMarksInput");
  const gradeCheckBtn = document.getElementById("gradeCheckBtn");
  const gradeResultOutput = document.getElementById("gradeResultOutput");

  if (gradeCheckBtn) {
    gradeCheckBtn.addEventListener("click", () => {
      const raw = gradeMarksInput.value.trim();
      if (raw === "") {
        gradeResultOutput.textContent = "Please enter a mark between 0 and 100.";
        gradeResultOutput.className = "demo-feedback error";
        return;
      }

      const marks = Number(raw);
      if (Number.isNaN(marks) || marks < 0 || marks > 100) {
        gradeResultOutput.textContent = "Invalid mark. Enter a number from 0 to 100.";
        gradeResultOutput.className = "demo-feedback error";
        return;
      }

      let grade = "A";
      if (marks <= 40) grade = "D";
      else if (marks <= 70) grade = "C";
      else if (marks <= 80) grade = "B";

      gradeResultOutput.textContent = `Marks: ${marks} → Grade: ${grade}`;
      gradeResultOutput.className = "demo-feedback success";
    });
  }

  // 6. Mini Form Validation
  const jsMiniForm = document.getElementById("jsMiniForm");
  const jsMiniName = document.getElementById("jsMiniName");
  const jsMiniEmail = document.getElementById("jsMiniEmail");
  const jsMiniFormFeedback = document.getElementById("jsMiniFormFeedback");

  if (jsMiniForm) {
    jsMiniForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameVal = jsMiniName.value.trim();
      const emailVal = jsMiniEmail.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (nameVal.length < 2) {
        jsMiniFormFeedback.textContent = "Please enter your name (at least 2 characters).";
        jsMiniFormFeedback.className = "demo-feedback error";
        return;
      }

      if (!emailPattern.test(emailVal)) {
        jsMiniFormFeedback.textContent = "Please enter a valid email address.";
        jsMiniFormFeedback.className = "demo-feedback error";
        return;
      }

      jsMiniFormFeedback.textContent = `Validation passed! Hello, ${nameVal}.`;
      jsMiniFormFeedback.className = "demo-feedback success";
    });
  }
}

/* ==================== 9. CONTACT FORM VALIDATION ==================== */
function initContactForm() {
  const contactForm = document.getElementById("contactForm");
  const nameInput = document.getElementById("contactName");
  const emailInput = document.getElementById("contactEmail");
  const subjectInput = document.getElementById("contactSubject");
  const messageInput = document.getElementById("contactMessage");
  const feedback = document.getElementById("contactFormFeedback");

  if (!contactForm) return;

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const subjectVal = subjectInput.value.trim();
    const messageVal = messageInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nameVal.length < 2) {
      feedback.textContent = "Please enter your full name.";
      feedback.className = "form-feedback-msg error";
      return;
    }

    if (!emailPattern.test(emailVal)) {
      feedback.textContent = "Please enter a valid email address.";
      feedback.className = "form-feedback-msg error";
      return;
    }

    if (subjectVal.length < 3) {
      feedback.textContent = "Please enter a subject (at least 3 characters).";
      feedback.className = "form-feedback-msg error";
      return;
    }

    if (messageVal.length < 10) {
      feedback.textContent = "Please write a message of at least 10 characters.";
      feedback.className = "form-feedback-msg error";
      return;
    }

    feedback.textContent =
      "Form validated successfully! Note: Because this is a static frontend portfolio, no email was sent automatically. Please email chhetrinish257@gmail.com directly.";
    feedback.className = "form-feedback-msg success";
    contactForm.reset();
  });
}
