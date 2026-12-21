document.querySelectorAll('.hamburger').forEach(a=>a.onclick=e=>{
  e.preventDefault()
  document.body.classList.toggle('nav-open')
})
document.querySelectorAll('.wsite-menu-wrap').forEach(menu=>{
  menu.parentElement.classList.add('has-submenu')
  if(menu.closest('.desktop-nav')) return
  const toggle=document.createElement('span')
  toggle.className='icon-caret'
  toggle.onclick=()=>menu.classList.toggle('open')
  menu.before(toggle)
})
document.querySelectorAll('.slides').forEach(show=>{
  const image=show.querySelector('.stage img')
  const buttons=show.querySelectorAll('.thumbs button')
  let current=0
  function select(index){
    buttons[current].removeAttribute('aria-current')
    current=(index+buttons.length)%buttons.length
    const next=buttons[current]
    next.setAttribute('aria-current','true')
    image.src=next.firstChild.src
    next.parentElement.scrollLeft=next.offsetLeft-buttons[0].offsetLeft-next.parentElement.clientWidth/2+27
  }
  buttons.forEach((button,i)=>button.onclick=()=>select(i))
  show.querySelectorAll('.stage button').forEach((button,i)=>button.onclick=()=>select(current+(i?1:-1)))
  select(0)
})
const links=[...document.querySelectorAll('a[rel^="lightbox"]')]
if (links.length) {
  const dialog=document.createElement('dialog')
  dialog.innerHTML='<div class="stage"><img alt=""><button aria-label="Previous">‹</button><button aria-label="Next">›</button></div><button aria-label="Close">×</button><div></div>'
  document.body.append(dialog)
  let current=0
  function display(i){
    current=(i+links.length)%links.length
    dialog.querySelector('img').src=links[current].href
    dialog.lastChild.textContent=links[current].title
  }
  links.forEach((a,i)=>a.onclick=e=>{e.preventDefault();display(i);dialog.showModal()})
  dialog.querySelectorAll('.stage button').forEach((btn,i)=>btn.onclick=()=>display(current+(i?1:-1)))
  dialog.querySelector('button[aria-label="Close"]').onclick=()=>dialog.close()
  dialog.onkeydown=e=>{
    if(e.key==='ArrowLeft')display(current-1)
    if(e.key==='ArrowRight')display(current+1)
  }
}
