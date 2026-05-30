// ------------------------------
// Mobile Sidebar Toggle
// ------------------------------

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });
}

// ------------------------------
// Toast Notification
// ------------------------------

const toast = document.createElement("div");
toast.className = "toast";
document.body.appendChild(toast);

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// ------------------------------
// Modal Creation
// ------------------------------

const modalOverlay = document.createElement("div");
modalOverlay.className = "modal-overlay";

modalOverlay.innerHTML = `
  <div class="report-modal">
    <h2>AI Monthly Review Report</h2>
    <p>
      ReviewPulse AI analyzed 12,480 reviews from Amazon, Flipkart,
      Shopify, Myntra, Google and Website.
    </p>

    <div class="report-list">
      <ul>
        <li><strong>Total Reviews:</strong> 12,480 this month.</li>
        <li><strong>Positive Reviews:</strong> 7,890 reviews, 63.2% sentiment.</li>
        <li><strong>Weakest Platform:</strong> Flipkart with 29% negative reviews.</li>
        <li><strong>Top Complaint:</strong> Packaging leakage for Aloe Glow Face Serum.</li>
        <li><strong>Urgent Action:</strong> Reply to 126 high-priority reviews.</li>
        <li><strong>Growth Opportunity:</strong> Use value-for-money and comfort praise in marketing.</li>
      </ul>
    </div>

    <div class="modal-actions">
      <button class="secondary-btn" id="closeReportModal">Close</button>
      <button class="primary-btn" id="downloadReportFromModal">Download Report</button>
    </div>
  </div>
`;

document.body.appendChild(modalOverlay);

document.addEventListener("click", (event) => {
  if (event.target.id === "closeReportModal") {
    modalOverlay.classList.remove("show");
  }

  if (event.target === modalOverlay) {
    modalOverlay.classList.remove("show");
  }

  if (event.target.id === "downloadReportFromModal") {
    downloadReport();
  }
});

// ------------------------------
// Dashboard Data
// ------------------------------

const allReviews = [
  {
    customer: "Priya Sharma",
    platform: "Amazon",
    product: "Aloe Glow Face Serum",
    rating: "1 ★",
    sentiment: "Negative",
    issue: "Bottle leaked inside package",
    status: "New"
  },
  {
    customer: "Rohan Mehta",
    platform: "Flipkart",
    product: "Running Shoes",
    rating: "2 ★",
    sentiment: "Negative",
    issue: "Delivery delayed by 6 days",
    status: "Pending"
  },
  {
    customer: "Ananya Rao",
    platform: "Myntra",
    product: "FlexFit Cotton T-Shirt",
    rating: "4 ★",
    sentiment: "Positive",
    issue: "Comfortable fabric",
    status: "Reviewed"
  },
  {
    customer: "Karthik Nair",
    platform: "Website",
    product: "Running Shoes",
    rating: "5 ★",
    sentiment: "Positive",
    issue: "Good quality for price",
    status: "Reviewed"
  },
  {
    customer: "Sneha Kulkarni",
    platform: "Google",
    product: "Refund Support",
    rating: "3 ★",
    sentiment: "Neutral",
    issue: "Slow refund response",
    status: "Open"
  },
  {
    customer: "Arjun Patel",
    platform: "Amazon",
    product: "SoundBeat Wireless Earbuds",
    rating: "1 ★",
    sentiment: "Negative",
    issue: "Left earbud stopped working",
    status: "Pending"
  },
  {
    customer: "Neha Gupta",
    platform: "Shopify",
    product: "Aloe Glow Face Serum",
    rating: "5 ★",
    sentiment: "Positive",
    issue: "Gentle on skin",
    status: "Reviewed"
  },
  {
    customer: "Mohammed Ayaan",
    platform: "Flipkart",
    product: "FlexFit Cotton T-Shirt",
    rating: "2 ★",
    sentiment: "Negative",
    issue: "Size smaller than expected",
    status: "Pending"
  },
  {
    customer: "Kavya Reddy",
    platform: "Myntra",
    product: "FlexFit Cotton T-Shirt",
    rating: "5 ★",
    sentiment: "Positive",
    issue: "Loved the fit and color",
    status: "Reviewed"
  },
  {
    customer: "Vishal Singh",
    platform: "Website",
    product: "Travel Backpack",
    rating: "4 ★",
    sentiment: "Positive",
    issue: "Strong material",
    status: "Reviewed"
  }
];

