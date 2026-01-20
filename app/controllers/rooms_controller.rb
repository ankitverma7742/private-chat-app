class RoomsController < ApplicationController
  before_action :authenticate_user!

  def index
    @users = User.where.not(id: current_user.id)
  end

  def create
    user = User.find(params[:user_id])
    room = Room.private_room(current_user, user)
    redirect_to room
  end

  def show
    @room = Room.find(params[:id])
    redirect_to root_path unless @room.users.include?(current_user)

    @rooms = current_user.rooms
  end
end
