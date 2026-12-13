/* Rentora app — header/footer, cards, search, filters, favorites, booking */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fmt=n=>'৳'+Number(n).toLocaleString('en-IN');
const page=document.body.dataset.page||'home';
const getFavs=()=>JSON.parse(localStorage.getItem('rentora_favs')||'[]');
const setFavs=f=>{localStorage.setItem('rentora_favs',JSON.stringify(f));updateFavBadge()};
function toast(msg){$('.toast-r')?.remove();const t=document.createElement('div');t.className='toast-r';t.innerHTML=`<i class="fa-solid fa-circle-check"></i><span>${msg}</span>`;document.body.appendChild(t);setTimeout(()=>t.remove(),3400)}
function stars(r){let h='';for(let i=1;i<=5;i++)h+=`<i class="fa-${i<=Math.round(r)?'solid':'regular'} fa-star"></i>`;return `<span class="stars">${h}</span>`}
const NAV=[['home','index.html','Home'],['rentals','rentals.html','All Rentals'],['cars','car-rentals.html','Cars'],['bikes','bike-rentals.html','Bikes'],['about','about.html','About'],['blog','blog.html','Blog'],['contact','contact.html','Contact']];
function renderHeader(){
 const user=JSON.parse(localStorage.getItem('rentora_user')||'null');
 $('#site-header').innerHTML=`
 <div class="topbar"><div class="container d-flex justify-content-between gap-3">
  <span><i class="fa-solid fa-location-dot me-1"></i>House 12, Road 5, Gulshan-1, Dhaka 1212 <span class="hide-sm ms-3"><i class="fa-solid fa-phone me-1"></i>+880 9612-345678</span></span>
  <span class="hide-sm"><i class="fa-solid fa-envelope me-1"></i>hello@rentora.com.bd</span></div></div>
 <nav class="navbar navbar-expand-lg navbar-rentora py-2"><div class="container">
  <a class="logo" href="index.html"><span class="logo-mark"><i class="fa-solid fa-key"></i></span><span>Rent<span>ora</span><small>Smart Rental Platform</small></span></a>
  <button class="navbar-toggler border-0" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-label="Menu"><i class="fa-solid fa-bars-staggered fs-3"></i></button>
  <div class="collapse navbar-collapse" id="mainNav"><ul class="navbar-nav mx-auto">
   ${NAV.map(n=>`<li class="nav-item"><a class="nav-link nav-link-r ${page===n[0]?'active':''}" href="${n[1]}">${n[2]}</a></li>`).join('')}
  </ul><div class="d-flex align-items-center gap-2 py-2 py-lg-0">
   <a class="icon-btn" href="favorites.html" title="Favorites"><i class="fa-regular fa-heart"></i><span class="badge-dot" id="favBadge">0</span></a>
   ${user?`<span class="fw-bold d-none d-xl-inline">Hi, ${user.name.split(' ')[0]}</span><button class="btn-ghost" id="logoutBtn">Logout</button>`
        :`<a class="btn-ghost" href="login.html">Login</a><a class="btn btn-r" href="register.html">Get Started</a>`}
  </div></div></div></nav>`;
 $('#logoutBtn')?.addEventListener('click',()=>{localStorage.removeItem('rentora_user');toast('You have been logged out.');setTimeout(()=>location.href='index.html',700)});
 updateFavBadge();
 addEventListener('scroll',()=>$('.navbar-rentora')?.classList.toggle('scrolled',scrollY>10));
}
function updateFavBadge(){const b=$('#favBadge');if(b)b.textContent=getFavs().length}
function renderFooter(){
 $('#site-footer').innerHTML=`
 <footer class="footer-r"><div class="container"><div class="row g-4">
  <div class="col-lg-4"><a class="logo text-white" href="index.html"><span class="logo-mark"><i class="fa-solid fa-key"></i></span><span class="text-white">Rent<span>ora</span></span></a>
   <p class="mt-3" style="line-height:1.8">Bangladesh’s smart rental platform for verified homes, offices, cars and bikes — transparent prices in BDT, zero hassle.</p>
   <div class="social"><a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a><a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a><a href="#" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a><a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a></div></div>
  <div class="col-6 col-lg-2"><h5>Explore</h5>${NAV.map(n=>`<a href="${n[1]}">${n[2]}</a>`).join('')}</div>
  <div class="col-6 col-lg-2"><h5>Categories</h5>${Object.entries(CATS).map(([k,v])=>`<a href="rentals.html?cat=${k}">${v.label} Rentals</a>`).join('')}</div>
  <div class="col-lg-4"><h5>Contact</h5>
   <p><i class="fa-solid fa-location-dot me-2 text-info"></i>House 12, Road 5, Gulshan-1, Dhaka 1212, Bangladesh</p>
   <p><i class="fa-solid fa-phone me-2 text-info"></i>+880 9612-345678<br><i class="fa-solid fa-mobile-screen me-2 text-info"></i>+880 1712-345678</p>
   <p><i class="fa-solid fa-envelope me-2 text-info"></i>hello@rentora.com.bd</p>
   <p><i class="fa-solid fa-clock me-2 text-info"></i>Sat–Thu: 9 AM – 9 PM</p></div>
 </div><div class="footer-bottom d-flex flex-wrap justify-content-between gap-2">
  <span>© 2026 Rentora – Smart Rental Platform. All rights reserved.</span>
  <span><a class="d-inline" href="about.html">Privacy Policy</a> &nbsp;·&nbsp; <a class="d-inline" href="about.html">Terms of Service</a></span>
 </div></div></footer>
 <nav class="mobile-nav">${[['home','index.html','fa-house','Home'],['rentals','rentals.html','fa-magnifying-glass','Search'],['favorites','favorites.html','fa-heart','Saved'],['cars','car-rentals.html','fa-car','Cars'],['login','login.html','fa-user','Account']].map(n=>`<a href="${n[1]}" class="${page===n[0]?'active':''}"><i class="fa-solid ${n[2]}"></i>${n[3]}</a>`).join('')}</nav>
 <button class="back-top" id="backTop" aria-label="Back to top"><i class="fa-solid fa-arrow-up"></i></button>`;
 const bt=$('#backTop');addEventListener('scroll',()=>bt.classList.toggle('show',scrollY>600));
 bt.onclick=()=>scrollTo({top:0,behavior:'smooth'});
}
function cardHTML(l){
 const fav=getFavs().includes(l.id);
 const meta=(l.cat==='car'||l.cat==='bike')
  ?`<span><i class="fa-solid ${CATS[l.cat].icon}"></i>${l.size}</span><span><i class="fa-solid fa-location-dot"></i>${l.city}</span>`
  :`${l.beds?`<span><i class="fa-solid fa-bed"></i>${l.beds} Beds</span>`:''}${l.baths?`<span><i class="fa-solid fa-bath"></i>${l.baths} Baths</span>`:''}<span><i class="fa-solid fa-ruler-combined"></i>${l.size}</span>`;
 return `<div class="col-md-6 col-xl-4 reveal"><article class="rental-card">
  <div class="card-img-wrap"><a href="property-details.html?id=${l.id}"><img src="${l.img}" alt="${l.title}" loading="lazy" onerror="this.src='https://picsum.photos/seed/rentora${l.id}/900/600'"></a>
   <span class="chip"><i class="fa-solid ${CATS[l.cat].icon} me-1"></i>${CATS[l.cat].label}</span>
   ${l.tag?`<span class="chip tag">${l.tag}</span>`:''}
   <button class="fav-btn ${fav?'active':''}" data-fav="${l.id}" aria-label="Save to favorites"><i class="fa-${fav?'solid':'regular'} fa-heart"></i></button>
   <span class="price-badge">${fmt(l.price)} <small>/ ${l.unit}</small></span></div>
  <div class="card-body-r">
   <div class="d-flex justify-content-between align-items-center"><span class="loc"><i class="fa-solid fa-location-dot"></i>${l.area}, ${l.city}</span>${stars(l.rating)}</div>
   <a href="property-details.html?id=${l.id}"><h3 class="rental-title">${l.title}</h3></a>
   <span class="rating-txt">${l.rating.toFixed(1)} (${l.reviews} reviews) · Verified listing</span>
   <div class="meta">${meta}</div>
   <div class="d-flex gap-2 pt-3"><a class="btn-card" href="property-details.html?id=${l.id}">View Details</a>
   <a class="btn-card solid" href="property-details.html?id=${l.id}&book=1">Book Now</a></div>
  </div></article></div>`;
}
function bindFavs(scope=document){scope.querySelectorAll('[data-fav]').forEach(b=>b.onclick=e=>{e.preventDefault();const id=+b.dataset.fav;let f=getFavs();
 if(f.includes(id)){f=f.filter(x=>x!==id);toast('Removed from favorites.')}else{f.push(id);toast('Saved to your favorites ❤')}
 setFavs(f);b.classList.toggle('active',f.includes(id));b.innerHTML=`<i class="fa-${f.includes(id)?'solid':'regular'} fa-heart"></i>`;
 if(page==='favorites')initFavorites();})}
