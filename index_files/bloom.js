(()=>{
const el=id=>document.getElementById(id), reader=el('reader')
let page=1
function show(n){
page=Math.max(1,Math.min(50,n))
el('bPage').src='bloom/'+page+'.webp'
el('bPage').alt='Years in Bloom, page '+page
el('bNum').value=page+' / 50'
el('bPrev').disabled=page===1
el('bNext').disabled=page===50
el('bPage').classList.remove('zoom')
el('bViewport').scrollTo(0,0)
}
function openBook(n){show(n);reader.showModal()}
document.querySelector('.bBook').onclick=()=>openBook(1)
document.querySelector('.bSpread').onclick=()=>openBook(27)
el('bRead').onclick=()=>openBook(4)
el('bClose').onclick=()=>reader.close()
el('vn').onclick=()=>show(1)
el('en').onclick=()=>show(25)
el('bPrev').onclick=()=>show(page-1)
el('bNext').onclick=()=>show(page+1)
el('bPage').onclick=()=>el('bPage').classList.toggle('zoom')
reader.onkeydown=e=>{if(e.key==='ArrowLeft')show(page-1);if(e.key==='ArrowRight')show(page+1)}
el('bVideo').onclick=()=>{
const frame=document.createElement('iframe')
frame.title='Years in Bloom — Hờ Mỵ interview'
frame.allow='autoplay; fullscreen; picture-in-picture'
frame.src='https://www.facebook.com/plugins/video.php?href='+encodeURIComponent('https://www.facebook.com/reel/1499589911291454/')+'&show_text=false&autoplay=true&width=560'
el('bVideo').replaceWith(frame)
}
})()
