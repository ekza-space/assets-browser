(() => {
  const labels = {
    en: ['Explore integrations', 'Tested in Mirror', 'OMOBA client', 'OMOBA approved'],
    zh: ['查看项目集成', 'Mirror 测试通过', 'OMOBA 客户端内置', 'OMOBA 已批准'],
    ru: ['Интеграции', 'Проверено в Mirror', 'В клиенте OMOBA', 'Одобрено для OMOBA']
  }
  const [title, tested, client, approved] = labels[document.querySelector('#language')?.value] || labels.en
  const avatars = window.ekzaGallery
  if (!avatars) return
  const link = document.createElement('a')
  link.href = './integrations/index.html'
  link.style.cssText = 'display:flex;align-items:center;flex-wrap:wrap;gap:6px 14px;border:1px solid #414e31;border-radius:12px;padding:13px 15px;background:#20271d;color:#eff5e8;font-size:13px;margin:0 0 18px;text-decoration:none'
  const label = document.createElement('strong')
  label.style.cssText = 'color:#c7f369;margin-right:auto'
  label.textContent = title
  link.append(label, 'Swift SDK · ' + avatars.length + '   /   OMOBA · ' + avatars.filter(a => a.omoba).length + '  ↗')
  document.querySelector('.library-heading')?.after(link)
  const details = document.querySelector('#details')
  if (!details) return
  function update() {
    if (details.querySelector('.project-support')) return
    const key = details.querySelector('[data-like]')?.dataset.like
    const row = avatars.find(a => a.key === key)
    if (!row) return
    const a = document.createElement('a')
    a.className = 'project-support'
    a.style.cssText = 'display:block;margin:10px 0;font-size:12px;color:#c7f369'
    a.href = link.href + '#' + encodeURIComponent(row.id)
    a.textContent = [tested, row.omoba && (row.omoba === 'approved' ? approved : client)].filter(Boolean).join(' · ') + ' ↗'
    details.querySelector('.author-line')?.after(a)
  }
  new MutationObserver(update).observe(details, {childList:true})
  update()
})()
