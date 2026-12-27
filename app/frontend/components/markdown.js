// markdown を HTML に変換する
// 公開画面と管理画面のプレビューで表示を揃えるため、変換処理はここに集約する

import { Marked } from 'marked'
import { markedHighlight } from 'marked-highlight'
import { gfmHeadingId } from 'marked-gfm-heading-id'
import hljs from 'highlight.js/lib/common'
import 'highlight.js/styles/srcery.css'

const marked = new Marked(
  { breaks: true },
  markedHighlight({
    langPrefix: '',
    highlight: (code, lang) => hljs.highlightAuto(code, [lang]).value,
  }),
  gfmHeadingId(),
)

export const renderMarkdown = (text) => marked.parse(text)
