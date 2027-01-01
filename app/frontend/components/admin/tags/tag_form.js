import Tagify from '@yaireo/tagify';
import '@yaireo/tagify/dist/tagify.css';

import '@/stylesheets/admin/tags/tags.scss';

document.addEventListener('DOMContentLoaded', () => {
  let input = document.querySelector('textarea[name=tags]')

  // タグの候補をリスト表示させたい場合、view側でdata-tagに値を設定しておく
  // NOTE: 記事の保存に失敗して再表示されたときは、data-tag がない
  let tags = JSON.parse(input.dataset.tag ?? '[]')
  let tagify = new Tagify(input, {
    originalInputValueFormat: values => values.map(item => item.value),
    whitelist: tags,
    dropdown: {
      classname: "tags-look",
      enabled: 0,
      closeOnSelect: false
    }
  });
});
