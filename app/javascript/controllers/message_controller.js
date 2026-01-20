import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  connect() {
    const currentUserId =
      document.querySelector(".chat-box").dataset.currentUserId

    this.element.querySelectorAll(".message").forEach((msg) => {
      if (msg.dataset.userId === currentUserId) {
        msg.classList.add("me")
      } else {
        msg.classList.add("them")
      }
    })
  }
}
