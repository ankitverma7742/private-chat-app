document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("chat-form");
  const input = document.getElementById("message-input");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    fetch(form.action, {
      method: "POST",
      headers: {
        "X-CSRF-Token": document
          .querySelector("meta[name='csrf-token']")
          .content,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: { body: input.value }
      })
    });

    input.value = "";
  });
});
