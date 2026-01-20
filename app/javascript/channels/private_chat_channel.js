import consumer from "./consumer"

const messages = document.getElementById("messages")

if (messages) {
  const roomId = messages.dataset.roomId

  consumer.subscriptions.create(
    { channel: "PrivateChatChannel", room_id: roomId },
    {
      received(data) {
        messages.insertAdjacentHTML("beforeend", data.html)
        messages.scrollTop = messages.scrollHeight
      }
    }
  )
}
