(() => {
  "use strict";

  const categoryDialog = document.getElementById("categoryDialog");
  const categoryForm = document.getElementById("categoryRequestForm");
  const categoryStatus = document.getElementById("categoryFormStatus");
  let categoryTrigger = null;

  document.querySelectorAll("[data-preset]").forEach((button) => {
    button.addEventListener("click", () => {
      categoryTrigger = button;
      document.getElementById("selectedCategory").textContent = button.dataset.category;
      categoryStatus.textContent = "";
      categoryDialog.showModal();
      document.body.classList.add("dialog-open");
      document.getElementById("categoryNameInput").focus({ preventScroll: true });
    });
  });

  categoryDialog.querySelector("[data-close-dialog]").addEventListener("click", () => {
    categoryDialog.close();
  });

  categoryDialog.addEventListener("click", (event) => {
    if (event.target !== categoryDialog) return;

    const rect = categoryDialog.getBoundingClientRect();
    const isInside = event.clientX >= rect.left && event.clientX <= rect.right
      && event.clientY >= rect.top && event.clientY <= rect.bottom;

    if (!isInside) categoryDialog.close();
  });

  categoryDialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
    categoryTrigger?.focus({ preventScroll: true });
  });

  const successMessage = "Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.";

  function simulateRequest(form, status) {
    const submitButton = form.querySelector(".form-submit");
    const submitLabel = submitButton.querySelector("span");

    if (submitButton.disabled) return;

    submitButton.disabled = true;
    submitButton.setAttribute("aria-busy", "true");
    submitLabel.textContent = "Отправляем…";
    status.classList.remove("is-success");
    status.textContent = "";

    window.setTimeout(() => {
      form.reset();
      status.classList.add("is-success");
      status.textContent = successMessage;
      submitButton.disabled = false;
      submitButton.removeAttribute("aria-busy");
      submitLabel.textContent = "Отправить заявку";
    }, 800);
  }

  categoryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    simulateRequest(categoryForm, categoryStatus);
  });

  const requestForm = document.getElementById("requestForm");
  const requestStatus = document.getElementById("formStatus");

  requestForm.addEventListener("submit", (event) => {
    event.preventDefault();
    simulateRequest(requestForm, requestStatus);
  });

  document.getElementById("currentYear").textContent = String(new Date().getFullYear());
})();