function renderInto(sel,items,emptyMsg='No rentals found. Try changing your search or filters.'){
 const el=$(sel);if(!el)return;
 el.innerHTML=items.length?items.map(cardHTML).join(''):`<div class="col-12"><div class="empty-state"><i class="fa-solid fa-magnifying-glass d-block mb-3"></i><h4 class="fw-bold text-dark">Nothing matched</h4><p>${emptyMsg}</p><a class="btn btn-r" href="rentals.html">Browse All Rentals</a></div></div>`;
 bindFavs(el);observeReveals();
}
function blogCard(p){return `<div class="col-md-6 col-lg-4 reveal"><article class="blog-card">
 <img src="${p.img}" alt="${p.title}" loading="lazy" onerror="this.src='https://picsum.photos/seed/blog${p.id}/900/600'">
 <div class="blog-body"><span class="blog-meta">${p.cat} · ${p.date}</span>
 <h4 class="fw-bold mt-2" style="color:var(--navy)">${p.title}</h4><p class="text-secondary">${p.ex}</p>
 <button class="btn-card border-0 w-100" data-post="${p.id}">Read Article <i class="fa-solid fa-arrow-right ms-1"></i></button>
 <div class="rating-txt mt-2"><i class="fa-regular fa-clock me-1"></i>${p.read}</div></div></article></div>`}
