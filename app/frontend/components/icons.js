// Font Awesome のアイコン。%i.fas.fa-xxx のようなタグを SVG に置き換える
// NOTE: 全アイコンを読み込むとサイズが大きいため、使うものだけを登録する。
//       ビューで新しいアイコンを使うときは、ここにも追加する（未登録のものは表示されない）

import { library, dom } from '@fortawesome/fontawesome-svg-core'
import {
  faBars,
  faEdit,
  faExpandArrowsAlt,
  faMoon,
  faSun,
  faTags,
  faTrash,
  faUser,
} from '@fortawesome/free-solid-svg-icons'
import { faFile, faFolder } from '@fortawesome/free-regular-svg-icons'

library.add(
  faBars,
  faEdit,
  faExpandArrowsAlt,
  faMoon,
  faSun,
  faTags,
  faTrash,
  faUser,
  faFile,
  faFolder,
)

// 後から追加された要素（記事一覧のソート結果など）も置き換える
dom.watch()
