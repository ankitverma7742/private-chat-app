class MessagesController < ApplicationController
  before_action :authenticate_user!

  def create
    room = Room.find(params[:room_id])

    message = room.messages.create!(
      body: params[:message][:body],
      user: current_user
    )

    redirect_to room
  end
end
