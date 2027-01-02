// markdownをhtmlに変換する
// https://qiita.com/samuraibrass/items/d40d54aa0754692d5439
import { renderMarkdown } from '@/components/markdown.js'

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.article-text').forEach((element) => {
    element.innerHTML = renderMarkdown(element.textContent);
    // ref) app/webpack/src/stylesheets/articles/index.scss
    //  .article-text
    element.style.visibility = 'visible';
  })
});