const urgentReviews = [
  {
    customer: "Priya Sharma",
    platform: "Amazon",
    product: "Aloe Glow Face Serum",
    rating: "1 Star",
    issue: "Packaging leakage",
    review:
      "The serum bottle was leaking when I opened the package. Half the product was wasted.",
    reply:
      "Hi Priya, we are sorry for the inconvenience. We understand how disappointing it is to receive a leaked product. Please share your order ID so our team can arrange a replacement and investigate the packaging issue immediately."
  },
  {
    customer: "Arjun Patel",
    platform: "Amazon",
    product: "SoundBeat Wireless Earbuds",
    rating: "1 Star",
    issue: "Product defect",
    review:
      "The left earbud stopped working after only 3 days. Very disappointed.",
    reply:
      "Hi Arjun, we are sorry that your earbuds stopped working so soon. This is not the experience we want for our customers. Please share your order details and our team will help you with a replacement as quickly as possible."
  },
  {
    customer: "Sneha Kulkarni",
    platform: "Google",
    product: "Refund Support",
    rating: "2 Stars",
    issue: "Refund delay",
    review:
      "I returned the product 12 days ago but still haven’t received my refund.",
    reply:
      "Hi Sneha, we are sorry for the delay in your refund. Please share your order ID so our support team can check the status and prioritize your refund request immediately."
  },
  {
    customer: "Rohan Mehta",
    platform: "Flipkart",
    product: "Running Shoes",
    rating: "2 Stars",
    issue: "Late delivery",
    review:
      "Delivery was delayed by almost a week. I needed this for an event.",
    reply:
      "Hi Rohan, we apologize for the delayed delivery and understand the inconvenience caused. We will review this with our delivery partner and work to improve the experience. Thank you for bringing this to our attention."
  }
];

let showAllReviews = false;

// ------------------------------
// Filters
// ------------------------------

const filterSelects = document.querySelectorAll(".header-actions select");
const dateFilter = filterSelects[0];
const platformFilter = filterSelects[1];
const productFilter = filterSelects[2];

filterSelects.forEach((select) => {
  select.addEventListener("change", () => {
    renderReviewsTable();
    renderUrgentReviews();

    showToast(
      `Filter applied: ${dateFilter.value}, ${platformFilter.value}, ${productFilter.value}`
    );
  });
});

function getFilteredReviews() {
  return allReviews.filter((review) => {
    const platformMatch =
      platformFilter.value === "All Platforms" ||
      review.platform === platformFilter.value;

    const productMatch =
      productFilter.value === "All Products" ||
      review.product === productFilter.value;

    return platformMatch && productMatch;
  });
}

// ------------------------------
// Recent Reviews Table
// ------------------------------

const reviewsTableBody = document.getElementById("reviewsTableBody");

function renderReviewsTable() {
  const filteredReviews = getFilteredReviews();
  const reviewsToShow = showAllReviews
    ? filteredReviews
    : filteredReviews.slice(0, 6);

  reviewsTableBody.innerHTML = "";

  if (reviewsToShow.length === 0) {
    reviewsTableBody.innerHTML = `
      <tr>
        <td colspan="7" class="empty-state">
          No reviews found for the selected filters.
        </td>
      </tr>
    `;
    return;
  }

  reviewsToShow.forEach((review) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td><strong>${review.customer}</strong></td>
      <td>${review.platform}</td>
      <td>${review.product}</td>
      <td>${review.rating}</td>
      <td>
        <span class="sentiment ${review.sentiment.toLowerCase()}">
          ${review.sentiment}
        </span>
      </td>
      <td>${review.issue}</td>
      <td><span class="status-pill">${review.status}</span></td>
    `;

    reviewsTableBody.appendChild(row);
  });
}

renderReviewsTable();

// ------------------------------
// Urgent Reviews
// ------------------------------

const urgentList = document.getElementById("urgentList");
const selectedReviewText = document.getElementById("selectedReviewText");
const suggestedReplyText = document.getElementById("suggestedReplyText");

function getFilteredUrgentReviews() {
  return urgentReviews.filter((review) => {
    const platformMatch =
      platformFilter.value === "All Platforms" ||
      review.platform === platformFilter.value;

    const productMatch =
      productFilter.value === "All Products" ||
      review.product === productFilter.value;

    return platformMatch && productMatch;
  });
}

function renderUrgentReviews() {
  const filteredUrgentReviews = getFilteredUrgentReviews();

  urgentList.innerHTML = "";

  if (filteredUrgentReviews.length === 0) {
    urgentList.innerHTML = `
      <div class="empty-state">
        No urgent reviews found for selected filters.
      </div>
    `;
    selectedReviewText.textContent = "No urgent review selected.";
    suggestedReplyText.textContent =
      "Choose a different platform or product filter to view AI replies.";
    return;
  }

  filteredUrgentReviews.forEach((review, index) => {
    const card = document.createElement("div");
    card.className = `urgent-card ${index === 0 ? "active" : ""}`;

    card.innerHTML = `
      <div class="urgent-card-top">
        <h4>${review.customer}</h4>
        <span class="priority">High Priority</span>
      </div>

      <div class="urgent-meta">
        ${review.platform} • ${review.product} • ${review.rating}
      </div>

      <p>“${review.review}”</p>

      <div class="urgent-meta">Issue: ${review.issue}</div>

      <div class="urgent-actions">
        <button class="small-action-btn primary generate-reply-btn">Generate Reply</button>
        <button class="small-action-btn escalate-btn">Escalate</button>
        <button class="small-action-btn danger resolve-btn">Mark Resolved</button>
      </div>
    `;

    card.addEventListener("click", () => {
      selectUrgentReview(card, review);
    });

    card.querySelector(".generate-reply-btn").addEventListener("click", (event) => {
      event.stopPropagation();
      selectUrgentReview(card, review);
      showToast("AI reply generated for selected review.");
    });

    card.querySelector(".escalate-btn").addEventListener("click", (event) => {
      event.stopPropagation();
      showToast(`${review.customer}'s review escalated to support team.`);
    });

    card.querySelector(".resolve-btn").addEventListener("click", (event) => {
      event.stopPropagation();
      card.remove();
      showToast(`${review.customer}'s review marked as resolved.`);
    });

    urgentList.appendChild(card);
  });

  selectUrgentReview(urgentList.querySelector(".urgent-card"), filteredUrgentReviews[0]);
}

