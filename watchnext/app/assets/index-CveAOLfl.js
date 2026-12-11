(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(e||={});var t=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},n=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,r=r=>{let i=r.CapacitorCustomPlatform||null,a=r.Capacitor||{},o=a.Plugins=a.Plugins||{},s=()=>i===null?n(r):i.name,c=()=>s()!==`web`,l=e=>!!(ee.get(e)?.platforms.has(s())||u(e)),u=e=>a.PluginHeaders?.find(t=>t.name===e),d=e=>r.console.error(e),ee=new Map;return a.convertFileSrc||=e=>e,a.getPlatform=s,a.handleError=d,a.isNativePlatform=c,a.isPluginAvailable=l,a.registerPlugin=(n,r={})=>{let c=ee.get(n);if(c)return console.warn(`Capacitor plugin "${n}" already registered. Cannot register plugins twice.`),c.proxy;let l=s(),d=u(n),f,te=async()=>(!f&&l in r?f=f=typeof r[l]==`function`?await r[l]():r[l]:i!==null&&!f&&`web`in r&&(f=f=typeof r.web==`function`?await r.web():r.web),f),ne=(r,i)=>{if(d){let e=d?.methods.find(e=>i===e.name);if(e)return e.rtype===`promise`?e=>a.nativePromise(n,i.toString(),e):(e,t)=>a.nativeCallback(n,i.toString(),e,t);if(r)return r[i]?.bind(r)}else if(r)return r[i]?.bind(r);else throw new t(`"${n}" plugin is not implemented on ${l}`,e.Unimplemented)},re=r=>{let i,a=(...a)=>{let o=te().then(o=>{let s=ne(o,r);if(s){let e=s(...a);return i=e?.remove,e}throw new t(`"${n}.${r}()" is not implemented on ${l}`,e.Unimplemented)});return r===`addListener`&&(o.remove=async()=>i()),o};return a.toString=()=>`${r.toString()}() { [capacitor code] }`,Object.defineProperty(a,"name",{value:r,writable:!1,configurable:!1}),a},ie=re(`addListener`),ae=re(`removeListener`),oe=(e,t)=>{let n=ie({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await ae({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},se=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return d?oe:ie;case`removeListener`:return ae;default:return re(t)}}});return o[n]=se,ee.set(n,{name:n,proxy:se,platforms:new Set([...Object.keys(r),...d?[l]:[]])}),se},a.Exception=t,a.DEBUG=!!a.DEBUG,a.isLoggingEnabled=!!a.isLoggingEnabled,a},i=(e=>e.Capacitor=r(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),a=i.registerPlugin,o=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(t=`not implemented`){return new i.Exception(t,e.Unimplemented)}unavailable(t=`not available`){return new i.Exception(t,e.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},s=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),c=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),l=class extends o{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=c(n).trim(),r=c(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=s(e.key),n=s(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};a(`CapacitorCookies`,{web:()=>new l});var u=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),d=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},ee=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,f=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=d(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},te=class extends o{async request(e){let t=f(e,e.webFetchExtra),n=ee(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await u(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};a(`CapacitorHttp`,{web:()=>new te});var ne;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(ne||={});var re;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(re||={});var ie=class extends o{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};a(`SystemBars`,{web:()=>new ie});var ae=`modulepreload`,oe=function(e,t){return new URL(e,t).href},se={},ce={},le=function(e){return e.pathname.endsWith(`.css`)},ue=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},de=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=oe(t,n);let r=s(t),i=le(r);return ue(se,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?ce[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:ae,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete ce[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(ce[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},fe=a(`App`,{web:()=>de(()=>import(`./web-D5kD1cKs.js`).then(e=>new e.AppWeb),[],import.meta.url)}),pe=10751,me=10762,p=e=>typeof e==`string`&&/^\d{4}-\d{2}-\d{2}$/.test(e),m=(e,t=2e3)=>typeof e==`string`?e.slice(0,t):``,he=e=>typeof e==`number`&&Number.isFinite(e)?e:0,ge=/^(\/[A-Za-z0-9_-]+|https:\/\/(static\.tvmaze\.com|s4\.anilist\.co)(\/[A-Za-z0-9_-]+)+)\.(jpg|jpeg|png)$/,_e=/^https:\/\/upload\.wikimedia\.org\/wikipedia\/(en|commons)(\/[\w.,%()!~+-]+)+\.(jpe?g|png|webp)$/i,h=e=>typeof e==`string`&&e.length<600&&(ge.test(e)||_e.test(e))?e:``,ve=e=>e.startsWith(`/`)?`https://image.tmdb.org/t/p/w342${e}`:e;function g(e=new Date){let t=e=>String(e).padStart(2,`0`);return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function _(e,t){let n=new Date(`${e}T00:00:00Z`);return n.setUTCDate(n.getUTCDate()+t),n.toISOString().slice(0,10)}var ye=(e,t)=>Math.round((Date.parse(t)-Date.parse(e))/864e5);function v(e,t){let n=ye(t,e);return n===0?`today`:n===1?`tomorrow`:n>1?`in ${n} days`:``}function be(e,t){let n=t??e?.media_type;if(n!==`movie`&&n!==`tv`||!Number.isInteger(e?.id)||e.adult===!0)return null;let r=m(n===`movie`?e.title:e.name,200);if(!r)return null;let i=n===`movie`?e.release_date:e.first_air_date,a=Array.isArray(e.genre_ids)?e.genre_ids:Array.isArray(e.genres)?e.genres.map(e=>e?.id):[];return{key:`${n}:${e.id}`,kind:n,id:e.id,name:r,date:p(i)?i:``,poster:h(e.poster_path),overview:m(e.overview),genres:a.filter(e=>Number.isInteger(e)),score:Math.round(he(e.vote_average)*10)/10}}function xe(e,t){return(Array.isArray(e?.results)?e.results:[]).map(e=>be(e,t)).filter(e=>e!==null)}function Se(e,t,n,r,i,a=1){let o={include_adult:`false`,page:String(a)},s=n===`movie`?`primary_release_date`:`first_air_date`;return t===`coming`?(o.sort_by=`popularity.desc`,o[`${s}.gte`]=_(i,1),o[`${s}.lte`]=_(i,365)):t===`top`?(o.sort_by=`vote_average.desc`,o[`vote_count.gte`]=`300`):(o.sort_by=`popularity.desc`,o[`${s}.lte`]=i),e===`anim`?r?n===`movie`?(o.with_genres=`16|${pe}`,o.certification_country=`US`,o[`certification.lte`]=`PG`):o.with_genres=String(me):o.with_genres=`16`:o.without_genres=n===`movie`?`16`:`16,${me}`,{path:`/discover/${n}`,params:o}}function Ce(e){let t=(Array.isArray(e?.Ratings)?e.Ratings:[]).find(e=>e?.Source===`Rotten Tomatoes`)?.Value,n=e?.imdbRating;return{imdb:typeof n==`string`&&/^\d+(\.\d)?$/.test(n)?n:``,rt:typeof t==`string`&&/^\d{1,3}%$/.test(t)?t:``}}function we(e){let t=e.key.split(`:`)[0];return!e.id||t===`own`?[]:t===`tvm`?[[`TVmaze`,`https://www.tvmaze.com/shows/${e.id}`]]:t===`ani`?[[`AniList`,`https://anilist.co/anime/${e.id}`]]:t===`wd`?[[`Wikidata`,`https://www.wikidata.org/wiki/Q${e.id}`]]:[[`TMDB`,`https://www.themoviedb.org/${e.kind}/${e.id}`]]}var Te=`https://danger-khan.github.io/watchnext`;function Ee(e,t){let n=encodeURIComponent(e.name);return[[`IMDb`,/^tt\d+$/.test(t)?`https://www.imdb.com/title/${t}/`:`https://www.imdb.com/find/?q=${n}`],[`Rotten Tomatoes`,`https://www.rottentomatoes.com/search?search=${n}`],...we(e)]}function De(e,t,n,r){let i=e.find(e=>e.key===t.key);if(n===null)return e.filter(e=>e.key!==t.key);let a={...i,...t,status:n};return n===`watched`?a.watchedOn=i?.watchedOn??r:delete a.watchedOn,i?e.map(e=>e.key===t.key?a:e):[...e,a]}var y=(e,t,n)=>e.map(e=>e.key===t?{...e,...n}:e),Oe=(e,t)=>e.filter(e=>e.status===`want`&&!(e.date>t)),ke=e=>e.filter(e=>e.status===`watching`);function Ae(e,t){let n=[];for(let r of e)r.date>t&&r.status!==`watched`?n.push({entry:r,date:r.date,label:r.kind===`tv`?`First episode`:`Release`}):r.nextDate&&r.nextDate>=t&&n.push({entry:r,date:r.nextDate,label:r.nextLabel||`New episode`});return n.sort((e,t)=>e.date.localeCompare(t.date))}var je=e=>e.filter(e=>e.status===`watched`).sort((e,t)=>(t.watchedOn??``).localeCompare(e.watchedOn??``));function Me(e,t,n,r){let i=Oe(e,r),a=i.findIndex(e=>e.key===t);if(a<0)return e;let o=n===`top`?0:a+n;if(o<0||o>=i.length||o===a)return e;let s=new Set(i.map(e=>e.key)),[c]=i.splice(a,1);i.splice(o,0,c);let l=0;return e.map(e=>s.has(e.key)?i[l++]:e)}function Ne(e){if(!e||typeof e!=`object`)return null;let t=e.kind===`movie`||e.kind===`tv`?e.kind:null,n=[`want`,`watching`,`watched`].includes(e.status)?e.status:null,r=m(e.key,60),i=m(e.name,200);if(!t||!n||!i||!/^((movie|tv|tvm|ani):\d+|wd:Q\d+|own:[a-z0-9]+)$/.test(r))return null;let a={key:r,kind:t,status:n,name:i,id:Number.isInteger(e.id)?e.id:0,date:p(e.date)?e.date:``,poster:h(e.poster),overview:m(e.overview),genres:Array.isArray(e.genres)?e.genres.filter(e=>Number.isInteger(e)):[],score:he(e.score)};return p(e.watchedOn)&&(a.watchedOn=e.watchedOn),Number.isInteger(e.myRating)&&e.myRating>=1&&e.myRating<=10&&(a.myRating=e.myRating),e.note&&(a.note=m(e.note,1e3)),p(e.nextDate)&&(a.nextDate=e.nextDate),e.nextLabel&&(a.nextLabel=m(e.nextLabel,60)),a}var Pe=e=>JSON.stringify({app:`watchnext`,v:1,entries:e});function Fe(e){let t=JSON.parse(e);if(t?.app!==`watchnext`||!Array.isArray(t.entries))throw Error(`Not a WatchNext backup`);let n=new Set,r=[];for(let e of t.entries){let t=Ne(e);t&&!n.has(t.key)&&(n.add(t.key),r.push(t))}return r}var Ie=[{id:`netflix`,name:`Netflix`,wikidata:907311,channel:/^Netflix$/,anilist:`Netflix`,tmdb:`8`,films:!0},{id:`prime`,name:`Prime Video`,wikidata:4740856,channel:/^(Amazon )?Prime Video$/,anilist:`Amazon Prime Video`,tmdb:`9|119`,films:!0},{id:`crunchyroll`,name:`Crunchyroll`,wikidata:1142035,channel:/^Crunchyroll$/,anilist:`Crunchyroll`,tmdb:`283`,films:!1},{id:`disney`,name:`Disney+`,wikidata:54958752,channel:/^Disney\+$/,anilist:`Disney Plus`,tmdb:`337`,films:!1},{id:`apple`,name:`Apple TV`,wikidata:62446736,channel:/^Apple TV\+?$/,anilist:``,tmdb:`350`,films:!0},{id:`hbo`,name:`HBO Max`,wikidata:65359104,channel:/^(HBO )?Max$/,anilist:``,tmdb:`1899`,films:!1},{id:`hulu`,name:`Hulu`,wikidata:1630304,channel:/^Hulu$/,anilist:`Hulu`,tmdb:`15`,films:!1},{id:`paramount`,name:`Paramount+`,wikidata:27903045,channel:/^Paramount\+$/,anilist:``,tmdb:`2303|2616|531`,films:!1}],Le=(e,t)=>Ie.filter(n=>e===`anim`?t||n.anilist!==``:n.id!==`crunchyroll`&&(e===`tv`||t||n.films)),Re=[`netflix.com`,`crunchyroll.com`,`primevideo.com`,`amazon.com`,`disneyplus.com`,`tv.apple.com`,`hbomax.com`,`max.com`,`hbo.com`,`hulu.com`,`paramountplus.com`,`hidive.com`,`tubitv.com`,`youtube.com`,`adultswim.com`,`peacocktv.com`,`bbc.co.uk`,`iq.com`,`bilibili.tv`,`themoviedb.org`];function b(e,t){let n=typeof e==`string`?e.slice(0,40):``;if(!n)return null;try{let e=new URL(String(t)),r=e.hostname.replace(/^www\./,``),i=/^https?:$/.test(e.protocol)&&!e.username&&!e.port&&Re.some(e=>r===e||r.endsWith(`.${e}`));return e.protocol=`https:`,{name:n,url:i?e.href:``}}catch{return{name:n,url:``}}}function x(e){let t=new Map;for(let n of e)n&&!t.get(n.name)?.url&&t.set(n.name,n);return[...t.values()].slice(0,8)}var ze=e=>/-([A-Z]{2})\b/.exec(e)?.[1]??`US`,S=e=>typeof e==`string`&&/^\d{4}-\d{2}-\d{2}/.test(e)?e.slice(0,10):``,C=(e,t=200)=>typeof e==`string`?e.slice(0,t):``,Be={amp:`&`,lt:`<`,gt:`>`,quot:`"`,"#39":`'`,apos:`'`,nbsp:` `},Ve=e=>C(e,4e3).replace(/<[^>]*>/g,` `).replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g,(e,t)=>Be[t]).replace(/\s+/g,` `).trim().slice(0,2e3);function w(e){return!Number.isInteger(e?.id)||!C(e.name)?null:{key:`tvm:${e.id}`,kind:`tv`,id:e.id,name:C(e.name),date:S(e.premiered),poster:h(e.image?.medium),overview:Ve(e.summary),genres:[],score:typeof e.rating?.average==`number`?e.rating.average:0}}var He=e=>e?.type===`Animation`||Array.isArray(e?.genres)&&e.genres.includes(`Anime`),Ue=e=>Array.isArray(e?.genres)&&e.genres.includes(`Adult`);function We(e,t){let n=(Array.isArray(e)?e:[]).filter(e=>!He(e)&&!Ue(e));return n.sort((e,n)=>t===`top`?(n.rating?.average??0)-(e.rating?.average??0):(n.weight??0)-(e.weight??0)),n.slice(0,60).map(w).filter(e=>e!==null)}var Ge=e=>C(e?.webChannel?.name||e?.network?.name,60),Ke=e=>x([b(Ge(e),e?.officialSite)]),qe=(e,t)=>e.filter(e=>t.channel.test(C(e?.webChannel?.name))&&!He(e)&&!Ue(e)).map(w).filter(e=>e!==null);function Je(e,t,n){let r=new Map,i=(Array.isArray(e)?e:[]).filter(e=>S(e?.airdate)>=t).sort((e,t)=>String(e.airdate).localeCompare(String(t.airdate)));for(let e of i){let t=e.show??e._embedded?.show;if(!t||(n?!n.channel.test(C(t.webChannel?.name)):(t.weight??0)<80)||He(t)||Ue(t))continue;let i=w(t);i&&!r.has(i.key)&&r.set(i.key,{...i,nextDate:S(e.airdate),nextLabel:`Season ${Number(e.season)||1}, episode ${Number(e.number)||1}`})}return[...r.values()]}var Ye=`id isAdult title{english romaji} startDate{year month day} coverImage{large} averageScore description(asHtml:false)`;function Xe(e){let t=[`type:ANIME`,`isAdult:false`,e.movie?`format_in:[MOVIE]`:`format_in:[TV,ONA,TV_SHORT]`,e.kids?`tag_in:["Kids"]`:``,e.service?.anilist?`licensedBy_in:[${JSON.stringify(e.service.anilist)}]`:``,e.search?`search:$search`:``,e.search?`sort:SEARCH_MATCH`:e.view===`top`?`sort:SCORE_DESC`:`sort:POPULARITY_DESC`,!e.search&&e.view===`coming`?`status:NOT_YET_RELEASED`:``].filter(Boolean).join(`,`);return{query:`query${e.search?`($page:Int,$search:String)`:`($page:Int)`}{Page(page:$page,perPage:30){media(${t}){${Ye}}}}`,variables:e.search?{page:e.page,search:e.search}:{page:e.page}}}var Ze=e=>({query:`query($id:Int){Media(id:$id,type:ANIME){${Ye} format episodes duration status genres idMal externalLinks{site url type} nextAiringEpisode{airingAt episode}}}`,variables:{id:e}}),Qe=e=>x((Array.isArray(e?.externalLinks)?e.externalLinks:[]).filter(e=>e?.type===`STREAMING`).map(e=>b(e.site,e.url)).filter(e=>e?.url));function $e(e,t){let n=C(e?.title?.english||e?.title?.romaji);if(!Number.isInteger(e?.id)||e.isAdult!==!1||!n)return null;let r=e.startDate??{},i=e=>String(e).padStart(2,`0`);return{key:`ani:${e.id}`,kind:t?`movie`:`tv`,id:e.id,name:n,date:r.year&&r.month&&r.day?`${r.year}-${i(r.month)}-${i(r.day)}`:``,poster:h(e.coverImage?.large),overview:Ve(e.description),genres:[16],score:typeof e.averageScore==`number`?e.averageScore/10:0}}var T=/^Q\d+$/;function et(e,t){return`SELECT ?f ?fLabel ?fDescription (MIN(?d) AS ?date) (SAMPLE(?i) AS ?imdb) (SAMPLE(?m) AS ?mins) (SAMPLE(?w1) AS ?netflix) (SAMPLE(?w2) AS ?prime) (SAMPLE(?w3) AS ?apple) ?n WHERE {
    ${e}
    OPTIONAL { ?f wdt:P345 ?i. } OPTIONAL { ?f wdt:P2047 ?m. }
    OPTIONAL { ?f wdt:P1874 ?w1. } OPTIONAL { ?f wdt:P8055 ?w2. } OPTIONAL { ?f wdt:P9586 ?w3. }
    SERVICE wikibase:label { bd:serviceParam wikibase:language "en,mul". }
  } GROUP BY ?f ?fLabel ?fDescription ?n ${t}`}function tt(e,t){let[n,r]=e===`coming`?[_(t,1),_(t,120)]:[_(t,-90),t];return`SELECT ?f ?fLabel ?fDescription ?date ?imdb ?n WHERE {
    { SELECT ?f ?n (MIN(?d) AS ?date) WHERE {
        hint:Query hint:optimizer "None".
        ?f wdt:P577 ?d. hint:Prior hint:rangeSafe true.
        FILTER(?d >= "${n}T00:00:00Z"^^xsd:dateTime && ?d <= "${r}T00:00:00Z"^^xsd:dateTime)
        ?f wdt:P31 wd:Q11424; wikibase:sitelinks ?n. FILTER(?n > ${e===`coming`?1:4}) # upcoming films have few pages yet
        FILTER NOT EXISTS { ?f wdt:P577 ?earlier. FILTER(?earlier < "${n}T00:00:00Z"^^xsd:dateTime) }
      } GROUP BY ?f ?n ORDER BY DESC(?n) LIMIT 40 }
    OPTIONAL { ?f wdt:P345 ?imdb. }
    SERVICE wikibase:label { bd:serviceParam wikibase:language "en,mul". }
  }`}function nt(e,t,n){let r=`wd:Q${e.wikidata}`;return`SELECT ?f ?fLabel ?fDescription ?date ?imdb ?n WHERE {
    { SELECT ?f ?n (MIN(?d) AS ?date) WHERE {
        ?f wdt:P750 ${r}; wdt:P31 wd:Q11424; wdt:P577 ?d; wikibase:sitelinks ?n.
        FILTER NOT EXISTS { ?f wdt:P750 ?other. FILTER(?other != ${r}) }
      } GROUP BY ?f ?n HAVING(MIN(?d) ${t===`coming`?`>= "${_(n,1)}T00:00:00Z"`:`>= "2015-01-01T00:00:00Z"`}^^xsd:dateTime ${t===`coming`?``:`&& MIN(?d) <= "${n}T23:59:59Z"^^xsd:dateTime`}) ORDER BY DESC(?n) LIMIT 40 }
    OPTIONAL { ?f wdt:P345 ?imdb. }
    SERVICE wikibase:label { bd:serviceParam wikibase:language "en,mul". }
  }`}var rt=e=>`SELECT DISTINCT ?tvm ?n WHERE { ?f wdt:P449 wd:Q${e.wikidata}; wdt:P8600 ?tvm; wikibase:sitelinks ?n. } ORDER BY DESC(?n) LIMIT 90`,it=e=>[...new Set((e?.results?.bindings??[]).map(e=>Number(e?.tvm?.value)).filter(e=>Number.isInteger(e)&&e>0))];function at(e){return et(`BIND(wd:Q${Math.trunc(e)} AS ?f) ?f wikibase:sitelinks ?n. OPTIONAL { ?f wdt:P577 ?d. }`,`LIMIT 1`)}var E=e=>/^[\w.]{3,60}$/.test(e?.value??``)?e.value:``;function ot(e){let t=Array.isArray(e?.results?.bindings)?e.results.bindings:[],n=[];for(let e of t){let t=C(e.f?.value,100).split(`/`).pop()??``,r=C(e.fLabel?.value);if(!T.test(t)||!r||T.test(r)||n.some(e=>e.title.key===`wd:${t}`))continue;let i=C(e.imdb?.value,20);n.push({title:{key:`wd:${t}`,kind:`movie`,id:Number(t.slice(1)),name:r,date:S(e.date?.value),poster:``,overview:C(e.fDescription?.value,500),genres:[],score:0},imdbId:/^tt\d+$/.test(i)?i:``,minutes:Math.round(Number(e.mins?.value))||0,watch:x([E(e.netflix)?b(`Netflix`,`https://www.netflix.com/title/${E(e.netflix)}`):null,E(e.prime)?b(`Prime Video`,`https://www.amazon.com/gp/video/detail/${E(e.prime)}`):null,E(e.apple)?b(`Apple TV`,`https://tv.apple.com/movie/${E(e.apple)}`):null])})}return n}var st=/^(upcoming |\d{4} ).{0,60}\bfilm\b|\bfilm (directed )?by\b/i;function ct(e){return(Array.isArray(e?.search)?e.search:[]).filter(e=>T.test(e?.id)&&st.test(e.description??``)&&!/\b(series|festival|director|producer|score|soundtrack)\b/i.test(e.description)&&C(e.label)).map(e=>({key:`wd:${e.id}`,kind:`movie`,id:Number(e.id.slice(1)),name:C(e.label),date:``,poster:``,overview:C(e.description,500),genres:[],score:0}))}function lt(e){let t=new Map;for(let[n,r]of Object.entries(e?.entities??{})){let e=C(r?.sitelinks?.enwiki?.title,300);T.test(n)&&e&&t.set(e,`wd:${n}`)}return t}function ut(e,t){let n=new Map,r=Array.isArray(e?.query?.pages)?e.query.pages:[];for(let e of r){let r=t.get(e?.title),i=e?.thumbnail,a=h(C(i?.source,900).split(`?`)[0]);r&&a&&i.height>i.width*1.15&&n.set(r,a)}return n}var D={get answered(){return localStorage.getItem(`wn.online`)!==null},get allowed(){return localStorage.getItem(`wn.online`)===`yes`},set(e){localStorage.setItem(`wn.online`,e?`yes`:`no`)}},dt=``,O={get builtIn(){return dt!==``},get own(){return localStorage.getItem(`wn.tmdb`)??``},get tmdb(){return this.own||dt},get omdb(){return localStorage.getItem(`wn.omdb`)??``},set(e,t){localStorage.setItem(`wn.tmdb`,e.trim()),localStorage.setItem(`wn.omdb`,t.trim())}},ft=e=>O.tmdb?`TMDB`:e===`movie`?`Wikidata`:e===`tv`?`TVmaze`:`AniList`;async function k(e,t={}){if(!D.allowed)throw Error(`Online access is off. Turn it on in Settings.`);let n;try{n=await fetch(e,{...t,credentials:`omit`,referrerPolicy:`no-referrer`,signal:AbortSignal.timeout(6e4)})}catch{throw Error(`No connection. Your saved list still works.`)}if(n.status===401)throw Error(`The key was not accepted. Check it in Settings.`);if(n.status===429)throw Error(`Too many requests just now. Wait a minute and try again.`);if(!n.ok)throw Error(`The service answered ${n.status}. Try again.`);return n.json()}async function pt(e,t={}){let n=O.tmdb;if(!n)throw Error(`This title came from TMDB. Add a TMDB key in Settings to open it.`);let r=new URL(`https://api.themoviedb.org/3${e}`);for(let[e,n]of Object.entries(t))r.searchParams.set(e,n);let i=n.startsWith(`eyJ`);return i||r.searchParams.set(`api_key`,n),k(r,i?{headers:{Authorization:`Bearer ${n}`}}:{})}var A=e=>k(`https://api.tvmaze.com${e}`);async function mt(e){return(await k(`https://graphql.anilist.co`,{method:`POST`,headers:{"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify(e)})).data}var ht=e=>k(`https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(e)}`),gt=(e,t)=>k(`https://${e}/w/api.php?${new URLSearchParams({format:`json`,formatversion:`2`,origin:`*`,...t})}`);async function _t(e){let t=e.filter(e=>e.key.startsWith(`wd:`)&&!e.poster).slice(0,50);if(!t.length)return{titles:e,ok:!0};try{let n=lt(await gt(`www.wikidata.org`,{action:`wbgetentities`,ids:t.map(e=>e.key.slice(3)).join(`|`),props:`sitelinks`,sitefilter:`enwiki`}));if(!n.size)return{titles:e,ok:!0};let r=ut(await gt(`en.wikipedia.org`,{action:`query`,prop:`pageimages`,piprop:`thumbnail`,pithumbsize:`330`,pilicense:`any`,pilimit:`50`,titles:[...n.keys()].join(`|`)}),n);return{titles:e.map(e=>r.has(e.key)?{...e,poster:r.get(e.key)}:e),ok:!0}}catch{return{titles:e,ok:!1}}}async function vt(e,t){let n=`wn.cache.wd3.${e}${t?`.${t.id}`:``}`;try{let e=JSON.parse(localStorage.getItem(n)??`null`);if(e&&D.allowed&&Date.now()-e.at<216e5)return e.titles}catch{}let{titles:r,ok:i}=await _t(ot(await ht(t?nt(t,e,g()):tt(e,g()))).map(e=>e.title));return t&&e!==`coming`||r.sort((t,n)=>e===`coming`?t.date.localeCompare(n.date):n.date.localeCompare(t.date)),i&&localStorage.setItem(n,JSON.stringify({at:Date.now(),titles:r})),r}var yt=(e,t)=>(e?.Page?.media??[]).map(e=>$e(e,t)).filter(e=>e!==null),bt=18;async function xt(e,t){let n=`wn.cache.shows.${e.id}`,r=[];try{let e=JSON.parse(sessionStorage.getItem(n)??`null`);Array.isArray(e)&&D.allowed&&(r=e)}catch{}r.length||(r=it(await ht(rt(e))),sessionStorage.setItem(n,JSON.stringify(r)));let i=await Promise.allSettled(r.slice((t-1)*bt,t*bt).map(e=>A(`/shows/${e}`))),a=i.flatMap(e=>e.status===`fulfilled`?[e.value]:[]);if(i.length&&!a.length)throw i[0].reason;return{titles:qe(a,e),more:r.length>t*bt}}var St=`US`;async function Ct(e,t,n,r,i,a){let o=g();if(O.tmdb){let s=Se(e,t,n,r,o,i),c=async e=>xe(await pt(s.path,a?{...s.params,with_watch_providers:a.tmdb,watch_region:e}:s.params),n),l=ze(navigator.language),u=i>1?St:l,d=await c(u);return a&&i===1&&!d.length&&l!==`US`&&(u=`US`,d=await c(u)),St=u,{titles:d,more:d.length>=20&&i<5,country:a&&u}}if(e===`movie`)return{titles:await vt(t===`coming`?`coming`:`popular`,a),more:!1};if(e===`tv`){if(t!==`coming`&&a){let e=await xt(a,i);return t===`top`&&e.titles.sort((e,t)=>t.score-e.score),e}if(t!==`coming`)return{titles:We(await A(`/shows?page=${i-1}`),t),more:i<4};let e=Array.from({length:a?14:5},(e,t)=>_(o,t));return{titles:Je((await Promise.all(e.flatMap(e=>[A(`/schedule/web?date=${e}`),...a?[]:[A(`/schedule?country=US&date=${e}`)]]))).flat(),o,a),more:!1}}let s=yt(await mt(Xe({view:t,movie:n===`movie`,kids:r,page:i,service:a})),n===`movie`);return{titles:s,more:s.length>=30&&i<5}}async function wt(e,t,n){if(O.tmdb){let r=xe(await pt(`/search/${t}`,{query:n,include_adult:`false`}),t);return e===`anim`?r.filter(e=>e.genres.includes(16)):r}if(e===`movie`){let e=new URL(`https://www.wikidata.org/w/api.php`);return e.search=new URLSearchParams({action:`wbsearchentities`,search:n,language:`en`,type:`item`,limit:`40`,format:`json`,origin:`*`}).toString(),(await _t(ct(await k(e)))).titles}if(e===`tv`){let e=await A(`/search/shows?q=${encodeURIComponent(n)}`);return(Array.isArray(e)?e:[]).map(e=>w(e.show)).filter(e=>e!==null)}let r=t===`movie`;return yt(await mt(Xe({view:`popular`,movie:r,kids:!1,page:1,search:n})),r)}var Tt=e=>typeof e==`string`&&/^\d{4}-\d{2}-\d{2}$/.test(e)?e:``,Et=e=>typeof e==`string`&&/^tt\d+$/.test(e)?e:``,j=()=>Error(`This title has no details.`);async function Dt(e){let t=e.key.split(`:`)[0];if(t===`tvm`){let t=await A(`/shows/${e.id}?embed[]=cast&embed[]=nextepisode`),n=w(t);if(!n)throw j();let r=t._embedded?.nextepisode;return{title:n,facts:[(t.genres??[]).join(`, `),t.averageRuntime?`${t.averageRuntime} min`:``,String(t.status??``)].filter(Boolean),cast:(t._embedded?.cast??[]).slice(0,8).map(e=>String(e.person?.name??``)),imdbId:Et(t.externals?.imdb),nextDate:Tt(r?.airdate),nextLabel:r?`Season ${Number(r.season)}, episode ${Number(r.number)}`:``,watch:Ke(t)}}if(t===`ani`){let t=(await mt(Ze(e.id)))?.Media,n=$e(t,t?.format===`MOVIE`);if(!n)throw j();let r=t.nextAiringEpisode;return{title:n,facts:[(t.genres??[]).join(`, `),t.duration?`${t.duration} min`:``,t.episodes>1?`${t.episodes} episodes`:``].filter(Boolean),cast:[],imdbId:``,nextDate:r?g(new Date(r.airingAt*1e3)):``,nextLabel:r?`Episode ${Number(r.episode)}`:``,watch:Qe(t)}}if(t===`wd`){let t=ot(await ht(at(e.id)))[0];if(!t)throw j();let[n]=(await _t([t.title])).titles;return{title:n,facts:t.minutes?[`${t.minutes} min`]:[],cast:[],imdbId:t.imdbId,nextDate:``,nextLabel:``,watch:t.watch}}let n=await pt(`/${e.kind}/${e.id}`,{append_to_response:`external_ids,credits,watch/providers`}),r=be(n,e.kind);if(!r)throw j();let i=n.next_episode_to_air,a=Number(n.number_of_seasons)||0,o=n[`watch/providers`]?.results?.[ze(navigator.language)];return{title:r,facts:[Array.isArray(n.genres)?n.genres.map(e=>e.name).join(`, `):``,n.runtime?`${n.runtime} min`:``,a?`${a} season${a>1?`s`:``}`:``,String(n.status||``)].filter(Boolean),cast:(n.credits?.cast??[]).slice(0,8).map(e=>String(e.name)),imdbId:Et(String(n.imdb_id||n.external_ids?.imdb_id||``)),nextDate:Tt(i?.air_date),nextLabel:i?`Season ${Number(i.season_number)}, episode ${Number(i.episode_number)}`:``,watch:x((Array.isArray(o?.flatrate)?o.flatrate:[]).map(e=>b(e?.provider_name,o.link)))}}async function Ot(e){if(!O.omdb||!e)return{imdb:``,rt:``};try{let t=new URL(`https://www.omdbapi.com/`);return t.searchParams.set(`apikey`,O.omdb),t.searchParams.set(`i`,e),Ce(await k(t))}catch{return{imdb:``,rt:``}}}var M=[{id:`neon`,name:`Neon Grid`,about:`Cyber city`,bg:`#0b0720`,card:`#1a1240`,line:`#4b2f9a`,ink:`#f2eeff`,muted:`#b3a6e0`,accent:`#22e5ff`,second:`#ff3ec8`,icon:`zap`},{id:`galaxy`,name:`Galaxy`,about:`Deep space`,bg:`#050a1c`,card:`#101b3d`,line:`#2c4079`,ink:`#eef4ff`,muted:`#9fb2de`,accent:`#ffd166`,second:`#7aa2ff`,icon:`moon-star`},{id:`lava`,name:`Lava Arcade`,about:`Boss level`,bg:`#170806`,card:`#2c100b`,line:`#6e2a1a`,ink:`#fff1ea`,muted:`#dca695`,accent:`#ff8a1f`,second:`#ff3b3b`,icon:`flame`},{id:`forest`,name:`Forest Quest`,about:`Adventure map`,bg:`#05130c`,card:`#0d2619`,line:`#245c3c`,ink:`#eafff2`,muted:`#98c9ab`,accent:`#7dff6b`,second:`#ffd54a`,icon:`trees`},{id:`space`,name:`Space`,about:`Star map`,bg:`#02030c`,card:`#0c1030`,line:`#3d478f`,ink:`#f4f6fb`,muted:`#b0b8d8`,accent:`#9db2ff`,second:`#e58bff`,icon:`rocket`},{id:`aurora`,name:`Dark Aurora`,about:`Northern lights`,bg:`#0b1220`,card:`#151f30`,line:`#2f4460`,ink:`#f1f5f9`,muted:`#a3b3c8`,accent:`#2fe0f5`,second:`#8ef0b0`,icon:`sparkles`},{id:`blueprint`,name:`Blueprint`,about:`Master plan`,bg:`#0b2f5c`,card:`#0e3970`,line:`#4f80b8`,ink:`#f4f9ff`,muted:`#c3d6ee`,accent:`#e8f4ff`,second:`#8fd0ff`,icon:`ruler`},{id:`city`,name:`Live City`,about:`Night streets`,bg:`#17301f`,card:`#263042`,line:`#55658a`,ink:`#f4f6fb`,muted:`#c0c8dc`,accent:`#b9b4ff`,second:`#ffd166`,icon:`building-2`},{id:`factory`,name:`Factory Floor`,about:`Steel and sparks`,bg:`#23272c`,card:`#333941`,line:`#69737e`,ink:`#f7f8fa`,muted:`#cdd3da`,accent:`#ffc247`,second:`#ff9a4d`,icon:`factory`},{id:`neuron`,name:`Neurons`,about:`Inside the mind`,bg:`#1c0710`,card:`#3a1220`,line:`#85344e`,ink:`#fff1f5`,muted:`#e2b4c2`,accent:`#ff9ab5`,second:`#ffb86b`,icon:`brain`},{id:`pcb`,name:`PCB Board`,about:`Circuit run`,bg:`#07301f`,card:`#121817`,line:`#4a5c55`,ink:`#f2fbf7`,muted:`#b3c7be`,accent:`#5fe3a1`,second:`#f4cf5c`,icon:`cpu`},{id:`river`,name:`Forest River`,about:`Pine valley`,bg:`#0c2415`,card:`#17331f`,line:`#4a7a3f`,ink:`#f1fbf3`,muted:`#b2d0b8`,accent:`#7fd4ff`,second:`#a8ec7a`,icon:`sprout`},{id:`tree`,name:`Tree Roots`,about:`Underground quest`,bg:`#2a1b10`,card:`#3b2817`,line:`#86603c`,ink:`#fff6ec`,muted:`#dcc3a8`,accent:`#b6e26b`,second:`#ffc078`,icon:`toy-brick`}],N=()=>M.find(e=>e.id===localStorage.getItem(`wn.theme`))??M[0];function kt(e){e&&localStorage.setItem(`wn.theme`,e);let t=N(),n=document.documentElement;n.dataset.theme=t.id;for(let e of[`bg`,`card`,`line`,`ink`,`muted`,`accent`,`second`])n.style.setProperty(`--${e}`,t[e])}var At=a(`Widgets`),jt=()=>i.getPlatform()===`android`;function Mt(e,t){return{next:[...ke(e).map(e=>({name:e.name,date:``,note:`Watching`})),...Oe(e,t).map(e=>({name:e.name,date:``,note:``}))].slice(0,5),coming:Ae(e,t).slice(0,5).map(e=>({name:e.entry.name,date:e.date,note:e.label}))}}function P(e){if(!jt())return;let t=N(),n=JSON.stringify({...Mt(e,g()),bg:t.card,ink:t.ink,accent:t.accent});At.update({data:n}).catch(()=>{})}var Nt=e=>At.pin({kind:e}),Pt=new URL(`under-construction-Bxucq6_n.png`,import.meta.url).href,Ft=`7 December 2026`,It=`Engr. Imaad Ullah Khan Yameen, Peshawar, Pakistan`,Lt=`yameenimaad@gmail.com`,Rt=`
<p><b>Effective date:</b> ${Ft}<br><b>Developer:</b> ${It}</p>
<h3>In short</h3>
<p>WatchNext has no account, no ads, no analytics and no tracking. The developer has no server and receives nothing from the app.</p>
<h3>Kept on your device</h3>
<p>Your list (titles, status, order, dates watched, ratings and notes), your settings, and any TMDB or OMDb keys you enter. The app is excluded from Android cloud backup and phone transfer, so keep your own copy with the backup button.</p>
<h3>Sent over the internet, only if you allow online access</h3>
<ul>
<li><b>TVmaze</b> (tvmaze.com), <b>AniList</b> (anilist.co) and <b>Wikidata</b> (wikidata.org) receive your searches and the lists and titles you open or refresh. Pictures load from TVmaze and AniList. For film pictures, the app may ask <b>Wikipedia</b> (wikipedia.org) for the page of a film you see in a list.</li>
<li><b>TMDB</b> (themoviedb.org), when the app has a TMDB key, receives the same, plus the key. Poster pictures load from TMDB.</li>
<li><b>OMDb</b> (omdbapi.com), only if you add its key, receives the IMDb number of a title you open and your OMDb key.</li>
</ul>
<p>Like any website, these services also see your internet (IP) address. Their own privacy policies apply. Ratings and notes you write are never sent.</p>
<p>Buttons that open a website (such as IMDb or Rotten Tomatoes) ask first, then open your browser. That site's own rules, ads and cookies apply there.</p>
<h3>Advertising</h3>
<p>The app shows no advertisements and contains no advertising software. A banner space is reserved and shows only a built-in picture. This policy will change before any advertising is added.</p>
<p>Home screen widgets, if you add them, show titles from your list where anyone who sees your screen can read them. Widgets send nothing and show no ads.</p>
<h3>Permissions</h3>
<p>Internet only. The app asks for no camera, location, contacts, storage or notification permission.</p>
<h3>Your choices</h3>
<p>Turn online access off at any time in Settings; your saved list still works. Remove titles in the app. Clearing the app's data or uninstalling it deletes everything it keeps on the device.</p>
<h3>Children</h3>
<p>The app does not collect information about anyone. The Kids only switch is a content filter, not a parental control; an adult should supervise children.</p>
<h3>Changes and contact</h3>
<p>Changes will be shown here with a new date. Contact: ${Lt}</p>`,zt=`
<p><b>Effective date:</b> ${Ft}<br><b>Developer:</b> ${It}</p>
<h3>Using the app</h3>
<p>WatchNext helps you keep track of movies and shows. It does not play, stream or download them. Use it lawfully and for your own personal, non-commercial purposes. By using it you accept these terms.</p>
<h3>Information from others</h3>
<p>Titles, pictures, dates and scores come from TVmaze, AniList, Wikidata, Wikipedia, TMDB and OMDb and may be wrong, incomplete or out of date. Release dates and where a title can be watched differ by country and can change. WatchNext does not play or copy films; it only links to other services.</p>
<p>This product uses the TMDB API but is not endorsed or certified by TMDB. Scores come from OMDb (CC BY-NC 4.0). WatchNext is not affiliated with IMDb or Rotten Tomatoes. Names and pictures belong to their owners.</p>
<h3>Your keys</h3>
<p>If you add your own TMDB or OMDb keys you must follow those services' terms. Keep your keys private. A service may limit or withdraw access.</p>
<h3>Content and children</h3>
<p>Descriptions and pictures may not suit every age. The Kids only switch relies on third-party age ratings and genres and cannot guarantee suitability.</p>
<h3>No warranty</h3>
<p>The app is provided as it is, without warranty. As far as the law allows, the developer is not liable for loss caused by using it, including a lost list. Keep your own backup.</p>
<h3>Changes and contact</h3>
<p>The app and these terms may change; changes will be shown here with a new date. Contact: ${Lt}</p>`,Bt=new Map(Object.entries(Object.assign({"./assets/icons/arrow-down.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-arrow-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 5v14" />
  <path d="m19 12-7 7-7-7" />
</svg>
`,"./assets/icons/bookmark.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-bookmark"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
</svg>
`,"./assets/icons/brain.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-brain"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 18V5" />
  <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
  <path d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294" />
  <path d="M17.996 5.125a4 4 0 0 1 2.526 5.77" />
  <path d="M18 18a4 4 0 0 0 2-7.465" />
  <path d="M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517" />
  <path d="M6 18a4 4 0 0 1-2-7.465" />
  <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
</svg>
`,"./assets/icons/building-2.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-building-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 12h4" />
  <path d="M10 8h4" />
  <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
  <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />
  <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
</svg>
`,"./assets/icons/calendar-clock.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-calendar-clock"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 2v3" />
  <path d="M17 15.5v1.7l1 .625" />
  <path d="M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935" />
  <path d="M3 9h9.873" />
  <path d="M8 2v3" />
  <circle cx="17" cy="17" r="5" />
</svg>
`,"./assets/icons/calendar.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-calendar"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 2v3" />
  <path d="M16 2v3" />
  <rect x="3" y="3" width="18" height="18" rx="2" />
  <path d="M3 9h18" />
</svg>
`,"./assets/icons/check.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`,"./assets/icons/chevron-down.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-chevron-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 9 6 6 6-6" />
</svg>
`,"./assets/icons/chevron-up.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-chevron-up"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m18 15-6-6-6 6" />
</svg>
`,"./assets/icons/chevrons-up.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-chevrons-up"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m17 11-5-5-5 5" />
  <path d="m17 18-5-5-5 5" />
</svg>
`,"./assets/icons/clapperboard.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-clapperboard"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12.296 3.464 3.02 3.956" />
  <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" />
  <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  <path d="m6.18 5.276 3.1 3.899" />
</svg>
`,"./assets/icons/copy.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-copy"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
</svg>
`,"./assets/icons/cpu.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-cpu"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 20v2" />
  <path d="M12 2v2" />
  <path d="M17 20v2" />
  <path d="M17 2v2" />
  <path d="M2 12h2" />
  <path d="M2 17h2" />
  <path d="M2 7h2" />
  <path d="M20 12h2" />
  <path d="M20 17h2" />
  <path d="M20 7h2" />
  <path d="M7 20v2" />
  <path d="M7 2v2" />
  <rect x="4" y="4" width="16" height="16" rx="2" />
  <rect x="8" y="8" width="8" height="8" rx="1" />
</svg>
`,"./assets/icons/external-link.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-external-link"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 3h6v6" />
  <path d="M10 14 21 3" />
  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
</svg>
`,"./assets/icons/factory.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-factory"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 16h.01" />
  <path d="M16 16h.01" />
  <path d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z" />
  <path d="M8 16h.01" />
</svg>
`,"./assets/icons/film.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-film"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M7 3v18" />
  <path d="M3 7.5h4" />
  <path d="M3 12h18" />
  <path d="M3 16.5h4" />
  <path d="M17 3v18" />
  <path d="M17 7.5h4" />
  <path d="M17 16.5h4" />
</svg>
`,"./assets/icons/flame.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-flame"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
</svg>
`,"./assets/icons/globe.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-globe"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
  <path d="M2 12h20" />
</svg>
`,"./assets/icons/info.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-info"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 16v-4" />
  <path d="M12 8h.01" />
</svg>
`,"./assets/icons/key-round.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-key-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
  <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
</svg>
`,"./assets/icons/layout-grid.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-layout-grid"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="7" height="7" x="3" y="3" rx="1" />
  <rect width="7" height="7" x="14" y="3" rx="1" />
  <rect width="7" height="7" x="14" y="14" rx="1" />
  <rect width="7" height="7" x="3" y="14" rx="1" />
</svg>
`,"./assets/icons/list-video.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-list-video"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 5H3" />
  <path d="M10 12H3" />
  <path d="M10 19H3" />
  <path d="M15 12.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z" />
</svg>
`,"./assets/icons/map-pin.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-map-pin"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
  <circle cx="12" cy="10" r="3" />
</svg>
`,"./assets/icons/message-square.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-message-square"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
</svg>
`,"./assets/icons/monitor-play.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-monitor-play"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z" />
  <path d="M12 17v4" />
  <path d="M8 21h8" />
  <rect x="2" y="3" width="20" height="14" rx="2" />
</svg>
`,"./assets/icons/moon-star.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-moon-star"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 5h4" />
  <path d="M20 3v4" />
  <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
</svg>
`,"./assets/icons/palette.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-palette"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
  <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
  <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
  <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
  <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
</svg>
`,"./assets/icons/pencil.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-pencil"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  <path d="m15 5 4 4" />
</svg>
`,"./assets/icons/play.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-play"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
</svg>
`,"./assets/icons/plus.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>
`,"./assets/icons/rocket.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-rocket"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" />
  <path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
  <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />
</svg>
`,"./assets/icons/rotate-ccw.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-rotate-ccw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />
</svg>
`,"./assets/icons/ruler.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-ruler"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
  <path d="m14.5 12.5 2-2" />
  <path d="m11.5 9.5 2-2" />
  <path d="m8.5 6.5 2-2" />
  <path d="m17.5 15.5 2-2" />
</svg>
`,"./assets/icons/scroll-text.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-scroll-text"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 12h-5" />
  <path d="M15 8h-5" />
  <path d="M19 17V5a2 2 0 0 0-2-2H4" />
  <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
</svg>
`,"./assets/icons/search.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-search"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 21-4.34-4.34" />
  <circle cx="11" cy="11" r="8" />
</svg>
`,"./assets/icons/settings.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-settings"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,"./assets/icons/shield-check.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-shield-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  <path d="m9 12 2 2 4-4" />
</svg>
`,"./assets/icons/sparkles.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-sparkles"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
  <path d="M20 2v4" />
  <path d="M22 4h-4" />
  <circle cx="4" cy="20" r="2" />
</svg>
`,"./assets/icons/sprout.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-sprout"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" />
  <path d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" />
  <path d="M5 21h14" />
</svg>
`,"./assets/icons/star.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-star"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
</svg>
`,"./assets/icons/toy-brick.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-toy-brick"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="12" x="3" y="8" rx="1" />
  <path d="M10 8V5c0-.6-.4-1-1-1H6a1 1 0 0 0-1 1v3" />
  <path d="M19 8V5c0-.6-.4-1-1-1h-3a1 1 0 0 0-1 1v3" />
</svg>
`,"./assets/icons/trash-2.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-trash-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>
`,"./assets/icons/trees.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-trees"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0" />
  <path d="M7 16v6" />
  <path d="M13 19v3" />
  <path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" />
</svg>
`,"./assets/icons/trophy.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-trophy"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" />
  <path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" />
  <path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" />
  <path d="M4 22h16" />
  <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" />
  <path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />
</svg>
`,"./assets/icons/tv.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-tv"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m17 2-5 5-5-5" />
  <rect width="20" height="15" x="2" y="7" rx="2" />
</svg>
`,"./assets/icons/x.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,"./assets/icons/zap.svg":`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-zap"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
</svg>
`})).map(([e,t])=>[e.split(`/`).pop().replace(`.svg`,``),t.replace(/<!--.*?-->/gs,``).replace(/class="[^"]*"/,`class="ico" aria-hidden="true"`).replace(/\s+/g,` `).trim()])),F=e=>Bt.get(e)??``,Vt=()=>matchMedia(`(display-mode: standalone)`).matches||navigator.standalone===!0,Ht=Object.values([])[0],Ut=[[`movie`,`clapperboard`,`Movies`],[`tv`,`tv`,`TV`],[`anim`,`toy-brick`,`Animation & Kids`],[`list`,`star`,`My list`]],Wt=[[`want`,`Want to watch`],[`watching`,`Watching`],[`watched`,`Watched`]],I=document.getElementById(`app`),L=e=>e.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`);function Gt(){let e=localStorage.getItem(`wn.list`);if(!e)return[];try{return Fe(e)}catch{return localStorage.setItem(`wn.list.damaged`,e),[]}}var R=Gt(),z=`list`,B=`coming`,Kt=`movie`,V=localStorage.getItem(`wn.kids`)!==`off`,qt=``,H=``,U=``,W=[],Jt=1,Yt=!1,G=``,K=0,q=new Map;function J(e){R=e;try{localStorage.setItem(`wn.list`,Pe(R)),P(R)}catch{alert(`Could not save: phone storage is full.`)}}var Xt=(e,t,n)=>`<span class="poster none ${n}">${F(t===`tv`?`tv`:`film`)}<i>${L(e)}</i></span>`,Zt=(e,t=``)=>e.poster&&D.allowed?`<img class="poster ${t}" src="${L(ve(e.poster))}" alt="" loading="lazy" data-name="${L(e.name)}" data-kind-of="${e.kind}" data-cls="${t}">`:Xt(e.name,e.kind,t);document.addEventListener(`error`,e=>{let t=e.target;t instanceof HTMLImageElement&&t.dataset.name&&(t.outerHTML=Xt(t.dataset.name,t.dataset.kindOf,t.dataset.cls))},!0);var Y=e=>e?new Date(`${e}T00:00:00`).toLocaleDateString(void 0,{day:`numeric`,month:`short`,year:`numeric`}):`Date not set`,Qt=e=>e===`movie`?`Movie`:`Show`,$t=e=>{let t=R.find(t=>t.key===e);return t?`<span class="badge ${t.status}">${Wt.find(e=>e[0]===t.status)[1]}</span>`:``};function en(e){q.set(e.key,e);let t=e.nextDate||e.date,n=v(t,g()),r=e.nextDate?`${e.nextLabel} · ${n||Y(t)}`:`${e.date?Y(e.date):``}${n?` · ${n}`:e.score?` · ★ ${e.score}`:``}`;return`<button class="card" data-open="${e.key}">${Zt(e)}${$t(e.key)}<b>${L(e.name)}</b>
    <small>${L(r)}</small></button>`}function tn(e,t,n=``){return q.set(e.key,e),`<li class="row"><button class="open" data-open="${e.key}">${Zt(e,`small`)}<span><b>${L(e.name)}</b><small>${L(t)}</small></span></button>${n}</li>`}var nn=(e,t,n,r)=>`<h2>${F(e)}${t} <em>${n.length}</em></h2>${n.length?`<ul>${n.join(``)}</ul>`:`<p class="hint">${r}</p>`}`,rn=()=>Vt()||localStorage.getItem(`wn.webnote`)?``:`<div class="note"><b>${F(`globe`)}Web version</b>
    <p>On iPhone, tap <b>Share</b>, then <b>Add to Home Screen</b>, and open WatchNext from that icon. Your list then stays safe in Safari and opens without internet. It lives only in this browser, so copy a backup in Settings now and then.</p>
    <button class="ghost" data-act="webnote">${F(`check`)}Got it</button></div>`;function an(){let e=g(),t=Oe(R,e),n=(e,n)=>`<span class="moves">${n?`<button data-move="top" data-key="${e.key}" aria-label="Watch first">${F(`chevrons-up`)}</button><button data-move="-1" data-key="${e.key}" aria-label="Move up">${F(`chevron-up`)}</button>`:``}${n<t.length-1?`<button data-move="1" data-key="${e.key}" aria-label="Move down">${F(`chevron-down`)}</button>`:``}</span>`;return`${nn(`list-video`,`Up next`,t.map((e,t)=>tn(e,`${t+1}. ${Qt(e.kind)}`,n(e,t))),`Mark a title "Want to watch" and it appears here.`)}
    ${nn(`play`,`Watching now`,ke(R).map(t=>tn(t,t.nextDate&&t.nextDate>=e?`${t.nextLabel} · ${v(t.nextDate,e)}`:Qt(t.kind))),`Nothing in progress.`)}
    ${nn(`calendar-clock`,`Coming`,Ae(R,e).map(t=>tn(t.entry,`${t.label} · ${Y(t.date)} · ${v(t.date,e)}`)),`Save an unreleased title to count down to it.`)}
    ${nn(`check`,`Watched`,je(R).map(e=>tn(e,[e.watchedOn?Y(e.watchedOn):``,e.myRating?`my rating ${e.myRating}/10`:``].filter(Boolean).join(` · `))),`Nothing marked as watched yet.`)}
    <button class="wide ghost" data-act="own">${F(`plus`)}Add a title by hand</button>`}var on={coming:`calendar-clock`,popular:`flame`,top:`trophy`,movie:`film`,tv:`tv`,want:`bookmark`,watching:`play`,watched:`check`},sn=(e,t,n)=>`<div class="chips">${e.map(([e,r])=>`<button ${n}="${e}" aria-pressed="${e===t}">${F(on[e]??``)}${r}</button>`).join(``)}</div>`,cn=()=>!O.tmdb&&z===`movie`?[[`coming`,`Coming soon`],[`popular`,X()?`Popular`:`Recently out`]]:[[`coming`,`Coming soon`],[`popular`,`Popular`],[`top`,`Top rated`]],X=()=>z===`list`?void 0:Le(z,!!O.tmdb).find(e=>e.id===qt);function ln(){let e=z===`anim`;return`${e?`${sn([[`movie`,`Movies`],[`tv`,`Shows`]],Kt,`data-kind`)}
      <label class="switch"><input type="checkbox" id="kids" ${V?`checked`:``}> Kids only</label>
      <p class="hint">${V?`${O.tmdb?`Movies rated up to PG in the US, and shows listed as Kids.`:`Anime tagged Kids on AniList.`} This is a filter, not a parental control.`:`All animation, including titles made for adults.`}</p>`:``}
    ${e&&V?``:`<form id="find"><input id="q" type="search" placeholder="Search ${e?`animation`:z===`tv`?`shows`:`movies`}" value="${L(U)}"><button>${F(`search`)}Search</button></form>`}
    ${U?`<p class="hint">Results for "${L(U)}" <button class="link" data-act="clear">${F(`x`)}Clear</button></p>`:sn(cn(),B,`data-view`)}
    ${U?``:`<label class="fld pick"><span>${F(`monitor-play`)}Streaming service</span><select id="service"><option value="">Any service</option>${Le(z,!!O.tmdb).map(e=>`<option value="${e.id}" ${e.id===X()?.id?`selected`:``}>${e.name}</option>`).join(``)}</select></label>`}
    ${X()&&!U?`<p class="hint">${e||O.tmdb?`Listed for ${X().name}${H?` in ${new Intl.DisplayNames([`en`],{type:`region`}).of(H)}`:``}. What you can watch differs by country.${H?` Availability by JustWatch.`:``}`:`Made or released by ${X().name}. It may carry many more.`}</p>`:``}
    <p class="hint">Data from ${ft(z)}${!O.tmdb&&z===`movie`?`, pictures from Wikipedia. A TMDB key adds scores and more posters.`:``}</p>
    ${G?`<p class="note">${L(G)}</p>`:``}
    <div class="grid">${W.map(en).join(``)}</div>
    ${Yt?`<button class="wide ghost" data-act="more">${F(`arrow-down`)}Show more</button>`:``}`}function Z(){q.clear();let e=window.scrollY,t=document.getElementById(`q`),n=t&&document.activeElement===t?{text:t.value,at:t.selectionStart,tab:t.placeholder}:null;I.innerHTML=`<div class="adbar"><img src="${Pt}" alt="Advertising space under construction"></div><header><h1>WatchNext</h1><span class="tools"><button data-act="themes" aria-label="Themes">${F(`palette`)}</button><button data-act="settings" aria-label="Settings">${F(`settings`)}</button></span></header>
    <main>${z===`list`?rn()+an():ln()}</main>
    <nav>${Ut.map(([e,t,n])=>`<button data-tab="${e}" aria-current="${e===z}">${F(t)}${n}</button>`).join(``)}</nav>`;let r=document.getElementById(`q`);n&&r&&r.placeholder===n.tab&&(r.value=n.text,r.focus({preventScroll:!0}),r.setSelectionRange(n.at,n.at)),window.scrollTo(0,e)}async function Q(e=!1){if(z===`list`)return Z();let t=++K,n=e?Jt+1:1;e||(W=[]),Yt=!1,G=`Loading…`,Z();try{let r=z===`anim`?Kt:z,i=U?{titles:await wt(z,r,U),more:!1}:await Ct(z,cn().some(([e])=>e===B)?B:`popular`,r,V,n,X()),a=i.titles;if(t===K&&(H=`country`in i&&i.country||``),t!==K)return;Jt=n,W=e?[...W,...a.filter(e=>!W.some(t=>t.key===e.key))]:a,Yt=i.more,G=W.length?``:X()&&!U?`Nothing listed for ${X().name} here. Try Popular, or another service.`:`Nothing found.`}catch(e){if(t!==K)return;G=e.message}Z()}function $(e){un();let t=document.createElement(`dialog`);return t.innerHTML=`<button class="close" aria-label="Close">${F(`x`)}</button>${e}`,document.body.appendChild(t),t.addEventListener(`close`,()=>{t.remove(),Z()}),t.querySelector(`.close`).addEventListener(`click`,()=>t.close()),t.showModal(),t}function un(){let e=document.querySelector(`dialog`);e&&(e.close(),e.remove())}function dn(e){let t=e,n=null,r={imdb:``,rt:``},i=e.id?`Loading details…`:``,a=$(`<div class="body"></div>`).querySelector(`.body`),o=()=>{let e=R.find(e=>e.key===t.key),s=g();a.innerHTML=`<div class="head">${Zt(t)}<div><h2>${L(t.name)}</h2>
        <p class="hint">${Qt(t.kind)} · ${L(Y(t.date))} ${v(t.date,s)}</p>
        ${n?`<p class="hint">${L(n.facts.join(` · `))}</p>`:``}</div></div>
      <div class="scores">
        <span><b>${r.imdb||`–`}</b>IMDb</span><span><b>${r.rt||`–`}</b>Rotten Tomatoes</span>
        <span><b>${t.score||`–`}</b>Audience</span><span><b>${e?.myRating??`–`}</b>Mine</span></div>
      ${!O.omdb&&t.id?`<p class="hint">Add an OMDb key in Settings to see IMDb and Rotten Tomatoes scores.</p>`:``}
      <div class="chips">${Wt.map(([t,n])=>`<button data-status="${t}" aria-pressed="${e?.status===t}">${F(on[t])}${n}</button>`).join(``)}</div>
      ${e?`<label class="fld"><span>${F(`star`)}My rating</span><select id="rate"><option value="">Not rated</option>${Array.from({length:10},(t,n)=>`<option ${e.myRating===n+1?`selected`:``}>${n+1}</option>`).join(``)}</select></label>
        <label class="fld"><span>${F(`message-square`)}My note</span><textarea id="note" maxlength="1000">${L(e.note??``)}</textarea></label>
        <button class="wide ghost" id="remove">${F(`trash-2`)}Remove from my list</button>`:``}
      ${n?.nextDate?`<p class="note">${L(n.nextLabel)}: ${L(Y(n.nextDate))} ${v(n.nextDate,s)}</p>`:``}
      <p>${L(t.overview||`No description.`)}</p>
      ${n?.cast.length?`<p class="hint">Cast: ${L(n.cast.join(`, `))}</p>`:``}
      ${n?`<h3>${F(`monitor-play`)}Where to watch</h3>
        ${n.watch.length?`<div class="chips">${n.watch.map(e=>e.url&&!(z===`anim`&&V)?`<a class="chip" href="${L(e.url)}" target="_blank" rel="noopener noreferrer">${F(`play`)}${L(e.name)}</a>`:`<span class="chip">${F(`tv`)}${L(e.name)}</span>`).join(``)}</div>
        <p class="hint">May differ by country and can change.${/^(movie|tv):/.test(t.key)?` Availability by JustWatch.`:``}</p>`:`<p class="hint">Not listed.</p>`}
        ${z===`anim`&&V?``:`<a class="chip" href="https://www.justwatch.com/us/search?q=${encodeURIComponent(t.name)}" target="_blank" rel="noopener noreferrer">${F(`search`)}Look it up on JustWatch</a>`}`:``}
      ${z===`anim`&&V?``:`<p class="hint">Open on:</p><div class="chips">${Ee(t,n?.imdbId??``).map(([e,t])=>`<a class="chip" href="${L(t)}" target="_blank" rel="noopener noreferrer">${F(`external-link`)}${e}</a>`).join(``)}</div>`}
      ${i?`<p class="hint">${L(i)}</p>`:``}`,a.querySelectorAll(`[data-status]`).forEach(e=>e.addEventListener(`click`,()=>{J(De(R,t,e.dataset.status,s)),n&&J(y(R,t.key,{nextDate:n.nextDate,nextLabel:n.nextLabel})),o()})),a.querySelector(`#remove`)?.addEventListener(`click`,()=>{J(De(R,t,null,s)),o()}),a.querySelector(`#rate`)?.addEventListener(`change`,e=>{J(y(R,t.key,{myRating:Number(e.target.value)||void 0})),o()}),a.querySelector(`#note`)?.addEventListener(`input`,e=>J(y(R,t.key,{note:e.target.value})))};o(),e.id&&Dt(e).then(async a=>{n=a,t={...a.title,poster:a.title.poster||e.poster},i=``,R.some(e=>e.key===t.key)&&J(y(R,t.key,{...t,nextDate:a.nextDate,nextLabel:a.nextLabel,checked:Date.now()})),o(),r=await Ot(a.imdbId),(r.imdb||r.rt)&&o()}).catch(e=>{i=e.message,o()})}function fn(){let e=$(`<h2>${F(`pencil`)}Add a title by hand</h2><form>
    <label class="fld"><span>${F(`pencil`)}Name</span><input name="name" required maxlength="200"></label>
    <label class="fld"><span>${F(`film`)}Type</span><select name="kind"><option value="movie">Movie</option><option value="tv">TV show</option></select></label>
    <label class="fld"><span>${F(`calendar`)}Release date (optional)</span><input type="date" name="date"></label>
    <label class="fld"><span>${F(`list-video`)}List</span><select name="status">${Wt.map(([e,t])=>`<option value="${e}">${t}</option>`).join(``)}</select></label>
    <button class="wide">${F(`plus`)}Add</button></form>`);e.querySelector(`form`).addEventListener(`submit`,t=>{t.preventDefault();let n=new FormData(t.target),r=String(n.get(`name`)).trim();if(!r)return;let i={key:`own:${Date.now().toString(36)}`,kind:n.get(`kind`),id:0,name:r,date:String(n.get(`date`)),poster:``,overview:``,genres:[],score:0};J(De(R,i,n.get(`status`),g())),e.close()})}function pn(){let e=$(`<h2>${F(`globe`)}Allow online access?</h2>
    <p>To show movies and shows, WatchNext sends your searches and the titles you open to online databases: TVmaze, AniList, Wikidata and Wikipedia, or TMDB when it has a key, and OMDb if you add its key. Pictures load from them.</p>
    <p class="hint">Your ratings and notes stay on this device. No account, ads or tracking. By continuing you accept the terms of use.</p>
    <details><summary>${F(`shield-check`)}Privacy policy</summary>${Rt}</details>
    <details><summary>${F(`scroll-text`)}Terms of use</summary>${zt}</details>
    <button class="wide" id="yes">${F(`check`)}Allow and continue</button>
    <button class="wide ghost" id="no">${F(`x`)}Not now (use my list offline)</button>`),t=t=>{D.set(t),e.close(),Q(),gn()};e.querySelector(`#yes`).addEventListener(`click`,()=>t(!0)),e.querySelector(`#no`).addEventListener(`click`,()=>t(!1))}function mn(){let e=$(`<h2>${F(`palette`)}Themes <em>${M.length}</em></h2>
    <div class="themes">${M.map(e=>`<button data-theme-id="${e.id}" aria-pressed="${e.id===N().id}" style="background:${e.card};color:${e.ink};border-color:${e.accent}"><i style="background:linear-gradient(90deg,${e.accent},${e.second})"></i><b>${F(e.icon)}${e.name}</b><small style="color:${e.muted}">${e.about}</small></button>`).join(``)}</div>`);e.querySelectorAll(`[data-theme-id]`).forEach(t=>t.addEventListener(`click`,()=>{kt(t.dataset.themeId),e.querySelectorAll(`[data-theme-id]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===t))),P(R)})),e.querySelector(`[aria-pressed=true]`)?.scrollIntoView({block:`nearest`})}function hn(){let e=$(`<h2>${F(`settings`)}Settings</h2>
    <label class="switch"><input type="checkbox" id="online" ${D.allowed?`checked`:``}> ${F(`globe`)}Online access</label>
    <button class="wide ghost" id="themes">${F(`palette`)}Themes: ${N().name}</button>
    <form>
    <label class="fld"><span>${F(`key-round`)}TMDB key (optional)</span><input name="tmdb" type="password" value="${L(O.own)}" autocomplete="off"></label>
    <p class="hint">${O.builtIn?`The app already has a key. Add your own only if you want to.`:`Adds more movie posters, scores and more. Free account at themoviedb.org, then Settings → API.`}</p>
    <label class="fld"><span>${F(`key-round`)}OMDb key (optional, for IMDb and Rotten Tomatoes scores)</span><input name="omdb" type="password" value="${L(O.omdb)}" autocomplete="off"></label>
    <p class="hint">Free key at omdbapi.com/apikey.aspx.</p>
    <button class="wide">${F(`check`)}Save keys</button></form>
    ${jt()?`<h3>${F(`layout-grid`)}Home screen widgets</h3>
    <button class="wide ghost" data-pin="next">${F(`list-video`)}Add "Up next" widget</button>
    <button class="wide ghost" data-pin="coming">${F(`calendar-clock`)}Add "Coming soon" widget</button>
    <p class="hint" id="pinNote">Widgets show your titles on the home screen, where others can see them. They never show ads.</p>`:``}
    <h3>${F(`copy`)}My list backup</h3>
    <textarea id="backup" rows="4" placeholder="Paste a backup here to restore it"></textarea>
    <button class="wide ghost" id="copy">${F(`copy`)}Show and copy my backup</button>
    <button class="wide ghost" id="restore">${F(`rotate-ccw`)}Restore from the box</button>
    <h3>${F(`info`)}About</h3>
    <details><summary>${F(`shield-check`)}Privacy policy</summary>${Rt}</details>
    <details><summary>${F(`scroll-text`)}Terms of use</summary>${zt}</details>
    <p class="hint">Your list stays on this device. Searches and the titles you open are sent to the databases below and, if you add its key, OMDb. No account, ads or tracking.</p>
    <p class="hint">On the web: <a href="${Te}/privacy.html" target="_blank" rel="noopener">privacy policy</a> · <a href="${Te}/terms.html" target="_blank" rel="noopener">terms of use</a></p>
    ${Ht?`<img class="tmdb" src="${Ht}" alt="TMDB">`:``}
    <p class="hint">TV data from TVmaze.com (CC BY-SA). Animation data from AniList. Film data from Wikidata (CC0). Film pictures from Wikipedia belong to their owners and only identify the film. Scores from OMDb (CC BY-NC 4.0).</p>
    <p class="hint">This product uses the TMDB API but is not endorsed or certified by TMDB. Not affiliated with IMDb, Rotten Tomatoes, JustWatch or any streaming service. Their names only say where a title can be watched.</p>`);e.querySelector(`form`).addEventListener(`submit`,t=>{t.preventDefault();let n=new FormData(t.target);O.set(String(n.get(`tmdb`)),String(n.get(`omdb`))),e.close(),Q()}),e.querySelector(`#themes`).addEventListener(`click`,mn),e.querySelector(`#online`).addEventListener(`change`,e=>{D.set(e.target.checked),z!==`list`&&(W=[],Q())}),e.querySelectorAll(`[data-pin]`).forEach(t=>t.addEventListener(`click`,async()=>{P(R),await Nt(t.dataset.pin).then(e=>e.asked,()=>!1)||(e.querySelector(`#pinNote`).textContent=`This launcher cannot add it for you. Long-press the home screen, choose Widgets, then WatchNext.`)}));let t=e.querySelector(`#backup`),n=(t,n)=>{e.querySelector(t).textContent=n};e.querySelector(`#copy`).addEventListener(`click`,async()=>{t.value=Pe(R),t.select();try{await navigator.clipboard.writeText(t.value),n(`#copy`,`Copied. Paste it somewhere safe.`)}catch{n(`#copy`,`Select the text above and copy it.`)}}),e.querySelector(`#restore`).addEventListener(`click`,()=>{try{let e=Fe(t.value);if(!confirm(`Replace your list with ${e.length} saved titles?`))return;J(e),n(`#restore`,`Restored.`)}catch{n(`#restore`,`That text is not a WatchNext backup.`)}})}async function gn(){if(!D.allowed)return;let e=g(),t=R.filter(t=>t.id&&(O.tmdb||!/^(movie|tv):/.test(t.key))&&Date.now()-(t.checked??0)>432e5&&(t.kind===`tv`||!t.poster||t.status!==`watched`&&!(t.date&&t.date<e))),n=!1;for(let e of t.slice(0,40))try{let t=await Dt(e);J(y(R,e.key,{date:t.title.date||e.date,poster:t.title.poster||e.poster,nextDate:t.nextDate,nextLabel:t.nextLabel,checked:Date.now()})),n=!0}catch{break}n&&z===`list`&&!document.querySelector(`dialog`)&&Z()}document.addEventListener(`click`,e=>{let t=e.target.closest(`a[href]`);if(!t)return;let n=new URL(t.href,location.href);n.protocol===`https:`&&confirm(`Leave WatchNext and open ${n.hostname} in your browser? That site has its own ads and rules.`)||e.preventDefault()},!0),I.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(!t)return;let{tab:n,view:r,kind:i,open:a,act:o,move:s,key:c}=t.dataset;if(n)z=n,U=``,W=[],G=``,K++,window.scrollTo(0,0),Q();else if(r)B=r,Q();else if(i)Kt=i,U=``,Q();else if(a){let e=q.get(a);e&&dn(e)}else s&&c?(J(Me(R,c,s===`top`?`top`:Number(s),g())),Z()):o===`settings`?hn():o===`themes`?mn():o===`webnote`?(localStorage.setItem(`wn.webnote`,`1`),Z()):o===`own`?fn():o===`clear`?(U=``,Q()):o===`more`&&Q(!0)}),I.addEventListener(`submit`,e=>{e.preventDefault(),U=document.getElementById(`q`).value.trim(),Q()}),I.addEventListener(`change`,e=>{let t=e.target;t.id===`service`?(qt=t.value,qt&&B===`coming`&&z===`movie`&&(B=`popular`),Q()):t.id===`kids`&&(V=t.checked,localStorage.setItem(`wn.kids`,V?`on`:`off`),U=``,Q())}),i.isNativePlatform()&&fe.addListener(`backButton`,()=>{document.querySelector(`dialog`)?document.querySelector(`dialog`).close():z===`list`?fe.exitApp():(z=`list`,K++,Z())});function _n(){let e=/^#tmdb=([a-f0-9]{32})$/.exec(location.hash)?.[1];location.hash.startsWith(`#tmdb=`)&&(history.replaceState(null,``,location.pathname),e&&e!==O.own&&confirm(`Use the TMDB key from this link on this device? It adds movie posters and scores.`)&&(O.set(e,O.omdb),z!==`list`&&Q()))}_n(),window.addEventListener(`hashchange`,_n),navigator.storage?.persist?.().catch(()=>!1),navigator.serviceWorker?.register(`./sw.js`).catch(()=>{}),kt(),Z(),P(R),D.answered?gn():pn();export{o as t};