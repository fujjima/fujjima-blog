// 記事本文の入力欄（CodeMirror 6）
//
// 元の textarea は非表示にしてフォーム送信用に残し、編集のたびに値を同期する。

import { EditorState } from '@codemirror/state'
import { EditorView, keymap } from '@codemirror/view'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { defaultHighlightStyle, syntaxHighlighting } from '@codemirror/language'
import { search, searchKeymap } from '@codemirror/search'
import { markdown, markdownLanguage } from '@codemirror/lang-markdown'

const EDITOR_ID = 'admin-article-editor'

// 1: 行頭の空白、2: リストの記号（"- " や "1. "）
const LIST_ITEM_PATTERN = /^( *)((?:[-*+]|\d+[.)]) )/

const parseListItem = (text) => {
  const match = text.match(LIST_ITEM_PATTERN)
  if (!match) return null
  return { indent: match[1].length, contentOffset: match[0].length }
}

// 指定行より上にあり、同じリストに属する項目のうち、条件に合う直近のものを返す
const findPreviousItem = (state, line, condition) => {
  for (let n = line.number - 1; n >= 1; n--) {
    const { text } = state.doc.line(n)
    const item = parseListItem(text)
    if (item && condition(item)) return item
    // インデントのない通常の行が来たらリストの外
    if (!item && /^\S/.test(text)) return null
  }
  return null
}

const selectedLines = (state) => {
  const { from, to } = state.selection.main
  const lines = []
  for (let n = state.doc.lineAt(from).number; n <= state.doc.lines; n++) {
    const line = state.doc.line(n)
    if (line.from > to || (lines.length > 0 && line.from === to)) break
    lines.push(line)
  }
  return lines
}

// Tab: 直前の項目の子になる位置まで字下げする
// NOTE: "1. " の子は 3 文字以上の字下げが必要なため、固定幅の字下げでは階層が下がらない
// リスト以外の行では false を返し、通常の字下げ（indentWithTab）に任せる
const nestListItem = ({ state, dispatch }) => {
  const lines = selectedLines(state)
  const current = parseListItem(lines[0].text)
  if (!current) return false

  const previous = findPreviousItem(state, lines[0], (item) => item.indent <= current.indent)
  const width = previous ? previous.contentOffset - current.indent : 0
  if (width <= 0) return false

  const changes = lines
    .filter((line) => line.text.trim() !== '')
    .map((line) => ({ from: line.from, insert: ' '.repeat(width) }))
  dispatch(state.update({ changes, userEvent: 'input.indent', scrollIntoView: true }))
  return true
}

// Shift+Tab: 親の項目と同じ位置まで字下げを戻す
const unnestListItem = ({ state, dispatch }) => {
  const lines = selectedLines(state)
  const current = parseListItem(lines[0].text)
  if (!current || current.indent === 0) return false

  const parent = findPreviousItem(state, lines[0], (item) => item.indent < current.indent)
  const width = current.indent - (parent ? parent.indent : 0)

  const changes = lines.map((line) => {
    const leading = line.text.match(/^ */)[0].length
    return { from: line.from, to: line.from + Math.min(leading, width) }
  })
  dispatch(state.update({ changes, userEvent: 'delete.dedent', scrollIntoView: true }))
  return true
}

const hasFiles = (event) => Array.from(event.dataTransfer?.types || []).includes('Files')

// textarea:    置き換え対象の textarea
// onChange:    本文が変わったとき（textarea への同期後）に呼ばれる
// onDropFiles: ファイルがドロップされたときに File の配列を渡して呼ばれる
export const createEditor = ({ textarea, onChange, onDropFiles }) => {
  const parent = document.createElement('div')
  parent.id = EDITOR_ID
  textarea.before(parent)
  textarea.style.display = 'none'

  return new EditorView({
    parent,
    state: EditorState.create({
      doc: textarea.value,
      extensions: [
        history(),
        search({ top: true }),
        markdown({ base: markdownLanguage }),
        syntaxHighlighting(defaultHighlightStyle),
        EditorView.lineWrapping,
        EditorView.contentAttributes.of({ 'aria-label': '本文' }),
        // NOTE: キーボードで入力欄の外へ出るときは Esc の後に Tab を押す（CodeMirror の標準動作）
        keymap.of([
          { key: 'Tab', run: nestListItem, shift: unnestListItem },
          indentWithTab,
          ...searchKeymap,
          ...historyKeymap,
          ...defaultKeymap,
        ]),
        EditorView.updateListener.of((update) => {
          if (!update.docChanged) return
          textarea.value = update.state.doc.toString()
          onChange()
        }),
        // ファイル以外（選択した文字列の移動など）は CodeMirror の標準動作に任せる
        EditorView.domEventHandlers({
          dragover: (event) => {
            if (!hasFiles(event)) return false
            event.preventDefault()
            return true
          },
          drop: (event) => {
            if (!hasFiles(event)) return false
            event.preventDefault()
            onDropFiles(Array.from(event.dataTransfer.files))
            return true
          },
        }),
      ],
    }),
  })
}

// カーソル位置にテキストを挿入する
export const insertText = (view, text) => {
  const pos = view.state.selection.main.head
  view.dispatch({
    changes: { from: pos, insert: text },
    selection: { anchor: pos + text.length },
    userEvent: 'input',
    scrollIntoView: true,
  })
  view.focus()
}