function bindPosts(){$$('[data-post]').forEach(b=>b.onclick=()=>{const p=POSTS.find(x=>x.id==b.dataset.post);
 $('#postModalTitle').textContent=p.title;$('#postModalMeta').textContent=`${p.cat} · ${p.date} · ${p.read}`;
 $('#postModalImg').src=p.img;$('#postModalBody').innerHTML=`<p>${p.ex}</p><p>At Rentora we verify every listing and keep pricing transparent in Bangladeshi Taka, so you can compare homes, offices, cars and bikes across Dhaka, Rangpur, Rajshahi, Chittagong, Khulna and Sylhet with confidence.</p><p>Before you commit, visit the property or vehicle, confirm the deposit and service charges in writing, and keep a signed copy of your agreement. Questions? Our team is available Sat–Thu, 9 AM–9 PM at +880 9612-345678.</p>`;
 bootstrap.Modal.getOrCreateInstance('#postModal').show()})}
function observeReveals(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});$$('.reveal:not(.in)').forEach(el=>io.observe(el))}
function counters(){$$('[data-count]').forEach(el=>{const target=+el.dataset.count;let n=0;const step=Math.max(1,Math.round(target/60));
 const t=setInterval(()=>{n+=step;if(n>=target){n=target;clearInterval(t)}el.textContent=n.toLocaleString()+(el.dataset.suffix||'')},24)})}
