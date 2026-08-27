const DEFAULTS={
business:{name:"ROSIE'S LITTLE ANGELS PLAY SCHOOL",phone:"0647593024",whatsapp:"+27 647593024",location:"Etwatwa, Gauteng, South Africa",about:"A warm township play school and daycare where children can learn with confidence, make friends and enjoy every day.",logo:"",hero:""},
services:[
{name:"Full Day Daycare",price:"R1,500 / month",description:"A caring full-day routine with supervised play, rest, learning activities and family-focused care.",image:"https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=900&q=85"},
{name:"Half Day Play School",price:"R950 / month",description:"A fun morning programme with early learning, creativity, movement and social development.",image:"https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=85"},
{name:"Aftercare",price:"R850 / month",description:"A supportive after-school programme with supervised play, creative activities and quiet time.",image:"https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=900&q=85"}],
gallery:[
"https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=1000&q=85",
"https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1000&q=85",
"https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=1000&q=85",
"https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85"
]};
const KEY="rosie_static_v2";
let data=JSON.parse(localStorage.getItem(KEY)||"null")||structuredClone(DEFAULTS);
const wa="27647593024"; const $=s=>document.querySelector(s);
$("#year").textContent=new Date().getFullYear();
$("#menuBtn").onclick=()=>$("#navMenu").classList.toggle("open");
document.querySelectorAll(".nav-menu a").forEach(a=>a.onclick=()=>$("#navMenu").classList.remove("open"));

function save(){localStorage.setItem(KEY,JSON.stringify(data));}
function esc(x=""){return String(x).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function render(){
document.title=data.business.name+" | Play School & Daycare";
const b=data.business;
if(b.logo){document.querySelector(".logo").innerHTML=`<img src="${b.logo}" alt="${esc(b.name)} logo" style="max-height:52px;max-width:190px">`}
if(b.hero) $(".hero-image").style.backgroundImage=`url("${b.hero}")`;
$(".hero-content p").textContent=b.about;
$(".contact-items").innerHTML=`<a href="tel:${b.phone}"><span>☎</span><div><small>Call</small><b>${esc(b.phone)}</b></div></a><a href="https://wa.me/${wa}" target="_blank"><span>◉</span><div><small>WhatsApp</small><b>${esc(b.whatsapp)}</b></div></a><div><span>⌖</span><div><small>Location</small><b>${esc(b.location)}</b></div></div>`;
$("#servicesGrid").innerHTML=data.services.map((s,i)=>`<article class="service"><img src="${s.image}" alt="${esc(s.name)}" loading="lazy"><div class="service-body"><h3>${esc(s.name)}</h3><div class="price">${esc(s.price)}</div><p>${esc(s.description)}</p><a class="btn pink" target="_blank" href="https://wa.me/${wa}?text=${encodeURIComponent("Hello Rosie's Little Angels, I would like to enquire about "+s.name+".")}">WhatsApp enquiry</a></div></article>`).join("");
$("#galleryGrid").innerHTML=data.gallery.map((g,i)=>`<img src="${g}" alt="Rosie's Little Angels gallery photo ${i+1}" loading="lazy">`).join("");
}
function admin(){
$("#bizName").value=data.business.name;$("#bizPhone").value=data.business.phone;$("#bizWA").value=data.business.whatsapp;$("#bizLocation").value=data.business.location;$("#bizAbout").value=data.business.about;
$("#adminServices").innerHTML=data.services.map((s,i)=>`<div class="admin-service"><img src="${s.image}" alt=""><div><label>Name<input data-s="name" data-i="${i}" value="${esc(s.name)}"></label><label>Price<input data-s="price" data-i="${i}" value="${esc(s.price)}"></label><label>Description<textarea data-s="description" data-i="${i}">${esc(s.description)}</textarea></label><label>Image URL<input data-s="image" data-i="${i}" value="${esc(s.image)}"></label></div><div class="admin-actions"><button class="btn dark" onclick="updateService(${i})">Save</button><button class="btn outline" onclick="deleteService(${i})">Delete</button><label>Upload image<input type="file" accept="image/*" onchange="serviceImage(${i},this)" hidden></label></div></div>`).join("");
$("#adminGallery").innerHTML=data.gallery.map((g,i)=>`<figure><img src="${g}" alt=""><button onclick="deleteGallery(${i})">×</button></figure>`).join("");
}
window.updateService=i=>{document.querySelectorAll(`[data-i="${i}"]`).forEach(x=>data.services[i][x.dataset.s]=x.value);save();render();admin();alert("Service saved.")};
window.deleteService=i=>{if(confirm("Delete this service?")){data.services.splice(i,1);save();render();admin()}};
window.deleteGallery=i=>{if(confirm("Remove this photo?")){data.gallery.splice(i,1);save();render();admin()}};
function fileData(file,cb){const r=new FileReader();r.onload=()=>cb(r.result);r.readAsDataURL(file)}
window.serviceImage=(i,input)=>{if(input.files[0])fileData(input.files[0],u=>{data.services[i].image=u;save();render();admin()})};
$("#saveBiz").onclick=()=>{data.business={name:$("#bizName").value,phone:$("#bizPhone").value,whatsapp:$("#bizWA").value,location:$("#bizLocation").value,about:$("#bizAbout").value,logo:data.business.logo,hero:data.business.hero};save();render();alert("Business details saved.")};
$("#saveBrand").onclick=()=>{let n=0,done=()=>{if(--n<=0){save();render();admin();alert("Images saved.")}};const l=$("#logoUpload").files[0],h=$("#heroUpload").files[0];n=(l?1:0)+(h?1:0);if(!n){alert("Choose a logo or hero image first.");return}if(l)fileData(l,u=>{data.business.logo=u;done()});if(h)fileData(h,u=>{data.business.hero=u;done()})};
$("#galleryUpload").onchange=e=>[...e.target.files].forEach(f=>fileData(f,u=>{data.gallery.push(u);save();render();admin()}));
$("#addService").onclick=()=>{data.services.push({name:"New programme",price:"R0",description:"Add a description for this programme.",image:"https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=900&q=85"});save();render();admin()};
$("#loginBtn").onclick=()=>{if($("#adminUser").value==="admin"&&$("#adminPass").value==="admin123"){$("#loginBox").hidden=true;$("#dashboard").hidden=false;admin()}else $("#loginError").textContent="Incorrect login. Default password: admin123"};
$("#logout").onclick=()=>{$("#dashboard").hidden=true;$("#loginBox").hidden=false;$("#adminPass").value="";};
render();
