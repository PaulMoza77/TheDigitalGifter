(()=>{'use strict';
const by=id=>document.getElementById(id);
const isDemo=/^\/celebrate\/demo(?:\/index\.html|\/)?$/.test(location.pathname);
const canonical=location.origin+location.pathname.replace(/\/$/,'');
const key='tdg.celebrate.analytics-consent.v1';
let enabled=false, loaded=false;
const params=new URLSearchParams(location.search);
const sourceHint=(params.get('utm_source')||'').toLowerCase();
const knownSources=['google','bing','facebook','instagram','meta','chatgpt','perplexity','reddit','newsletter','direct'];
const knownMediums=['cpc','paid_social','organic','referral','email','social','direct'];
const ref=(()=>{try{return new URL(document.referrer).hostname.toLowerCase()}catch{return ''}})();
const refSource=ref.includes('chatgpt.com')?'chatgpt':ref.includes('perplexity.ai')?'perplexity':ref.includes('google.')?'google':ref.includes('bing.com')?'bing':ref.includes('facebook.com')?'facebook':ref.includes('instagram.com')?'instagram':ref.includes('reddit.com')?'reddit':'direct';
const acquisitionSource=knownSources.includes(sourceHint)?sourceHint:refSource;
const mediumHint=(params.get('utm_medium')||'').toLowerCase();
const acquisitionMedium=knownMediums.includes(mediumHint)?mediumHint:refSource==='direct'?'direct':['google','bing'].includes(refSource)?'organic':'referral';
const read=()=>{try{return localStorage.getItem(key)}catch{return null}};
function track(action, fields={}){
 if(!enabled||isDemo)return;
 const data={page_location:canonical,page_referrer:'',send_to:'G-YF2GRM2TL4',acquisition_source:acquisitionSource,acquisition_medium:acquisitionMedium,...fields};
 window.gtag?.('event',action,data);
}
function boot(){if(loaded||isDemo)return;loaded=true;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
 window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-YF2GRM2TL4';document.head.appendChild(s);
 window.gtag('js',new Date());window.gtag('config','G-YF2GRM2TL4',{send_page_view:false,page_location:canonical,page_referrer:'',allow_google_signals:false,allow_ad_personalization_signals:false,allow_enhanced_conversions:false});
 track('celebrate_landing_view');
}
function consent(v){try{localStorage.setItem(key,v)}catch{} enabled=v==='granted';if(enabled){boot();window.gtag?.('consent','update',{analytics_storage:'granted'})}else{window.gtag?.('consent','update',{analytics_storage:'denied'})}if(by('consentPanel'))by('consentPanel').hidden=true;}
function payload(){return {n:(by('name')?.value.trim()||'Emma').slice(0,40),o:by('occasion')?.value==='anniversary'?'anniversary':'birthday',s:['warm','night','party'].includes(by('style')?.value)?by('style').value:'warm'}}
function shareURL(){return location.origin+'/celebrate/demo#'+encodeURIComponent(JSON.stringify(payload()))}
if(isDemo){try{const p=JSON.parse(decodeURIComponent(location.hash.slice(1)));if(typeof p.n==='string')by('name').value=p.n.slice(0,40);if(['birthday','anniversary'].includes(p.o))by('occasion').value=p.o;if(['warm','night','party'].includes(p.s))by('style').value=p.s;by('apply').click();history.replaceState(null,'',location.pathname)}catch{}return;}
if(by('consentPanel'))by('consentPanel').hidden=read()!==null;
by('cookieSettings')?.addEventListener('click',()=>{by('consentPanel').hidden=!by('consentPanel').hidden});
by('allowAnalytics')?.addEventListener('click',()=>consent('granted'));
by('denyAnalytics')?.addEventListener('click',()=>consent('denied'));
if(read()==='granted'){enabled=true;boot()}
let steps=0;by('next')?.addEventListener('click',()=>{steps++;track('celebrate_demo_step',{step:((steps-1)%4)+1});if(steps%4===0)track('celebrate_demo_complete')});
by('apply')?.addEventListener('click',()=>{steps=0;track('celebrate_personalized',{occasion:payload().o,style:payload().s})});
by('restart')?.addEventListener('click',()=>{steps=0;track('celebrate_demo_restart')});
document.querySelectorAll('.pick').forEach((b,i)=>b.addEventListener('click',()=>track('celebrate_plan_interest',{plan:['signature','unforgettable','legacy'][i]||'other'})));
by('copyLink')?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(shareURL());by('shareStatus').textContent='Link copied. Send it to someone you love!';track('celebrate_share',{method:'copy'})}catch{by('shareStatus').textContent='Copy this link: '+shareURL()}});
by('nativeShare')?.addEventListener('click',async()=>{try{if(navigator.share){await navigator.share({title:'A little surprise for you',url:shareURL()});track('celebrate_share',{method:'native'})}else by('copyLink').click()}catch{}});
})();