/* ---------- Listing pages (All Rentals / Cars / Bikes) ---------- */
function initListings(fixedCat=null){
 const q=new URLSearchParams(location.search);
 const state={q:q.get('q')||'',cat:fixedCat||q.get('cat')||'all',city:q.get('city')||'all',max:200000,sort:'featured'};
 const search=$('#fSearch'),citySel=$('#fCity'),sortSel=$('#fSort'),range=$('#fRange'),rangeLbl=$('#fRangeLbl');
 if(search)search.value=state.q; if(citySel)citySel.value=state.city;
 $$('#catPills .pill').forEach(p=>{p.classList.toggle('active',p.dataset.cat===state.cat);
  p.onclick=()=>{state.cat=p.dataset.cat;$$('#catPills .pill').forEach(x=>x.classList.toggle('active',x===p));apply()}});
 function apply(){
  let items=LISTINGS.filter(l=>(!fixedCat||l.cat===fixedCat)
   &&(state.cat==='all'||l.cat===state.cat)
   &&(state.city==='all'||l.city===state.city)
   &&l.price<=state.max
   &&(l.title+' '+l.area+' '+l.city+' '+CATS[l.cat].label).toLowerCase().includes(state.q.toLowerCase()));
  if(state.sort==='low')items.sort((a,b)=>a.price-b.price);
  else if(state.sort==='high')items.sort((a,b)=>b.price-a.price);
  else if(state.sort==='rating')items.sort((a,b)=>b.rating-a.rating);
  else items.sort((a,b)=>(b.featured-a.featured)||b.rating-a.rating);
  renderInto('#listingGrid',items);
  const c=$('#resultCount');if(c)c.textContent=`${items.length} rental${items.length!==1?'s':''} found`;
 }
 search?.addEventListener('input',e=>{state.q=e.target.value;apply()});
 citySel?.addEventListener('change',e=>{state.city=e.target.value;apply()});
 sortSel?.addEventListener('change',e=>{state.sort=e.target.value;apply()});
 range?.addEventListener('input',e=>{state.max=+e.target.value;rangeLbl.textContent='Up to '+fmt(state.max);apply()});
 $('#fReset')?.addEventListener('click',()=>{state.q='';state.city='all';state.max=200000;state.sort='featured';
  if(!fixedCat)state.cat='all';search.value='';citySel.value='all';sortSel.value='featured';range.value=200000;rangeLbl.textContent='Up to '+fmt(200000);
  $$('#catPills .pill').forEach(p=>p.classList.toggle('active',p.dataset.cat===state.cat));apply();toast('Filters cleared.')});
 apply();
}
function initFavorites(){
 const items=LISTINGS.filter(l=>getFavs().includes(l.id));
 renderInto('#listingGrid',items,'You have not saved any rentals yet. Tap the heart on any listing to save it here.');
 const c=$('#resultCount');if(c)c.textContent=`${items.length} saved rental${items.length!==1?'s':''}`;
}
/* ---------- Property details + booking ---------- */
function initDetails(){
 const q=new URLSearchParams(location.search);
 const l=LISTINGS.find(x=>x.id==q.get('id'))||LISTINGS[0];
 document.title=`${l.title} — Rentora`;
 $('#dTitle').textContent=l.title;
 $('#dLoc').innerHTML=`<i class="fa-solid fa-location-dot me-1"></i>${l.area}, ${l.city}, Bangladesh`;
 $('#dRating').innerHTML=`${stars(l.rating)} <span class="rating-txt">${l.rating.toFixed(1)} · ${l.reviews} reviews · ${CATS[l.cat].label}</span>`;
 $('#dDesc').textContent=l.desc;
 $('#dAmenities').innerHTML=l.amenities.map(a=>`<div class="col-sm-6"><div class="amenity"><i class="fa-solid fa-check"></i>${a}</div></div>`).join('');
 const specs=(l.cat==='car'||l.cat==='bike')
  ?[['fa-solid '+CATS[l.cat].icon,'Type',CATS[l.cat].label],['fa-solid fa-gears','Specification',l.size],['fa-solid fa-location-dot','Pickup',l.area+', '+l.city],['fa-solid fa-shield-halved','Status','Verified']]
  :[['fa-solid fa-bed','Bedrooms',l.beds||'—'],['fa-solid fa-bath','Bathrooms',l.baths||'—'],['fa-solid fa-ruler-combined','Size',l.size],['fa-solid fa-building','Type',CATS[l.cat].label]];
 $('#dSpecs').innerHTML=specs.map(s=>`<div class="col-6 col-md-3"><div class="info-card text-center h-100 py-4"><i class="${s[0]} fs-3 mb-2" style="color:var(--blue)"></i><div class="fw-bold">${s[2]}</div><small class="text-secondary fw-semibold">${s[1]}</small></div></div>`).join('');
 let gi=0;const main=$('#galMain'),thumbs=$('#galThumbs');
 function show(i){gi=(i+l.gallery.length)%l.gallery.length;main.src=l.gallery[gi];
  thumbs.innerHTML=l.gallery.map((g,j)=>`<div class="col-3"><div class="thumb ${j===gi?'active':''}" data-g="${j}"><img src="${g}" alt="Photo ${j+1}" onerror="this.src='https://picsum.photos/seed/rentora${l.id}${j}/600/400'"></div></div>`).join('');
  thumbs.querySelectorAll('[data-g]').forEach(t=>t.onclick=()=>show(+t.dataset.g))}
 main.onerror=()=>{main.src=`https://picsum.photos/seed/rentora${l.id}/1200/800`};
 show(0);$('#galPrev').onclick=()=>show(gi-1);$('#galNext').onclick=()=>show(gi+1);
 setInterval(()=>{if(!document.hidden)show(gi+1)},6000);
 const favBtn=$('#dFav');const syncFav=()=>{const f=getFavs().includes(l.id);favBtn.innerHTML=`<i class="fa-${f?'solid':'regular'} fa-heart me-2"></i>${f?'Saved':'Save'}`};
 syncFav();favBtn.onclick=()=>{let f=getFavs();f=f.includes(l.id)?f.filter(x=>x!==l.id):[...f,l.id];setFavs(f);syncFav();toast(f.includes(l.id)?'Saved to favorites ❤':'Removed from favorites.')};
 $('#dShare').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);toast('Link copied — share it anywhere!')}catch{toast(location.href)}};
 $('#ownerName').textContent=l.owner;$('#ownerPhone').textContent=l.phone;
 $('#callOwner').href='tel:'+l.phone.replace(/[^+\d]/g,'');
 /* booking summary */
 const qty=$('#bkQty');$('#bkPrice').textContent=fmt(l.price)+' / '+l.unit;
 function summary(){const n=Math.max(1,+qty.value||1),fee=Math.round(l.price*n*.05);
  $('#sumBase').textContent=`${fmt(l.price)} × ${n} ${l.unit}${n>1?'s':''}`;$('#sumBaseVal').textContent=fmt(l.price*n);
  $('#sumFee').textContent=fmt(fee);$('#sumDeposit').textContent=fmt(l.deposit);$('#sumTotal').textContent=fmt(l.price*n+fee)}
 qty.addEventListener('input',summary);summary();
 $('#bkUnitLbl').textContent=l.unit==='day'?'Number of days':'Number of months';
 if(q.get('book'))setTimeout(()=>$('#bookingCard').scrollIntoView({behavior:'smooth',block:'center'}),400);
 $('#bookingForm').addEventListener('submit',e=>{e.preventDefault();
  const name=$('#bkName').value.trim(),phone=$('#bkPhone').value.trim(),date=$('#bkDate').value;
  if(name.length<3)return toast('Please enter your full name.');
  if(!/^01[3-9]\d{8}$/.test(phone))return toast('Enter a valid Bangladeshi mobile number (01XXXXXXXXX).');
  if(!date)return toast('Please choose a start date.');
  const req={listing:l.title,name,phone,date,qty:qty.value,at:new Date().toISOString()};
  const all=JSON.parse(localStorage.getItem('rentora_bookings')||'[]');all.push(req);localStorage.setItem('rentora_bookings',JSON.stringify(all));
  $('#successMsg').innerHTML=`Thank you, <strong>${name}</strong>! Your booking request for <strong>${l.title}</strong> starting <strong>${date}</strong> has been received. Our team will call <strong>${phone}</strong> shortly to confirm.`;
  bootstrap.Modal.getOrCreateInstance('#successModal').show();e.target.reset();qty.value=1;summary();});
 renderInto('#relatedGrid',LISTINGS.filter(x=>x.id!==l.id&&(x.cat===l.cat||x.city===l.city)).slice(0,3));
}
/* ---------- Home ---------- */
function initHome(){
 renderInto('#featuredGrid',LISTINGS.filter(l=>l.featured).slice(0,6));
 renderInto('#homeGrid',LISTINGS.filter(l=>['apartment','house'].includes(l.cat)).slice(0,6));
 renderInto('#vehicleGrid',LISTINGS.filter(l=>['car','bike'].includes(l.cat)).slice(0,6));
 $('#catGrid').innerHTML=Object.entries(CATS).map(([k,v])=>{
  const n=LISTINGS.filter(l=>l.cat===k).length;
  return `<div class="col-6 col-md-4 col-lg-2 reveal"><a class="cat-card d-block" href="rentals.html?cat=${k}">
   <div class="cat-ico"><i class="fa-solid ${v.icon}"></i></div><h5>${v.label}s</h5><p>${n} listings</p></a></div>`}).join('');
 $('#locGrid').innerHTML=LOCATIONS.map((loc,i)=>{
  const n=LISTINGS.filter(l=>l.city===loc.city).length;
  return `<div class="col-md-6 col-lg-4 reveal"><a class="loc-card" href="rentals.html?city=${loc.city}">
   <img src="${loc.img}" alt="${loc.city}" loading="lazy" onerror="this.src='https://picsum.photos/seed/city${i}/900/600'">
   <div class="loc-info"><span>${loc.note}</span><h4>${loc.city}</h4><span>${n} rentals available <i class="fa-solid fa-arrow-right ms-1"></i></span></div></a></div>`}).join('');
 $('#testiGrid').innerHTML=TESTIMONIALS.map(t=>`<div class="col-md-6 col-lg-3 reveal"><div class="testi-card">
  ${stars(5)}<p class="quote mt-3">“${t.text}”</p>
  <div class="d-flex align-items-center gap-3 mt-3"><img class="avatar" src="${t.img}" alt="${t.name}" onerror="this.src='https://picsum.photos/seed/${t.name}/120/120'">
  <div><div class="fw-bold" style="color:var(--navy)">${t.name}</div><small class="text-secondary fw-semibold">${t.role}</small></div></div></div></div>`).join('');
 $('#blogGrid').innerHTML=POSTS.slice(0,3).map(blogCard).join('');bindPosts();
 $('#heroSearch').addEventListener('submit',e=>{e.preventDefault();
  const q=$('#hsQ').value.trim(),cat=$('#hsCat').value,city=$('#hsCity').value;
  location.href=`rentals.html?q=${encodeURIComponent(q)}&cat=${cat}&city=${city}`});
 $$('[data-quick]').forEach(b=>b.onclick=()=>location.href='rentals.html?cat='+b.dataset.quick);
 counters();observeReveals();
}
/* ---------- Forms: newsletter, contact, auth ---------- */
function initForms(){
 $$('.newsletter-form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
  const em=f.querySelector('input[type=email]').value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))return toast('Please enter a valid email address.');
  toast('Subscribed! Fresh rental deals will reach your inbox.');f.reset()}));
 $('#contactForm')?.addEventListener('submit',e=>{e.preventDefault();
  const phone=$('#cPhone').value.trim();
  if(!/^01[3-9]\d{8}$/.test(phone))return toast('Enter a valid Bangladeshi mobile number (01XXXXXXXXX).');
  toast('Message sent! We will reply within one working day.');e.target.reset()});
 $$('.pass-toggle').forEach(b=>b.onclick=()=>{const i=b.previousElementSibling;
  i.type=i.type==='password'?'text':'password';b.innerHTML=`<i class="fa-regular fa-eye${i.type==='password'?'':'-slash'}"></i>`});
 $('#loginForm')?.addEventListener('submit',e=>{e.preventDefault();
  const em=$('#lEmail').value.trim(),pw=$('#lPass').value;
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))return toast('Please enter a valid email address.');
  if(pw.length<6)return toast('Password must be at least 6 characters.');
  const saved=JSON.parse(localStorage.getItem('rentora_account')||'null');
  const name=saved&&saved.email===em?saved.name:em.split('@')[0].replace(/[._-]/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
  localStorage.setItem('rentora_user',JSON.stringify({name,email:em}));
  toast(`Welcome back, ${name}!`);setTimeout(()=>location.href='index.html',800)});
 $('#registerForm')?.addEventListener('submit',e=>{e.preventDefault();
  const name=$('#rName').value.trim(),em=$('#rEmail').value.trim(),phone=$('#rPhone').value.trim(),
        pw=$('#rPass').value,pw2=$('#rPass2').value;
  if(name.length<3)return toast('Please enter your full name.');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))return toast('Please enter a valid email address.');
  if(!/^01[3-9]\d{8}$/.test(phone))return toast('Enter a valid Bangladeshi mobile number (01XXXXXXXXX).');
  if(pw.length<6)return toast('Password must be at least 6 characters.');
  if(pw!==pw2)return toast('Passwords do not match.');
  if(!$('#rTerms').checked)return toast('Please accept the Terms of Service.');
  localStorage.setItem('rentora_account',JSON.stringify({name,email:em,phone}));
  localStorage.setItem('rentora_user',JSON.stringify({name,email:em}));
  toast(`Account created — welcome to Rentora, ${name.split(' ')[0]}!`);setTimeout(()=>location.href='index.html',900)});
}
document.addEventListener('DOMContentLoaded',()=>{
 renderHeader();renderFooter();initForms();
 if(page==='home')initHome();
 if(page==='rentals')initListings();
 if(page==='cars')initListings('car');
 if(page==='bikes')initListings('bike');
 if(page==='details')initDetails();
 if(page==='favorites')initFavorites();
 if(page==='blog'){$('#blogGrid').innerHTML=POSTS.map(blogCard).join('');bindPosts()}
 if(page==='about')counters();
 observeReveals();
});
