// markdownをhtmlに変換する
// https://qiita.com/samuraibrass/items/d40d54aa0754692d5439
import { renderMarkdown } from '@/components/markdown.js'

$(function () {
  $('.article-text').each(function (_, val) {
    var text = $(val).text();
    var html = renderMarkdown(text);
    $(val).html(html);
    // ref) app/webpack/src/stylesheets/articles/index.scss
    //  .article-text
    $(val).css('visibility', 'visible');
  })
});
