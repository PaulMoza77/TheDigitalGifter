import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const base='https://www.thedigitalgifter.com';
const pages=[
['/celebrate','Personalized digital birthday surprises','Give them a birthday they’ll never forget.','Create an interactive birthday surprise for someone you love. Try a free personalized demo, explore the reveal and share it with a link.','For a partner, friend or family member.'],
['/celebrate/long-distance-birthday','Long-distance birthday surprise','Make the distance disappear.','Create a birthday surprise for a partner who lives far away. Share an interactive reveal by message, wherever they are.','For a boyfriend, girlfriend or partner living abroad.'],
['/celebrate/group-birthday','Group birthday surprise','Bring their favorite people together.','Explore a group birthday tribute concept with memories, messages and a celebration movie. Try the interactive reveal for free; collaborative uploads are planned.','For family organizers and milestone birthdays.'],
['/celebrate/birthday-website','Birthday surprise website','A birthday deserves its own little universe.','Personalize an interactive birthday website demo and share a link. Explore a birthday reveal before buying anything; hosted private event pages are planned.','For friends and family creating a special birthday moment.'],
['/celebrate/anniversary','Anniversary surprise online','Celebrate the story only you two share.','Create an interactive anniversary surprise demo for your partner and share it through a link.','For couples celebrating an anniversary.'],
['/celebrate/last-minute-gift','Last-minute digital birthday gift','A meaningful surprise, even at the last minute.','Make a free personalized birthday reveal in your browser and send it as a link. No shipping and no payment required for the demo.','For anyone looking for an instant online surprise.']
];
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const root=readFileSync('public/preview/celebrate.html','utf8')
 .replace(/<section class="faq">[\s\S]*?<\/section>/,'')
 .replace(/by\('shareDemo'\)\.onclick=async\(\)=>[\s\S]*?;render\(\)\}\)\(\);/,'render()})();')
 .replace(/\/images\/occasions\/([a-z-]+)\.png/g,'/celebrate/media/$1.webp')
 .replace('Invite the people who matter. Collect secret messages, photos and videos without asking guests to install anything.','Planned group experience: invite loved ones to contribute photos and messages.')
 .replace('Open a personal adventure with virtual candles, shared memories, a quiz and the messages waiting inside.','Try the four-chapter reveal; premium quizzes and personal memories are planned.')
 .replace('Bring the celebration home with a downloadable movie and a private digital keepsake.','Planned premium experience: a downloadable film and keepsake.');