function selectUrgentReview(card, review) {
  document.querySelectorAll(".urgent-card").forEach((item) => {
    item.classList.remove("active");
  });

  card.classList.add("active");
  selectedReviewText.textContent = `“${review.review}”`;
  suggestedReplyText.textContent = review.reply;
  suggestedReplyText.removeAttribute("contenteditable");
  suggestedReplyText.classList.remove("reply-editable");

  const editButton = findButtonByText("Edit Reply");
  if (editButton) editButton.textContent = "Edit Reply";
}

renderUrgentReviews();

// ------------------------------
// Button Helpers
// ------------------------------

function findButtonByText(text) {
  return [...document.querySelectorAll("button")].find(
    (button) => button.textContent.trim() === text
  );
}

// ------------------------------
// Export Report Button
// ------------------------------

function downloadReport() {
  const reportText = `
ReviewPulse AI - Monthly Review Report

Brand: Nivara Lifestyle
Total Reviews: 12,480
Positive Reviews: 7,890
Average Rating: 4.1 / 5
Urgent Reviews: 126
Pending Replies: 342

Platform Summary:
- Amazon: 4,650 reviews, 4.1 rating
- Flipkart: 3,080 reviews, 3.7 rating
- Shopify: 1,420 reviews, 4.4 rating
- Myntra: 1,260 reviews, 4.0 rating
- Google: 1,050 reviews, 3.9 rating
- Website: 1,020 reviews, 4.3 rating

Top Complaints:
1. Packaging damage / leakage
2. Late delivery
3. Size / fit mismatch
4. Product stopped working
5. Refund / replacement delay

AI Summary:
Overall sentiment is positive, but negative reviews increased due to packaging leakage, late delivery, and size mismatch. The most urgent action is to fix packaging leakage for Aloe Glow Face Serum and reply to high-priority negative reviews.
  `;

  const blob = new Blob([reportText], { type: "text/plain" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "ReviewPulse-AI-Monthly-Report.txt";
  link.click();

  URL.revokeObjectURL(url);

  showToast("Report downloaded successfully.");
}

const exportButton = [...document.querySelectorAll("button")].find(
  (button) => button.textContent.trim() === "Export Report"
);

if (exportButton) {
  exportButton.addEventListener("click", downloadReport);
}

// ------------------------------
// Generate Monthly Report Button
// ------------------------------

const generateButton = document.querySelector(".upgrade-card button");

if (generateButton) {
  generateButton.addEventListener("click", () => {
    modalOverlay.classList.add("show");
    showToast("AI monthly report generated.");
  });
}

// ------------------------------
// View All Button
// ------------------------------

const viewAllButton = findButtonByText("View All");

if (viewAllButton) {
  viewAllButton.addEventListener("click", () => {
    showAllReviews = !showAllReviews;
    renderReviewsTable();

    viewAllButton.textContent = showAllReviews ? "Show Less" : "View All";

    showToast(
      showAllReviews
        ? "Showing all recent reviews."
        : "Showing limited recent reviews."
    );
  });
}

// ------------------------------
// Edit Reply Button
// ------------------------------

const editReplyButton = findButtonByText("Edit Reply");

if (editReplyButton) {
  editReplyButton.addEventListener("click", () => {
    const isEditing = suggestedReplyText.isContentEditable;

    if (!isEditing) {
      suggestedReplyText.setAttribute("contenteditable", "true");
      suggestedReplyText.classList.add("reply-editable");
      suggestedReplyText.focus();
      editReplyButton.textContent = "Save Reply";
      showToast("You can now edit the AI reply.");
    } else {
      suggestedReplyText.removeAttribute("contenteditable");
      suggestedReplyText.classList.remove("reply-editable");
      editReplyButton.textContent = "Edit Reply";
      showToast("Reply saved in prototype.");
    }
  });
}

// ------------------------------
// Copy Reply Button
// ------------------------------

const copyReplyBtn = document.getElementById("copyReplyBtn");

if (copyReplyBtn) {
  copyReplyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(suggestedReplyText.textContent);

      copyReplyBtn.textContent = "Copied!";
      showToast("AI reply copied to clipboard.");

      setTimeout(() => {
        copyReplyBtn.textContent = "Copy Reply";
      }, 1500);
    } catch (error) {
      showToast("Copy failed. Please copy manually.");
    }
  });
}

