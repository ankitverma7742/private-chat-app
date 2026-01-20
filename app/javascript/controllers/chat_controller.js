import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static values = { currentUserId: Number }

  connect() {
    this.markMessages()
  }

  markMessages() {
    document.querySelectorAll(".message").forEach((el) => {
      const userId = el.dataset.userId
      if (parseInt(userId) === this.currentUserIdValue) {
        el.classList.add("me")
      } else {
        el.classList.add("them")
      }
    })
  }
}
