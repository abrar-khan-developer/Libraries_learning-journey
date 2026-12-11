const form = document.getElementById("paymentForm");
const message = document.getElementById("message");
const paymentNotice = document.getElementById("paymentNotice");
const noticeToggle = document.getElementById("noticeToggle");

noticeToggle.addEventListener("click", function () {
  const isExpanded = paymentNotice.classList.toggle("expanded");
  noticeToggle.textContent = isExpanded ? "Less" : "More";
  noticeToggle.setAttribute("aria-expanded", String(isExpanded));
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!form.reportValidity()) return;

  message.textContent =
    "Demo successful: your form is valid, but no payment was taken and no data was sent or stored. Connect an approved payment gateway to accept real payments.";
  message.classList.add("show");
});
