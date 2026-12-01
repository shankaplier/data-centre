'use strict';

// Static, account-free demonstration. IndexedDB is deliberately local to this browser.
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const e = escapeHTML;
const paths = {
  compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5Z"/>',
  message:'<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8A8.5 8.5 0 0 1 12.5 20a8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8Z"/><path d="M8 10h8M8 14h5"/>',
  bookmark:'<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
  pin:'<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  settings:'<path d="m9 3-.6 2.2-2 .9L4.3 5.5 2 9.5l1.6 1.6v2L2 14.5l2.3 4 2.1-.6 2 .9L9 21h6l.6-2.2 2-.9 2.1.6 2.3-4-1.6-1.4v-2L22 9.5l-2.3-4-2.1.6-2-.9L15 3Z"/><circle cx="12" cy="12" r="3"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16M15 5v16"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  building:'<path d="M4 21V5l8-3 8 3v16M2 21h20M9 21v-5h6v5M8 7h1M15 7h1M8 11h1M15 11h1"/>',
  shield:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z"/><path d="m8 12 3 3 5-6"/>',
  link:'<path d="m10 13 4-4M8 15l-2 2a3.5 3.5 0 0 1-5-5l5-5a3.5 3.5 0 0 1 5 0M13 9l2-2a3.5 3.5 0 0 1 5 5l-5 5a3.5 3.5 0 0 1-5 0"/>',
  external:'<path d="M14 3h7v7M21 3 11 13M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5"/>',
  water:'<path d="M12 2s-7 8-7 13a7 7 0 0 0 14 0c0-5-7-13-7-13Z"/><path d="M8 15a4 4 0 0 0 4 4"/>',
  news:'<path d="M5 3h15v16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8h3M6 3v15M10 7h6M10 11h6M10 15h6"/>',
  video:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 8 6 4-6 4Z"/>',
  document:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M8 13h8M8 17h6"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  flag:'<path d="M4 22V3c5-4 11 4 16 0v12c-5 4-11-4-16 0"/>',
  edit:'<path d="m16 3 5 5M3 21l5-1L21 7a2 2 0 0 0-5-5L3 15Z"/>',
  target:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  leaf:'<path d="M20 3C8 1 1 8 5 16s17 5 15-13ZM5 20l10-11"/>'
};
function icon(name) { return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">${paths[name] || paths.info}</svg>`; }
function hydrateIcons(root = document) { $$('[data-icon]', root).forEach(el => { el.outerHTML = icon(el.dataset.icon); }); }
const categories = {
  experience:{name:'Firsthand account',icon:'message',class:''},
  news:{name:'News & reporting',icon:'news',class:'news'},
  water:{name:'Water & energy',icon:'water',class:'water'},
  video:{name:'Video',icon:'video',class:'video'},
  document:{name:'Public document',icon:'document',class:'document'}
};
const sourceURLs = {
  ap:'https://apnews.com/article/571c16950259b382f9eae61bd59260ef',
  water:'https://www.eenews.net/articles/xai-sidelines-major-water-reuse-project-as-ipo-looms/',
  permit:'https://www.shelbytnhealth.com/DocumentCenter/View/7175',
  video:'https://www.youtube.com/watch?v=sGXPesSleRA',
  map:'https://www.openstreetmap.org/way/1381264361'
};
function noiseDemoComments() {
  const created='2026-12-01T18:00:00.000Z';
  return [
    {id:'demo-noise-pattern',parentId:null,example:true,created,body:'Is the noise mostly a steady hum, or are there louder periods? Knowing when it happens would help put this video in context.'},
    {id:'demo-noise-measurements',parentId:null,example:true,created,body:'Are there any public noise measurements for the area? It would be useful to compare readings with the time and distance from the facility.'},
    {id:'demo-noise-measurements-reply',parentId:'demo-noise-measurements',example:true,created,body:'Agreed. A date, time, and approximate distance would make recordings easier to compare without sharing anyone’s home address.'},
    {id:'demo-noise-mitigation',parentId:null,example:true,created,body:'Would sound barriers or quieter equipment help? I’d like to see what noise-reduction options have been discussed.'}
  ];
}
function initialState() {
  const date = '2026-12-01T12:00:00.000Z';
  const make = (id, category, title, body, source, sourceName, example = false) => ({id,category,title,body,source,sourceName,example,curated:!example,created:date,attachments:[],comments:id==='sample-experience'?noiseDemoComments():[]});
  return {version:1,contentRevision:3,posts:[
    make('sample-experience','video','A tiktok on how colossus is affecting nearby residents!',"I was scrolling tiktok and this came on my feed! It's insane how much noise pollution the centre is generating",'https://www.tiktok.com/@cbsnews/video/7693272327794019597','CBS News · TikTok'),
    make('source-water','water','Following the water-reuse proposal','E&E News reports on the status of a proposed water-reuse project and residents’ questions about drinking-water demand. Read the original reporting for its publication date, details, and company responses.',sourceURLs.water,'E&E News / POLITICO'),
    make('source-ap','news','Air permits, community concerns, and xAI’s response','Associated Press reports on residents’ concerns and a threatened lawsuit over turbine emissions. The article includes xAI’s response and a neighborhood property-tax reinvestment policy.',sourceURLs.ap,'Associated Press'),
    make('source-permit','document','Start with the public permit record','Shelby County Health Department’s construction permit evaluation identifies the Colossus facility at 3231 Paul R Lowry Road. This is a primary document for understanding the permitting record.',sourceURLs.permit,'Shelby County Health Department'),
    make('source-video','video','Hear local perspectives in a video interview','Democracy Now interviews people campaigning around the Memphis facility. This is an advocacy perspective shared for context; it should be read alongside primary documents and other reporting.',sourceURLs.video,'Democracy Now · YouTube'),
    make('sample-benefit','experience','What would a meaningful community benefit look like?','Illustrative example, not a real resident account: I would like to hear about local training opportunities and understand how any new tax revenue will reach nearby neighborhoods. Clear follow-up information would help people evaluate those benefits.','','',true)
  ],receipts:[],reports:[],requests:[]};
}
let state, db, storageError = false, map, mapMarker, mapTiles, currentView = '', blobURLs = [], activeToken = null;
let feedCategory = 'all';
const expandedPosts = new Set(['sample-experience']);
const replyTargets = new Map();
const main = $('#main');
const modal = $('#modal');
let toastTimer;
function toast(message) { $('#toast').textContent = message; $('#toast').classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 4200); }
function openDB() {
  return new Promise((resolve,reject) => {
    const request = indexedDB.open('groundtruth-demo',1);
    request.onupgradeneeded = () => request.result.createObjectStore('app');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('Close other Data Centre tabs and reload.'));
  });
}
function loadState() {
  return new Promise((resolve,reject) => {
    const tx = db.transaction('app','readonly');
    const request = tx.objectStore('app').get('state');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
function saveState(next) {
  if (!db || storageError) return Promise.reject(new Error('Browser storage is unavailable. Please allow site storage and reload to save contributions.'));
  return new Promise((resolve,reject) => {
    const tx = db.transaction('app','readwrite');
    tx.objectStore('app').put(next,'state');
    tx.oncomplete = () => {state = next; resolve();};
    tx.onerror = () => reject(new Error('Could not save. Browser storage may be full. Try smaller attachments.'));
    tx.onabort = () => reject(new Error('Could not save. Browser storage may be full. Try smaller attachments.'));
  });
}
function uid() { return crypto.randomUUID(); }
function newToken() { return [...crypto.getRandomValues(new Uint8Array(32))].map(v=>v.toString(16).padStart(2,'0')).join(''); }
async function digest(value) { return [...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)))].map(v=>v.toString(16).padStart(2,'0')).join(''); }
function managementURL(id,token) { return `${location.href.split('#')[0]}#manage/${id}/${token}`; }
function timeLabel(date) {
  const mins = Math.floor((Date.now()-new Date(date))/60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  if (mins < 1440) return `${Math.floor(mins/60)}h ago`;
  return new Date(date).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'America/Detroit'});
}
function categoryBadge(category) { const c=categories[category]||categories.experience;return `<span class="category ${c.class}">${icon(c.icon)}${c.name}</span>`; }
function safeURL(value) { try {const url=new URL(value);return ['https:','http:'].includes(url.protocol)?url.href:'';}catch{return '';} }
function external(url,label,extra='') { const clean=safeURL(url);return clean?`<a href="${e(clean)}" target="_blank" rel="noopener noreferrer" ${extra}>${label}</a>`:''; }
function demoNotice() {return `<div class="demo-notice">${icon('info')}<span>${storageError?'Storage is unavailable: browsing works, but new contributions cannot be saved.':'Working project demo: posts, files, comments, and reports are saved only in this browser. Other visitors won’t see them. Sample resident posts are labeled.'}</span></div>`;}
function callout() {return `<section class="contribution-callout"><div><h3>Live nearby? Your perspective matters.</h3><p>Share an experience, a useful source, or a question worth asking.</p></div><button class="button primary" data-action="contribute">${icon('plus')}Share a contribution</button></section>`;}
function art() {
  return `<figure class="facility-art facility-photo"><img src="https://i.guim.co.uk/img/media/35ea77469eaf6bce0c12acdb9ce4762b484e729f/1328_0_6827_5464/master/6827.jpg?crop=none&amp;dpr=1&amp;s=none&amp;width=1200" alt="Aerial photograph of the xAI Colossus data center in Memphis" decoding="async" referrerpolicy="no-referrer"><figcaption><a href="https://www.theguardian.com/technology/2026/jan/15/elon-musk-xai-datacenter-memphis#img-1" target="_blank" rel="noopener noreferrer">Photo: Steve Jones / Flight by Southwings for Southern Environmental Law Center · via The Guardian</a></figcaption></figure>`;
}
function fallbackMap() {
  return `<svg class="map-fallback" viewBox="0 0 650 360" preserveAspectRatio="xMidYMid slice" aria-label="Illustrative locator for southwest Memphis"><rect width="650" height="360" fill="#e9eee3"/><g fill="#dce7d1"><path d="M0 0h190l-5 95-84 40L0 78ZM440 0h210v155l-70-15-81-71ZM410 240l200-30 40 150H390ZM0 260l170-20 90 120H0"/></g><path d="M165-30c140 50-60 83 75 133s-49 118 15 142 44 85 28 145" fill="none" stroke="#bfd7d9" stroke-width="44"/><g fill="none" stroke="#fff" stroke-width="4"><path d="m300-10 40 370M390-10l-12 370M450-10l-3 370M520-10l17 370M305 45h345M290 100h360M309 160h341M295 210h355M284 280h366M270 320h380"/><path d="m285 280 365-225" stroke="#f6e5bc" stroke-width="9"/><path d="M350 0v360" stroke="#f6e5bc" stroke-width="7"/></g><text x="381" y="105">MEMPHIS</text><text x="288" y="290" style="font-size:10px">SOUTHWEST MEMPHIS</text><text x="101" y="189" transform="rotate(55 101 189)" style="font-size:9px">MISSISSIPPI RIVER</text><g class="fallback-pin" data-action="facility" tabindex="0" role="button" aria-label="Open Colossus facility"><circle cx="305" cy="234" r="28" fill="#20564118"/><circle cx="305" cy="234" r="15" fill="#205641" stroke="white" stroke-width="4"/><circle cx="305" cy="234" r="3" fill="white"/></g></svg><span class="fallback-note">Illustrative locator · street map requires internet</span>`;
}
function mapPanel(detail=false) { return `<div class="map-panel ${detail?'detail-map':'us-map'}"><div id="facility-map" class="map-canvas">${fallbackMap()}</div><span class="map-caption">${detail?'SOUTHWEST MEMPHIS, TENNESSEE':'EXPLORE THE UNITED STATES'}</span>${detail?'':`<div class="map-regions" role="group" aria-label="US map regions"><button data-action="map-region" data-region="mainland" aria-pressed="true">Contiguous US</button><button data-action="map-region" data-region="alaska" aria-pressed="false">Alaska</button><button data-action="map-region" data-region="hawaii" aria-pressed="false">Hawaii</button></div>`}<button class="map-recenter" data-action="recenter" aria-label="${detail?'Recenter map on Colossus':'Reset US map view'}">${icon('target')}</button></div>`; }
function facilityCard() { return `<article class="facility-card">${art()}<div class="facility-card-content"><div class="card-topline"><span>FEATURED DATA CENTER</span><span class="status"><i></i>Operating</span></div><h2><a href="#facility">Colossus, Memphis</a></h2><div class="location">${icon('pin')}Memphis, Tennessee · xAI</div><div class="card-tags"><span>AI computing</span><span>Community perspectives</span></div><div class="facility-card-footer"><span class="card-count">${icon('message')}${state.posts.length} contributions</span><a class="text-button" href="#facility">Explore facility ${icon('external')}</a></div></div></article>`; }
function renderExplore() {
  main.innerHTML = `<section class="explore-section map-section" aria-labelledby="explore-map-heading"><header class="explore-section-header"><span class="section-symbol">${icon('map')}</span><div><h1 id="explore-map-heading">Explore the map</h1><p>Hover over a pin to learn more. Choose a location to explore it in detail.</p></div></header>${mapPanel()}<p class="map-key"><span><i class="available-key"></i>Page available</span><span><i class="upcoming-key"></i>Page coming soon</span></p></section><section class="explore-section featured-section" aria-labelledby="featured-heading"><header class="explore-section-header"><span class="section-symbol">${icon('building')}</span><div><h2 id="featured-heading">Featured data center</h2><p>Take a closer look at one facility through community perspectives, reporting, and public records.</p></div></header>${facilityCard()}</section>`;
  initMap(false);
}
function sourceLink(post) {
  if(!post.source || !safeURL(post.source))return '';
  return external(post.source,`${icon(post.category==='video'?'video':'external')}<span>${e(post.sourceName||new URL(post.source).hostname)}<small>Open original source · external website</small></span>`,'class="source-link"');
}
function videoEmbed(post) {
  if(post.category!=='video')return '';
  let url;try{url=new URL(post.source);}catch{return '';}
  if(!['www.tiktok.com','tiktok.com'].includes(url.hostname))return '';
  const match=url.pathname.match(/^\/@[^/]+\/video\/(\d+)\/?$/);
  if(!match)return '';
  return `<div class="embedded-video"><iframe src="https://www.tiktok.com/player/v1/${match[1]}?autoplay=0&amp;description=1&amp;music_info=0" title="${e(post.title)} — TikTok video" loading="lazy" allow="encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe></div>`;
}
function attachmentHTML(item) {
  const url=URL.createObjectURL(item.blob);blobURLs.push(url);
  const name=e(item.name);
  const view=item.type.startsWith('image/')?`<img src="${url}" alt="Contributor attachment: ${name}" loading="lazy">`:item.type.startsWith('video/')?`<video src="${url}" controls preload="metadata" aria-label="${name}"></video>`:'';
  return `<div class="attachment">${view}<a href="${url}" download="${name}">${icon('document')}${name} · ${(item.blob.size/1024/1024).toFixed(1)} MB</a></div>`;
}
function receiptFor(id) {return state.receipts.find(r=>r.id===id);}
function commentHTML(comment,post,ancestors=new Set()) {
  if(ancestors.has(comment.id))return '';
  const next=new Set(ancestors);next.add(comment.id);
  const receipt=receiptFor(comment.id);
  const children=post.comments.filter(c=>c.parentId===comment.id);
  return `<div class="comment" id="comment-${e(comment.id)}"><div class="comment-top">${icon('user')}Anonymous ${comment.example?'<span class="sample-label">Demo comment</span>':''}<span>· ${e(timeLabel(comment.created))}${comment.edited?' · edited':''}</span></div><div class="comment-body">${e(comment.deleted?'[Comment deleted]':comment.body)}</div>${comment.deleted?'':`<div class="comment-actions"><button data-action="reply" data-post="${e(post.id)}" data-id="${e(comment.id)}">Reply</button><button data-action="report" data-id="${e(comment.id)}">Report</button>${receipt?`<a href="${e(managementURL(comment.id,receipt.token))}">Manage</a>`:''}</div>`}${replyTargets.get(post.id)===comment.id?replyForm(post.id,comment.id):''}${children.length?`<div class="comment-children">${children.map(c=>commentHTML(c,post,next)).join('')}</div>`:''}</div>`;
}
function replyForm(postId,parentId='') {return `<form class="reply-form" data-form="comment" data-post="${e(postId)}" data-parent="${e(parentId)}"><label class="sr-only" for="reply-${e(parentId||postId)}" hidden>Write an anonymous ${parentId?'reply':'comment'}</label><textarea id="reply-${e(parentId||postId)}" name="body" aria-label="Write an anonymous ${parentId?'reply':'comment'}" placeholder="${parentId?'Write an anonymous reply…':'Add to the conversation…'}" maxlength="3000" required></textarea><button class="button primary" type="submit">${parentId?'Reply':'Comment'}</button></form><p class="reply-note">No account needed · Appears immediately in this browser</p>`;}
function postHTML(post) {
  const expanded=expandedPosts.has(post.id), receipt=receiptFor(post.id);
  return `<article class="post" id="post-${e(post.id)}"><div class="post-header">${categoryBadge(post.category)}<div class="post-author"><span class="avatar">${icon(post.curated?'bookmark':'user')}</span><span>${post.curated?'Curated source':'Anonymous'}<br>${post.curated?'Demo source collection':e(timeLabel(post.created))}${post.edited?' · edited':''}</span></div></div>${post.example?'<span class="sample-label">Illustrative demo · not real resident testimony</span>':''}<h3 class="${post.example?'top-spaced':''}">${e(post.title)}</h3><div class="post-body">${e(post.body)}</div>${videoEmbed(post)}${sourceLink(post)}${post.attachments.length?`<div class="attachment-grid">${post.attachments.map(attachmentHTML).join('')}</div>`:''}<div class="post-actions"><button data-action="comments" data-id="${e(post.id)}" aria-expanded="${expanded}">${icon('message')}${post.comments.filter(c=>!c.deleted).length} comments</button><button data-action="report" data-id="${e(post.id)}">${icon('flag')}Report</button>${receipt?`<a class="text-button manage-action" href="${e(managementURL(post.id,receipt.token))}">${icon('edit')}Manage</a>`:''}</div>${expanded?`<section class="comments" aria-label="Comments on ${e(post.title)}">${post.comments.filter(c=>!c.parentId).map(c=>commentHTML(c,post)).join('')}${replyForm(post.id)}</section>`:''}</article>`;
}
function feedChips() {return `<div class="feed-toolbar" aria-label="Filter contributions"><button class="chip ${feedCategory==='all'?'active':''}" data-action="feed-filter" data-category="all" aria-pressed="${feedCategory==='all'}">All contributions</button>${Object.entries(categories).map(([id,c])=>`<button class="chip ${feedCategory===id?'active':''}" data-action="feed-filter" data-category="${id}" aria-pressed="${feedCategory===id}">${c.name}</button>`).join('')}</div>`;}
function filteredPosts() {const posts=state.posts.filter(p=>feedCategory==='all'||p.category===feedCategory);return posts.length?posts.map(postHTML).join(''):'<div class="empty"><h3>No contributions in this category yet</h3><p>Share the first source or experience.</p><button class="button primary" data-action="contribute">Contribute</button></div>';}
function renderFacility(parts) {
  const tab=parts[1]||'overview';
  main.innerHTML=`<div class="breadcrumb"><a href="#explore">Explore data centers</a><span>/</span>Tennessee<span>/</span>Memphis</div><div class="detail-head"><div><div class="detail-heading-meta"><span class="eyebrow">Facility profile · original Memphis site</span><span class="status"><i></i>Operating</span></div><h1>Colossus, Memphis</h1><p>${icon('pin')} Southwest Memphis, Tennessee · Operated by xAI</p></div><button class="button primary" data-action="contribute">${icon('plus')}Share a contribution</button></div>${mapPanel(true)}<nav class="detail-tabs" aria-label="Facility sections"><a class="${tab==='overview'?'active':''}" href="#facility">Overview</a><a class="${tab==='community'?'active':''}" href="#facility/community">Community <span class="muted">(${state.posts.length})</span></a><a class="${tab==='sources'?'active':''}" href="#facility/sources">Source library</a></nav>${tab==='community'?`${feedChips()}${filteredPosts()}`:tab==='sources'?renderSources():overviewHTML()}${demoNotice()}`;
  initMap(true);
  if(parts[2]) {expandedPosts.add(parts[2]); const el=$(`#post-${CSS.escape(parts[2])}`);if(el){el.outerHTML=postHTML(state.posts.find(p=>p.id===parts[2]));requestAnimationFrame(()=>$(`#post-${CSS.escape(parts[2])}`)?.scrollIntoView({behavior:'smooth',block:'start'}));}}
}
function overviewHTML() {
  return `<div class="detail-columns"><div><section class="surface"><h2>Details</h2><p class="body-copy">Colossus is an AI computing facility in a former Electrolux factory in southwest Memphis. This profile brings public records, reporting, and community contributions into one place, so readers can explore the benefits, concerns, and unanswered questions.</p><dl class="fact-grid"><div><dt>Operator / project</dt><dd>xAI · Colossus 1</dd></div><div><dt>Facility status</dt><dd>Operating</dd></div><div><dt>Public facility address</dt><dd>3231 Paul R Lowry Road<br>Memphis, TN 38109</dd></div><div><dt>Profile scope</dt><dd>Original Memphis facility<br>Excludes Colossus 2 / Southaven</dd></div></dl><p class="demo-notice">Address and facility details: ${external(sourceURLs.permit,'Shelby County permit record')}. Map pin: ${external(sourceURLs.map,'OpenStreetMap')} (approximate locator).</p></section><div class="perspectives"><section class="perspective"><h3>${icon('leaf')}Potential community benefits</h3><p>Tax revenue and investment in nearby neighborhoods are part of the public discussion. AP describes a policy directing a portion of city property-tax revenue from xAI to surrounding neighborhoods.</p>${external(sourceURLs.ap,'Read the reporting')}</section><section class="perspective concern"><h3>${icon('water')}Concerns & open questions</h3><p>Reporting and public records raise questions about turbine emissions, permitting, and water demand. Claims and company responses should be evaluated with their sources and dates.</p><a href="#facility/sources">Explore the source library</a></section></div><div class="section-heading"><div><h2>Start with the conversation</h2><p>Firsthand perspectives and source-backed contributions.</p></div><a href="#facility/community" class="text-button">View all</a></div>${state.posts.slice(0,2).map(postHTML).join('')}</div><aside class="detail-aside"><section class="surface"><h3>Build a fuller picture</h3><p>Have a local experience, a public record, or a useful article? Add it to this page.</p><button class="button primary top-spaced" data-action="contribute">${icon('plus')}Contribute anonymously</button></section><section class="surface"><h3>Read with context</h3><ul><li>Firsthand accounts reflect personal experiences.</li><li>Linked sources retain their original authorship.</li><li>Immediate publication does not mean verification.</li><li>Demo experiences are clearly marked.</li></ul></section><section class="surface aside-links"><h3>Useful starting points</h3>${external(sourceURLs.permit,`${icon('document')}County permit document`)}${external(sourceURLs.ap,`${icon('news')}Associated Press reporting`)}${external(sourceURLs.map,`${icon('map')}View on OpenStreetMap`)}</section></aside></div>${callout()}`;
}
function renderSources() {return `<section class="surface"><h2>Follow the source</h2><p class="body-copy">Original documents and reporting, collected for context. Publication dates and claims belong to the linked sources; this collection is not a real-time fact-checking service.</p><div class="source-list top-spaced">${state.posts.filter(p=>p.source).map(p=>`<div><h3 style="font-size:14px;margin-bottom:8px">${e(p.title)}</h3>${sourceLink(p)}</div>`).join('')}</div></section>`;}
function renderSaved() {
  const receipts=state.receipts.filter(r=>findItem(r.id));
  main.innerHTML=`<div class="eyebrow"><span class="short-line"></span>Your words, your control</div><h1 class="page-title">My contributions</h1><p class="page-description">Contributions made in this browser. Save your private management links to edit or delete your posts and comments. In this prototype, those links work only with this browser’s stored demo data.</p>${receipts.length?receipts.slice().reverse().map(r=>{const found=findItem(r.id);return `<article class="saved-item"><div><h3>${e(found.item.title||found.item.body.slice(0,85))}</h3><p>${r.kind==='comment'?'Comment':'Contribution'} · ${e(timeLabel(found.item.created))}</p></div><a class="button" href="${e(managementURL(r.id,r.token))}">${icon('edit')}Manage</a></article>`;}).join(''):`<div class="empty top-spaced"><h3>Your voice can start here</h3><p>No contributions from this browser yet. No account is needed.</p><button class="button primary" data-action="contribute">Share a contribution</button></div>`}${demoNotice()}`;
}
function renderAbout() {
  main.innerHTML=`<div class="eyebrow"><span class="short-line"></span>A student project, a shared idea</div><h1 class="page-title">The infrastructure is big.<br>The conversation should be open.</h1><p class="page-description">Data Centre explores what a community-built directory of US data centers could look like: experiences, evidence, benefits, and concerns, together.</p><div class="about-content"><section class="surface"><h2>What this demo does</h2><p>Explore one real facility, read linked reporting, add an anonymous contribution with files, and join threaded discussions. Publication is immediate. A private link lets you edit or delete your own contribution.</p><p>New facility requests are held for review. Posts and comments can be reported. The local demo moderation screen demonstrates review and removal.</p></section><section class="surface"><h2>Where your data goes</h2><p>This version saves submissions and files in IndexedDB, on this browser and device. Nothing is sent to a shared database. Clearing site data removes your contributions and management links. There are no accounts or email fields.</p><p>The map loads Leaflet and OpenStreetMap tiles; fonts load from Google Fonts. The facility photo loads from The Guardian’s image service. Those services receive normal browser requests. External links open the original websites. TikTok video posts use an embedded TikTok player, which receives normal browser requests when loaded. Videos do not autoplay.</p></section><section class="surface"><h2>Anonymous, with care</h2><p>No public name is requested. This does not promise untraceability: the hosting service and external providers may receive technical request information.</p><p>Do not include your home address, personal contact details, or identifying information. Images are re-encoded before saving to remove original metadata; PDFs and videos are not scrubbed. Visible content can still reveal identities.</p></section><section class="surface"><h2>Evidence and transparency</h2><p>Curated links point to original reporting and records. Illustrative resident posts are labeled and are not real testimony. Contributions are not automatically verified.</p><p>The facility profile covers the original Colossus site in Memphis. Nearby facilities should have separate profiles. Structured water and energy comparisons are deferred.</p><div class="aside-links">${external(sourceURLs.permit,`${icon('document')}Primary facility record`)}<button class="text-button" data-action="moderation">Open local demo moderation</button></div></section></div>${demoNotice()}`;
}
function findItem(id) {for(const post of state.posts){if(post.id===id)return {item:post,post:null,kind:'post'};const item=post.comments.find(c=>c.id===id&&!c.deleted);if(item)return {item,post,kind:'comment'};}return null;}
async function renderManage(parts) {
  main.innerHTML='<div class="empty"><h3>Checking management link…</h3></div>';
  const [,id,token]=parts, found=findItem(id);
  const expected=location.hash;
  const valid=found && token && await digest(token)===found.item.tokenHash;
  if(location.hash!==expected)return;
  if(!valid){main.innerHTML='<div class="empty"><h3>This management link is unavailable</h3><p>Check the complete link and use the browser where this demo contribution was created. Deleted contributions are no longer available.</p><a class="button" href="#saved">My contributions</a></div>';return;}
  activeToken={id,token};
  main.innerHTML=`<div class="manage-section"><a class="text-button" href="#saved">My contributions</a><h1 class="page-title">Manage your ${found.kind==='post'?'contribution':'comment'}</h1><p class="page-description">Only share this link with someone you trust. Anyone with access to this browser’s demo data and the link can manage this item.</p><form class="surface" data-form="manage" data-id="${e(id)}">${found.kind==='post'?`<label class="form-field"><span>Title</span><input name="title" value="${e(found.item.title)}" maxlength="160" required></label>`:''}<label class="form-field"><span>${found.kind==='post'?'Contribution':'Comment'}</span><textarea name="body" required maxlength="${found.kind==='post'?10000:3000}">${e(found.item.body)}</textarea></label>${found.kind==='post'?`<label class="form-field"><span>Source link (optional)</span><input type="url" name="source" value="${e(found.item.source)}" placeholder="https://…"></label><p class="body-copy">Existing attachments are preserved. Delete this contribution to remove its attachments.</p>`:''}<div class="error-text" role="alert"></div><div class="form-footer"><button type="button" class="button danger" data-action="delete" data-id="${e(id)}">Delete ${found.kind==='post'?'contribution':'comment'}</button><button class="button primary" type="submit">Save changes</button></div></form></div>`;
}
function destroyMap() {if(map){map.remove();map=null;mapMarker=null;mapTiles=null;}}
function showUSRegion(region='mainland') {
  if(!map)return;
  const bounds={mainland:[[24,-125],[50,-66]],alaska:[[51,-179],[72,-129]],hawaii:[[18.8,-160.8],[22.5,-154.5]]};
  map.fitBounds(bounds[region]||bounds.mainland,{padding:[22,35],animate:false});
  $$('.map-regions button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.region===region)));
}
function initMap(detail) {
  if(!window.L)return;
  const el=$('#facility-map');if(!el)return;
  el.innerHTML='';
  map=L.map(el,{scrollWheelZoom:true,zoomControl:true,zoomSnap:0.25});
  if(detail)map.setView([35.079,-90.128],11);else showUSRegion();
  let loaded=0;
  mapTiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
  mapTiles.on('tileload',()=>{loaded++;$('.tile-warning')?.remove();});
  mapTiles.on('tileerror',()=>{if(!loaded && !$('.tile-warning') && el.isConnected){const note=document.createElement('span');note.className='tile-warning';note.textContent='Street map unavailable. The facility marker still shows its approximate location.';el.parentElement.append(note);}});
  const markerIcon=L.divIcon({html:`<span class="facility-marker">${icon('building')}</span>`,className:'',iconSize:[35,35],iconAnchor:[17,35]});
  mapMarker=L.marker([35.0599,-90.1563],{icon:markerIcon,title:'Colossus, Memphis — open facility',alt:'Colossus data center in southwest Memphis'}).addTo(map).bindPopup('<strong>Colossus, Memphis</strong><br>Original xAI facility · Operating<br><a href="#facility">Explore facility</a>');
  if(!detail){
    const upcomingFacilities=[
      {name:'Google · The Dalles',location:'The Dalles, Oregon',coordinates:[45.6325,-121.2023]},
      {name:'Meta · Los Lunas',location:'Los Lunas, New Mexico',coordinates:[34.8303,-106.7801]}
    ];
    const upcomingIcon=L.divIcon({html:`<span class="facility-marker coming-soon-marker">${icon('building')}</span>`,className:'',iconSize:[35,35],iconAnchor:[17,35]});
    for(const facility of upcomingFacilities){
      const content=`<div class="coming-soon-content"><strong>${e(facility.name)}</strong><span>${e(facility.location)}</span><b>Page coming soon</b><span>We’re adding information about this data center.</span><small>Approximate campus location</small></div>`;
      const marker=L.marker(facility.coordinates,{icon:upcomingIcon,title:`${facility.name} — page coming soon`,alt:`${facility.name}, ${facility.location}. Page coming soon.`})
        .addTo(map)
        .bindTooltip(content,{direction:'top',offset:[0,-36],opacity:1,className:'coming-soon-tooltip'})
        .bindPopup(content,{className:'coming-soon-popup'});
      marker.on('click',()=>marker.closeTooltip());
      const element=marker.getElement();
      element?.addEventListener('focus',()=>marker.openTooltip());
      element?.addEventListener('blur',()=>marker.closeTooltip());
    }
  }
  el.parentElement.classList.add('map-ready');
  requestAnimationFrame(()=>map?.invalidateSize());
}
async function render() {
  const parts=(location.hash.slice(1)||'explore').split('/');
  const view=parts[0];currentView=view;
  destroyMap();blobURLs.forEach(url=>URL.revokeObjectURL(url));blobURLs=[];activeToken=null;
  $$('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===(view==='facility'?'explore':view==='manage'?'saved':view)));
  if(view==='facility')renderFacility(parts);
  else if(view==='saved')renderSaved();
  else if(view==='about')renderAbout();
  else if(view==='manage')await renderManage(parts);
  else renderExplore();
  document.title=`${view==='facility'?'Colossus, Memphis':view==='saved'?'My contributions':view==='about'?'About the project':view==='manage'?'Manage contribution':'all the data in one place'} — Data Centre`;
}
function openModal(title,description,body) {
  $('#modal-content').innerHTML=`<div class="modal-head"><div><h2 id="modal-title">${title}</h2>${description?`<p>${description}</p>`:''}</div><button class="close-button" data-action="close" aria-label="Close dialog">×</button></div><div class="modal-body">${body}</div>`;
  if(!modal.open)modal.showModal();
}
function contributionModal() {
  openModal('Add to the bigger picture','Colossus, Memphis · Anonymous contribution',`<form data-form="contribution"><label class="form-field"><span>What would you like to share?</span><select name="category">${Object.entries(categories).map(([key,c])=>`<option value="${key}">${c.name}</option>`).join('')}</select></label><label class="form-field"><span>Give your contribution a title</span><input name="title" placeholder="What should neighbors know?" maxlength="160" required></label><label class="form-field"><span>Your contribution</span><textarea name="body" placeholder="Share your experience or explain what this source adds to the conversation…" maxlength="10000" required></textarea><small>Distinguish personal observations from claims you found elsewhere.</small></label><label class="form-field"><span>Source or video link (optional)</span><input type="url" name="source" placeholder="https://…" maxlength="2000"></label><label class="form-field"><span>Attachments (optional)</span><div class="upload-zone"><input type="file" name="files" multiple accept="image/jpeg,image/png,image/webp,application/pdf,video/mp4,video/webm"><p>Images, PDFs, MP4 or WebM · Up to 3 files · 20 MB total</p></div><small>Images are re-encoded. PDF/video metadata is preserved. Check all files for identifying details.</small></label><div class="form-note">${icon('shield')}<span>No name, email, or account required. Your contribution appears immediately in this browser. Save the private link you receive to manage it.</span></div><div class="error-text" role="alert"></div><div class="form-footer"><button class="button" type="button" data-action="close">Cancel</button><button class="button primary" type="submit">Publish contribution</button></div></form>`);
}
function requestModal() {
  openModal('Put a data center on the map','New facility pages are reviewed before they are created.',`<form data-form="request"><label class="form-field"><span>Data center name</span><input name="name" maxlength="160" placeholder="Facility or project name" required></label><label class="form-field"><span>Operator (if known)</span><input name="operator" maxlength="160" placeholder="Company or organization"></label><div class="two-fields"><label class="form-field"><span>City</span><input name="city" maxlength="100" required></label><label class="form-field"><span>State</span><input name="state" maxlength="50" required></label></div><label class="form-field"><span>Facility status</span><select name="status"><option>Planned</option><option>Under construction</option><option>Operating</option><option>Unknown</option></select></label><label class="form-field"><span>Supporting source</span><input type="url" name="source" placeholder="https://…" maxlength="2000" required></label><label class="form-field"><span>Anything else? (optional)</span><textarea name="notes" maxlength="3000" placeholder="Share context that would help review this request."></textarea></label><div class="form-note">${icon('info')}This demo saves requests locally. The project owner can view them in the local demo moderation screen on this browser.</div><div class="error-text" role="alert"></div><div class="form-footer"><button type="button" class="button" data-action="close">Cancel</button><button type="submit" class="button primary">Submit request</button></div></form>`);
}
function receiptModal(id,token,kind) {
  const url=managementURL(id,token);
  openModal(`${kind==='comment'?'Comment':'Contribution'} published`,'Saved in this browser. No account needed.',`<div class="success-symbol">${icon('check')}</div><h3>Keep your private management link</h3><p>Use it to edit or delete this ${kind}. For this local demo, the link only works in this browser while its saved site data remains available.</p><input class="management-url" id="management-link" aria-label="Private management link" readonly value="${e(url)}"><p>You can also find it under <strong>My contributions</strong>.</p><div class="form-footer"><button class="button" data-action="copy">${icon('copy')}Copy link</button><button class="button primary" data-action="close">Done</button></div>`);
}
function reportModal(id) {openModal('Report this contribution','Reports do not remove content automatically.',`<form data-form="report" data-id="${e(id)}"><label class="form-field"><span>What is the concern?</span><select name="reason"><option>Spam or advertising</option><option>Harassment or harmful content</option><option>Personal or identifying information</option><option>Misleading or unsupported claim</option><option>Other concern</option></select></label><label class="form-field"><span>Additional context (optional)</span><textarea name="details" maxlength="3000"></textarea></label><div class="form-note">${icon('info')}In this prototype, reports are saved for review in this browser’s local demo moderation screen.</div><div class="error-text" role="alert"></div><div class="form-footer"><button type="button" class="button" data-action="close">Cancel</button><button type="submit" class="button primary">Submit report</button></div></form>`);}
function moderationModal() {
  openModal('Local demo moderation','Demonstration only · this is not a protected admin dashboard.',`<p>Only this browser’s reports and requests appear here. A production site would restrict these controls to an authenticated moderator.</p><h3 class="top-spaced">Reports (${state.reports.length})</h3>${state.reports.length?state.reports.map(r=>{const item=findItem(r.target);return `<article class="moderation-item"><strong>${e(r.reason)}</strong><p>${e(item?.item.title||item?.item.body?.slice(0,100)||'Content already removed')}</p>${r.details?`<p>${e(r.details)}</p>`:''}<div class="form-footer"><button class="button" data-action="dismiss-report" data-id="${e(r.id)}">Dismiss</button>${item?`<button class="button danger" data-action="moderator-remove" data-id="${e(r.target)}">Remove content</button>`:''}</div></article>`;}).join(''):'<p>No reports in this browser.</p>'}<h3 class="top-spaced">Facility requests (${state.requests.length})</h3>${state.requests.length?state.requests.map(r=>`<article class="moderation-item"><strong>${e(r.name)}</strong> <span class="request-status">${e(r.reviewed?'Reviewed':'Pending review')}</span><p>${e(r.city)}, ${e(r.state)} · ${e(r.operator||'Operator unknown')} · ${e(r.status)}</p>${external(r.source,'Open supporting source','class="text-button"')}<p>${e(r.notes)}</p>${r.reviewed?'':`<button class="button" data-action="review-request" data-id="${e(r.id)}">Mark reviewed</button>`}</article>`).join(''):'<p>No facility requests yet.</p>'}`);
}
async function prepareAttachments(list) {
  const files=[...list];
  if(files.length>3)throw new Error('Please choose no more than 3 files.');
  if(files.reduce((sum,f)=>sum+f.size,0)>20*1024*1024)throw new Error('Attachments must total 20 MB or less.');
  const accepted=['image/jpeg','image/png','image/webp','application/pdf','video/mp4','video/webm'];
  const result=[];
  for(const file of files){
    if(!accepted.includes(file.type))throw new Error('Supported formats: JPEG, PNG, WebP, PDF, MP4, and WebM.');
    let blob=file,type=file.type,name=file.name;
    if(type.startsWith('image/')){
      let bitmap;
      try {bitmap=await createImageBitmap(file);}catch {throw new Error('An image could not be read. Try a different image file.');}
      const scale=Math.min(1,2400/Math.max(bitmap.width,bitmap.height));
      const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
      canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
      blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
      if(!blob)throw new Error('Could not prepare image. Please try another file.');
      type='image/png';name=file.name.replace(/\.[^.]+$/,'')+'.png';
    }
    result.push({id:uid(),name,type,blob});
  }
  if(result.reduce((sum,f)=>sum+f.blob.size,0)>20*1024*1024)throw new Error('Prepared images exceed 20 MB. Try fewer or smaller images.');
  return result;
}
function requiredText(data,name) {const value=String(data.get(name)||'').trim();if(!value)throw new Error('Please fill out all required fields with meaningful text.');return value;}
function validateSource(value) {const text=String(value||'').trim();if(text&&!safeURL(text))throw new Error('Use a complete http:// or https:// source link.');return text;}
function removeItem(next,id) {
  const post=next.posts.find(p=>p.id===id);
  if(post){next.posts=next.posts.filter(p=>p.id!==id);next.receipts=next.receipts.filter(r=>r.id!==id&&!post.comments.some(c=>c.id===r.id));}
  else for(const p of next.posts){const c=p.comments.find(c=>c.id===id);if(c){c.deleted=true;c.body='';delete c.tokenHash;next.receipts=next.receipts.filter(r=>r.id!==id);}}
  next.reports=next.reports.filter(r=>r.target!==id);
}
document.addEventListener('submit',async event=>{
  const form=event.target.closest('[data-form]');if(!form)return;event.preventDefault();
  const submit=form.querySelector('button[type="submit"]');if(submit?.disabled)return;
  if(submit)submit.disabled=true;
  const originalText=submit?.textContent;if(submit)submit.textContent='Saving…';
  const errorEl=$('.error-text',form);if(errorEl)errorEl.textContent='';
  try{
    const data=new FormData(form),next=structuredClone(state),kind=form.dataset.form;
    if(kind==='contribution'){
      const title=requiredText(data,'title'),body=requiredText(data,'body'),source=validateSource(data.get('source'));
      const category=String(data.get('category'));if(!categories[category])throw new Error('Choose a valid contribution type.');
      const attachments=await prepareAttachments(form.elements.files.files);
      const id=uid(),token=newToken();
      next.posts.unshift({id,title,body,source,sourceName:source?new URL(source).hostname:'',category,attachments,comments:[],created:new Date().toISOString(),tokenHash:await digest(token)});
      next.receipts.push({id,token,kind:'post'});await saveState(next);
      feedCategory='all';location.hash='facility/community';await render();receiptModal(id,token,'contribution');
    }else if(kind==='comment'){
      const body=requiredText(data,'body'),post=next.posts.find(p=>p.id===form.dataset.post);
      if(!post)throw new Error('This contribution no longer exists.');
      const parentId=form.dataset.parent||null;if(parentId&&!post.comments.some(c=>c.id===parentId))throw new Error('The parent comment no longer exists.');
      const id=uid(),token=newToken();
      post.comments.push({id,body,parentId,created:new Date().toISOString(),tokenHash:await digest(token)});
      next.receipts.push({id,token,kind:'comment'});await saveState(next);
      expandedPosts.add(post.id);replyTargets.delete(post.id);
      const scroll=scrollY;await render();scrollTo(0,scroll);receiptModal(id,token,'comment');
    }else if(kind==='request'){
      next.requests.push({id:uid(),name:requiredText(data,'name'),operator:String(data.get('operator')||'').trim(),city:requiredText(data,'city'),state:requiredText(data,'state'),status:String(data.get('status')),source:validateSource(requiredText(data,'source')),notes:String(data.get('notes')||'').trim(),created:new Date().toISOString(),reviewed:false});
      await saveState(next);modal.close();toast('Request saved locally for review. No new page has been published.');
    }else if(kind==='report'){
      if(!findItem(form.dataset.id))throw new Error('This content is no longer available.');
      next.reports.push({id:uid(),target:form.dataset.id,reason:String(data.get('reason')),details:String(data.get('details')||'').trim(),created:new Date().toISOString()});
      await saveState(next);modal.close();toast('Report saved in the local demo review queue.');
    }else if(kind==='manage'){
      const found=findItem(form.dataset.id);
      if(!found||!activeToken||activeToken.id!==form.dataset.id||await digest(activeToken.token)!==found.item.tokenHash)throw new Error('The management link is invalid.');
      let target=next.posts.find(p=>p.id===form.dataset.id);if(!target)for(const p of next.posts){target=p.comments.find(c=>c.id===form.dataset.id);if(target)break;}
      target.body=requiredText(data,'body');target.edited=new Date().toISOString();
      if(found.kind==='post'){target.title=requiredText(data,'title');target.source=validateSource(data.get('source'));target.sourceName=target.source?new URL(target.source).hostname:'';}
      await saveState(next);await render();toast('Changes saved in this browser.');
    }
  }catch(error){if(errorEl)errorEl.textContent=error.message;else toast(error.message);}
  finally{if(submit){submit.disabled=false;submit.textContent=originalText;}}
});
document.addEventListener('click',async event=>{
  const button=event.target.closest('[data-action]');if(!button)return;
  const action=button.dataset.action,id=button.dataset.id;
  try{
    if(action==='contribute')contributionModal();
    else if(action==='request')requestModal();
    else if(action==='close')modal.close();
    else if(action==='help')openModal('A working concept, built around people','One real data center. A collaborative idea.',`<p>This student project demonstrates a community directory using the original Colossus facility in Memphis. You can publish posts, upload attachments, comment, and manage your contributions without an account.</p><div class="form-note">${icon('info')}Demo data is saved only in this browser. Other visitors won’t see your submissions. Real resident testimony has not been fabricated; illustrative posts are labeled.</div><div class="form-footer"><a class="button" href="#about" data-action="close">Read about privacy</a><button class="button primary" data-action="close">Got it</button></div>`);
    else if(action==='facility')location.hash='facility';
    else if(action==='map-region'){if(map)showUSRegion(button.dataset.region);else toast('The interactive US map needs an internet connection.');}
    else if(action==='recenter'){if(map){if(currentView==='facility')map.setView([35.0599,-90.1563],12);else showUSRegion();}else toast('Street map needs an internet connection. Open the facility card for details.');}
    else if(action==='feed-filter'){feedCategory=button.dataset.category;const scroll=scrollY;await render();scrollTo(0,scroll);}
    else if(action==='comments'){expandedPosts.has(id)?expandedPosts.delete(id):expandedPosts.add(id);const scroll=scrollY;await render();scrollTo(0,scroll);}
    else if(action==='reply'){replyTargets.set(button.dataset.post,id);expandedPosts.add(button.dataset.post);const scroll=scrollY;await render();scrollTo(0,scroll);$(`#reply-${CSS.escape(id)}`)?.focus({preventScroll:true});}
    else if(action==='report')reportModal(id);
    else if(action==='moderation')moderationModal();
    else if(action==='copy'){
      const input=$('#management-link');input.select();
      try{await navigator.clipboard.writeText(input.value);toast('Private management link copied.');}catch{toast('Select and copy the highlighted link.');}
    }else if(action==='delete'){
      if(!activeToken||activeToken.id!==id)return;
      openModal('Delete this contribution?','This removes it from this browser’s saved demo.',`<p>${findItem(id)?.kind==='post'?'The post, its attachments, and its discussion will be removed.':'The comment will be removed. Existing replies will remain in the discussion.'}</p><div class="form-footer"><button class="button" data-action="close">Keep it</button><button class="button danger" data-action="confirm-delete" data-id="${e(id)}">Delete permanently</button></div>`);
    }else if(action==='confirm-delete'){
      const found=findItem(id);if(!found||!activeToken||activeToken.id!==id||await digest(activeToken.token)!==found.item.tokenHash)throw new Error('Invalid management link.');
      const next=structuredClone(state);removeItem(next,id);await saveState(next);modal.close();location.hash='saved';toast('Deleted from this browser.');
    }else if(action==='dismiss-report'){
      const next=structuredClone(state);next.reports=next.reports.filter(r=>r.id!==id);await saveState(next);moderationModal();
    }else if(action==='moderator-remove'){
      openModal('Remove reported content?','Local demonstration of moderator removal.',`<p>The content will be removed from this browser’s demo data.</p><div class="form-footer"><button class="button" data-action="moderation">Cancel</button><button class="button danger" data-action="confirm-moderator-remove" data-id="${e(id)}">Remove content</button></div>`);
    }else if(action==='confirm-moderator-remove'){
      const next=structuredClone(state);removeItem(next,id);await saveState(next);await render();moderationModal();toast('Content removed locally.');
    }else if(action==='review-request'){
      const next=structuredClone(state),request=next.requests.find(r=>r.id===id);if(request)request.reviewed=true;await saveState(next);moderationModal();
    }
  }catch(error){toast(error.message);}
});
modal.addEventListener('click',event=>{if(event.target===modal){const rect=modal.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)modal.close();}});
window.addEventListener('hashchange',()=>{render();if(!location.hash.split('/')[2])scrollTo(0,0);});
hydrateIcons();
(async()=>{
  try{
    db=await openDB();state=await loadState();
    if(!state){state=initialState();await saveState(state);}
    else if((state.contentRevision || 0)<3){
      const next=structuredClone(state);
      const oldSample=next.posts.find(post=>post.id==='sample-experience');
      if(oldSample){
        const replacement=initialState().posts.find(post=>post.id==='sample-experience');
        Object.assign(oldSample,{category:replacement.category,title:replacement.title,body:replacement.body,source:replacement.source,sourceName:replacement.sourceName,example:false,curated:true});
        const existingIds=new Set(oldSample.comments.map(comment=>comment.id));
        oldSample.comments.push(...replacement.comments.filter(comment=>!existingIds.has(comment.id)));
      }
      next.contentRevision=3;
      await saveState(next);
    }
  }
  catch(error){console.error('Local storage unavailable:',error);storageError=true;state=initialState();}
  await render();
})();