// ------------------------------
// Sidebar Navigation
// ------------------------------

const navLinks = document.querySelectorAll(".nav-link");

const sectionMap = {
  Dashboard: ".top-header",
  Reviews: "table",
  Products: ".platform-list",
  Platforms: ".platform-list",
  Complaints: "#complaintsChart",
  "AI Insights": ".ai-summary-card",
  Alerts: ".urgent-list",
  Reports: null
};

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    navLinks.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");

    const text = link.textContent.trim().replace(/\s+/g, " ");

    if (text.includes("Reports")) {
      modalOverlay.classList.add("show");
      showToast("AI report opened.");
      return;
    }

    const key = Object.keys(sectionMap).find((item) => text.includes(item));
    const targetSelector = sectionMap[key];

    if (targetSelector) {
      const target = document.querySelector(targetSelector);
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }
    }

    if (window.innerWidth <= 820) {
      sidebar.classList.remove("open");
    }
  });
});

// ------------------------------
// Header Filter Demo Feedback
// ------------------------------

if (dateFilter) {
  dateFilter.addEventListener("change", () => {
    showToast(`Date range changed to ${dateFilter.value}.`);
  });
}

// ------------------------------
// Sentiment Analysis Chart
// ------------------------------

const sentimentCtx = document.getElementById("sentimentChart");

let sentimentChart;

if (sentimentCtx) {
  sentimentChart = new Chart(sentimentCtx, {
    type: "doughnut",
    data: {
      labels: ["Positive", "Neutral", "Negative"],
      datasets: [
        {
          data: [7890, 2210, 2380],
          backgroundColor: ["#16a34a", "#2563eb", "#dc2626"],
          borderWidth: 0,
          hoverOffset: 8
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "68%",
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            usePointStyle: true,
            padding: 20,
            font: {
              family: "Inter",
              size: 13
            }
          }
        }
      }
    }
  });
}

// ------------------------------
// Complaints Chart
// ------------------------------

const complaintsCtx = document.getElementById("complaintsChart");

if (complaintsCtx) {
  new Chart(complaintsCtx, {
    type: "bar",
    data: {
      labels: [
        "Packaging",
        "Late Delivery",
        "Size Issue",
        "Product Defect",
        "Refund Delay"
      ],
      datasets: [
        {
          label: "Mentions",
          data: [680, 540, 430, 390, 310],
          backgroundColor: [
            "#4f46e5",
            "#6366f1",
            "#818cf8",
            "#a5b4fc",
            "#c7d2fe"
          ],
          borderRadius: 10,
          borderSkipped: false
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: "y",
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          },
          ticks: {
            font: {
              family: "Inter"
            }
          }
        },
        y: {
          grid: {
            display: false
          },
          ticks: {
            font: {
              family: "Inter"
            }
          }
        }
      }
    }
  });
}

// ------------------------------
// Small Prototype Message
// ------------------------------

showToast("ReviewPulse AI dashboard loaded.");