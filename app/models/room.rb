class Room < ApplicationRecord
  has_many :room_users
  has_many :users, through: :room_users
  has_many :messages, dependent: :destroy

  def self.private_room(user1, user2)
    room = joins(:room_users)
           .where(room_users: { user_id: [user1.id, user2.id] })
           .group("rooms.id")
           .having("COUNT(room_users.user_id) = 2")
           .first

    return room if room

    room = Room.create!
    room.users << user1
    room.users << user2
    room
  end
end
