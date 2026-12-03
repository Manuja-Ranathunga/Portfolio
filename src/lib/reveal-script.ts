/**
 * Fades elements marked `.reveal` up into place the first time they scroll
 * into view. Grids reveal their items one after another.
 *
 * It runs as an inline script in <head>, before the page is drawn, so content
 * never flashes in and out. It hides `.reveal` elements only after it has
 * started, so without JavaScript (or with reduced motion) everything is simply
 * visible. Elements added later (client-side navigation, the project filter)
 * are picked up by the MutationObserver. Animations use the Web Animations API,
 * so the elements' attributes never change and React hydration is unaffected.
 */
export const revealScript = `(function(){
if(!("IntersectionObserver" in window)||!Element.prototype.animate||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var hide=document.createElement("style");
hide.textContent=".reveal{opacity:0;transform:translateY(16px)}";
document.head.appendChild(hide);
var io=new IntersectionObserver(function(entries){
var n=0;
for(var i=0;i<entries.length;i++){
var e=entries[i];
if(!e.isIntersecting)continue;
io.unobserve(e.target);
e.target.animate([{opacity:0,transform:"translateY(16px)"},{opacity:1,transform:"none"}],{duration:700,delay:Math.min(n++,5)*70,easing:"cubic-bezier(0.22,1,0.36,1)",fill:"both"});
}
},{rootMargin:"0px 0px -8% 0px"});
function scan(node){
if(node.nodeType!==1)return;
if(node.classList.contains("reveal"))io.observe(node);
var list=node.getElementsByClassName("reveal");
for(var i=0;i<list.length;i++)io.observe(list[i]);
}
new MutationObserver(function(records){
for(var i=0;i<records.length;i++){var added=records[i].addedNodes;for(var j=0;j<added.length;j++)scan(added[j]);}
}).observe(document.documentElement,{childList:true,subtree:true});
})()`;