const tailored={
 '/celebrate/long-distance-birthday':['A surprise from across the world','Add their first name, choose a style and share the reveal by WhatsApp, iMessage or email. Send it at the moment their birthday begins. No shipping or app installation.'],
 '/celebrate/group-birthday':['Start with a shared moment','Try the reveal together as a family. Our planned group tools will let an organizer collect messages and clips from guests through one link, then export a keepsake movie. The free demo does not accept uploads.'],
 '/celebrate/birthday-website':['Your celebration in a link','Choose an occasion and style, add a first name and open the sample reveal. Send the resulting link to your recipient. Private hosted pages, RSVP and galleries are planned premium features.'],
 '/celebrate/anniversary':['A little reminder of your story','Choose Anniversary in the personalization form, then send the reveal on the date you celebrate. Future premium editions will include a photo timeline and music.'],
 '/celebrate/last-minute-gift':['No delivery deadline','Open the free preview, personalize the first name and tap Copy demo link. It opens immediately in a browser. No payment or account is required for this version.'],
 '/celebrate':['How your surprise comes together','Choose a name, occasion and style. Preview four chapters, then send the demo link to someone you love. Premium collaborative media and extended exports are in development.']
};
const commonFAQ=[
['What is Celebrate?','An interactive digital surprise you can personalize in your browser. The current free demo includes a four-chapter reveal; premium media and group tools are planned.'],
['Who can I send it to?','A partner, friend or family member celebrating a birthday or anniversary.'],
['How do I send it?','Personalize the demo and use Copy demo link, or share it directly from your phone. Anyone with the link can open the demo; do not include sensitive information.'],
['Is it free?','The current demo is free. The proposed premium packages are previews only; no payment is accepted yet.'],
['Are photos or videos uploaded?','Not in this demo. The recipient first name, occasion and style are encoded in the share link fragment, not stored by our server.']
];
const links=pages.map(([p,t])=>'<a href="'+p+'">'+esc(t)+'</a>').join(' · ');
const faq=commonFAQ.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('');
const shared='<section class="tile" id="personalSharePanel"><h3>Send a little happiness.</h3><p>Create a shareable demo link containing only the first name, occasion and style. Anyone with the link can view it; it is not password protected.</p><div class="actions"><button id="copyLink">Copy demo link</button><button class="secondary" id="nativeShare">Share demo</button></div><p id="shareStatus" role="status" class="note"></p></section>';
const consent='<footer><button class="secondary" id="cookieSettings">Cookie settings</button><div id="consentPanel" hidden><p>Allow optional analytics to help improve this product? No recipient names or share contents are sent. This choice applies to Celebrate.</p><button id="allowAnalytics">Allow analytics</button> <button class="secondary" id="denyAnalytics">Decline</button></div></footer>';
for(const [path,title,h1,desc,audience] of pages){
let html=root.replace('<meta name="robots" content="noindex,nofollow"><title>Celebrate — The Digital Gifter | Concept preview</title>', '<meta name="robots" content="index,follow"><meta name="description" content="'+esc(desc)+'"><link rel="canonical" href="'+base+path+'"><meta property="og:type" content="website"><meta property="og:title" content="'+esc(title)+' | The Digital Gifter"><meta property="og:description" content="'+esc(desc)+'"><meta property="og:url" content="'+base+path+'"><meta property="og:image" content="'+base+'/celebrate/cover.png"><meta name="twitter:card" content="summary_large_image"><title>'+esc(title)+' | The Digital Gifter</title><script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'WebPage',name:title,description:desc,url:base+path,isPartOf:{'@type':'WebSite',name:'The Digital Gifter',url:base}})+'</script>');
html=html.replace('Give them a birthday they\'ll never forget.',esc(h1)).replace("Bring their favorite people, memories, wishes and surprises together in one beautiful experience. Even when you can't all be there.",esc(desc)+' '+esc(audience)).replace('Interactive concept · no purchases','Free interactive preview').replace('No sign-up or payment in this demonstration.','No sign-up or payment required.').replace('Concept only — no checkout, live uploads or money collection.','Free demo — premium checkout, live uploads and money collection are not available.');
html=html.replace('<section id="packages">',shared+'<section id="packages">');
html=html.replace('</main>', '<section class="tile"><h2>'+esc(tailored[path][0])+'</h2><p>'+esc(tailored[path][1])+'</p></section><section class="tile"><h2>Questions? Here’s what you need to know.</h2>'+faq+'</section><nav aria-label="More celebration ideas" style="margin:30px 0">'+links+' · <a href="/">All occasions</a></nav></main>');
html=html.replace('</body>',consent+'<script src="/celebrate/celebrate.js" defer></script></body>');
if(path==='/celebrate/anniversary')html=html.replace('<option value="birthday">Birthday</option><option value="anniversary">Anniversary</option>','<option value="birthday">Birthday</option><option value="anniversary" selected>Anniversary</option>');
const out='public'+path;mkdirSync(out,{recursive:true});writeFileSync(out+'/index.html',html);
}
let demo=root.replace('</head>','<style>.hero{grid-template-columns:1fr;margin:10px auto}.hero>div:first-child,main>section:not(.hero){display:none}header small{display:none}.phone{width:min(100%,520px);max-width:520px;min-height:520px}</style></head>').replace('<title>Celebrate — The Digital Gifter | Concept preview</title>','<meta name="referrer" content="no-referrer"><title>Your surprise | The Digital Gifter</title>').replace('</body>','<script src="/celebrate/celebrate.js" defer></script></body>');
writeFileSync('public/celebrate/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(([p])=>'<url><loc>'+base+p+'</loc></url>').join('')+'</urlset>');
mkdirSync('public/celebrate/demo',{recursive:true});writeFileSync('public/celebrate/demo/index.html',demo);
