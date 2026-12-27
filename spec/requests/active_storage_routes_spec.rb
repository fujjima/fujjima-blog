require 'rails_helper'

RSpec.describe 'Active Storage のルーティング', type: :request do
  it 'ダイレクトアップロードの URL が無効になっていること' do
    post '/rails/active_storage/direct_uploads', params: {
      blob: { filename: 'test.png', byte_size: 1, checksum: 'dummy', content_type: 'image/png' }
    }

    expect(response).to have_http_status(:not_found)
    expect(ActiveStorage::Blob.count).to eq 0
  end
end
