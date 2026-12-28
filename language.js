const toggle = document.getElementById('toggle')
const labels = Array.from(document.querySelectorAll('[data-en]'), item => [item, item.textContent])

function setLanguage(english) {
  document.documentElement.lang = english ? 'en' : 'zh-CN'
  document.title = english ? 'Evan-Fantasque · Engineering portfolio' : 'Evan-Fantasque · 开发作品集'
  for (const [item, chinese] of labels) {
    item.textContent = english ? item.dataset.en : chinese
  }
  toggle.textContent = english ? '简体中文' : 'English'
  toggle.lang = english ? 'zh-CN' : 'en'
}

toggle.hidden = false
const isEnglish = () => new URL(location.href).searchParams.get('lang') === 'en'
toggle.addEventListener('click', () => {
  const url = new URL(location.href)
  if (isEnglish()) url.searchParams.delete('lang')
  else url.searchParams.set('lang', 'en')
  history.replaceState(null, '', url)
  setLanguage(isEnglish())
})
window.addEventListener('popstate', () => setLanguage(isEnglish()))
setLanguage(isEnglish())
