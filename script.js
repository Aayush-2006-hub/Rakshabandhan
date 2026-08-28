const memories=[
{image:"images/memory1.jpg",title:"My favorite kind of chaos 😂❤️",message:"Life is never boring when we're together. The jokes, teasing and random moments are memories I'll always keep."},
{image:"images/memory2.jpg",title:"Too many memories, not enough photos 📸",message:"Every picture has a story. And honestly, I wouldn't trade this crazy little gang for anything."},
{image:"images/memory3.jpg",title:"Partners in crime 🫶",message:"We might argue over the smallest things, but when it really matters, we're always there for each other."},
{image:"images/memory4.jpg",title:"Miss you… jaldi aao 😂❤️",message:"Bas ab photos dekh ke kaam nahi chalega! Miss you all… jaldi aao 😂🫶 Rakhi celebration is incomplete without you!"}
];
let current=0;
const modal=document.getElementById("memoryModal"),finalModal=document.getElementById("finalModal"),image=document.getElementById("memoryImage"),title=document.getElementById("memoryTitle"),message=document.getElementById("memoryMessage"),progress=document.getElementById("progress"),prevBtn=document.getElementById("prevBtn"),nextBtn=document.getElementById("nextBtn");
function openMemories(){current=0;updateMemory();modal.classList.add("show");document.body.style.overflow="hidden"}
function closeMemories(){modal.classList.remove("show");document.body.style.overflow=""}
function closeFinal(){finalModal.classList.remove("show");document.body.style.overflow=""}
function updateMemory(){const item=memories[current];image.src=item.image;title.textContent=item.title;message.textContent=item.message;progress.textContent=`Memory ${current+1} of ${memories.length}`;prevBtn.style.visibility=current===0?"hidden":"visible";nextBtn.textContent=current===memories.length-1?"One Last Surprise ❤️":"Next Memory ✨"}
function changeMemory(direction){if(direction===1&&current===memories.length-1){closeMemories();setTimeout(()=>finalModal.classList.add("show"),250);return}current=Math.max(0,Math.min(memories.length-1,current+direction));updateMemory()}
window.addEventListener("click",e=>{if(e.target===modal)closeMemories();if(e.target===finalModal)closeFinal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeMemories();closeFinal()}if(modal.classList.contains("show")){if(e.key==="ArrowRight")changeMemory(1);if(e.key==="ArrowLeft")changeMemory(-1)}});
