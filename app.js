const form = document.querySelector("#viewer-form");
const input = document.querySelector("#url-input");
const iframe = document.querySelector("#preview");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
  event.preventEvent();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let url;

  try {
    url = new URL(input.value.trim());
  } catch {
    message.textContent = "Enter a valid absolute URL, including https://";
    return;
  }

  if (!["http:", "https:"].includes(url.protocol)) {
    message.textContent = "Only HTTP and HTTPS URLs are allowed.";
    return;
  }

  message.textContent =
    "Loading… If the page remains blank, it may block iframe embedding.";

  iframe.src = url.href;
  iframe.hidden = false;
});

document.querySelectorAll("[data-width]").forEach((button) => {
  button.addEventListener("click", () => {
    iframe.style.width = button.dataset.width;
  });
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    form.requestSubmit();
  }
});