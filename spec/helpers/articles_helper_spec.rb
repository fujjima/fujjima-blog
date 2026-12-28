require 'rails_helper'

RSpec.describe ArticlesHelper, type: :helper do
  describe '#extract_text_for_meta_tags' do
    it 'タグと改行を取り除くこと' do
      expect(helper.extract_text_for_meta_tags("<p>こんにちは</p>\r\n<b>世界</b>")).to eq 'こんにちは世界'
    end

    it '&nbsp; が文字列として残らないこと' do
      expect(helper.extract_text_for_meta_tags('<p>前&nbsp;後</p>')).to eq "前\u{A0}後"
    end

    it '50文字に切り詰めること' do
      expect(helper.extract_text_for_meta_tags('あ' * 60)).to eq "#{'あ' * 47}..."
    end
  end
end
