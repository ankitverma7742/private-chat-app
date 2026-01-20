class MessageBroadcastJob < ApplicationJob
  queue_as :default

  def perform(message)
    message.room.users.each do |user|
      PrivateChatChannel.broadcast_to(
        user,
        message: ApplicationController.render(
          partial: "messages/message",
          locals: {
            message: message,
            mine: message.user_id == user.id
          }
        )
      )
    end
  end
end
