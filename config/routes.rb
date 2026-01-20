require 'sidekiq/web'

Rails.application.routes.draw do
  devise_for :users
  root "rooms#index"

  resources :rooms, only: [:index, :show, :create] do
    resources :messages, only: :create
  end

  mount Sidekiq::Web => '/sidekiq'
end
