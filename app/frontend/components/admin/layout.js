// 管理画面の共通レイアウト（サイドバーの開閉、全画面表示）
// NOTE: ユーザーメニューの開閉は popover 属性で行うため、JS は不要

// Tailwind の lg と同じ幅。これ以上の画面ではサイドバーを常に表示する
const DESKTOP_QUERY = '(min-width: 64rem)'

document.addEventListener('DOMContentLoaded', () => {
  const layout = document.querySelector('[data-admin-layout]')
  if (!layout) return // ログイン画面

  // PC 幅は「表示」、それ未満は「非表示」が初期状態のため、別の属性で管理する
  layout.querySelector('[data-sidebar-toggle]').addEventListener('click', () => {
    const isDesktop = window.matchMedia(DESKTOP_QUERY).matches
    layout.toggleAttribute(isDesktop ? 'data-sidebar-collapsed' : 'data-sidebar-open')
  })

  layout.querySelector('[data-sidebar-backdrop]').addEventListener('click', () => {
    layout.removeAttribute('data-sidebar-open')
  })

  layout.querySelector('[data-fullscreen-toggle]').addEventListener('click', () => {
    if (document.fullscreenElement) {
      document.exitFullscreen()
    } else {
      document.documentElement.requestFullscreen()
    }
  })
})
