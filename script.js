var bg=document.getElementById('bg'),lk=document.getElementById('lk');
bg.onclick=function(){var o=lk.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
lk.addEventListener('click',function(e){if(e.target.tagName==='A'){lk.classList.remove('open');bg.setAttribute('aria-expanded',false)}});
document.getElementById('fm').addEventListener('submit',function(e){
 e.preventDefault();
 var n=document.getElementById('n'),m=document.getElementById('m');
 if(!n.value.trim()||!/^\S+@\S+\.\S+$/.test(m.value)){(n.value.trim()?m:n).focus();return}
 document.getElementById('ok').classList.add('show');this.reset();
});