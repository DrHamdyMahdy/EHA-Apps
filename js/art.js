// Emblem traced from the official seal: the shield and drop are one continuous stroke.
const SHIELD='M207 300V236C245 234 262 246 277 262C300 285 309 300 309 317A32 32 0 0 1 245 317C245 300 254 285 277 262C292 246 309 234 347 236V325C347 360 315 380 277 392C239 380 207 360 207 325Z';
const LEAF='M238 168C248 167 256 168 262 171C266 163 271 158 277 154C283 158 288 163 292 171C298 168 306 167 316 168V195C316 215 297 226 277 232C257 226 238 215 238 195ZM254 184V195C254 206 264 213 277 217C290 213 300 206 300 195V184C296 184 292 185 288 188C286 182 282 177 277 174C272 177 268 182 266 188C262 185 258 184 254 184Z';
const emblem=(cls='')=>`<svg class="${cls}" viewBox="190 144 174 262" aria-hidden="true"><path class="leaf" fill-rule="evenodd" d="${LEAF}"/><path class="shield" pathLength="1" fill="none" stroke-width="14" stroke-linejoin="round" d="${SHIELD}"/></svg>`;
// App marks: same stroke weight and shield foot as the emblem.
const G={
 roster:'<path d="M18 24H82V58C82 76 66 86 50 92C34 86 18 76 18 58Z"/><path d="M34 12V30M66 12V30"/><path d="M35 46H36M50 46H51M65 46H66M35 62H36M50 62H51" class="d"/><path d="M61 62L66 67L76 55" class="a"/>',
 lab:'<path d="M36 12H64M41 12V40L20 74C15 84 22 90 31 90H69C78 90 85 84 80 74L59 40V12"/><path d="M50 50C57 59 60 64 60 69A10 10 0 0 1 40 69C40 64 43 59 50 50Z" class="a"/>',
 pharmacy:'<rect x="-19" y="-40" width="38" height="80" rx="19" transform="translate(50 50) rotate(40)"/><path d="M35.500 37.800L64.500 62.200"/><path d="M58 32C64 28 70 32 70 38" class="a"/>',
 supply:'<path d="M50 10L86 28V66L50 90L14 66V28Z"/><path d="M14 28L50 48L86 28M50 48V90"/><path d="M32 19L68 38V52" class="a"/>',
 rcm:'<path d="M22 12H78V66C78 80 64 87 50 92C36 87 22 80 22 66Z"/><path d="M38 30H62M38 46H62"/><path d="M38 64L47 72L63 58" class="a"/>',
 auto:'<path d="M84 44A35 35 0 0 0 20 32M16 56A35 35 0 0 0 80 68"/><path d="M18 14V33H37M82 86V67H63"/><path d="M50 36C57 45 60 50 60 55A10 10 0 0 1 40 55C40 50 43 45 50 36Z" class="a"/>'};
const glyph=k=>`<svg class="glyph" viewBox="0 0 100 100" aria-hidden="true">${G[k]}</svg>`;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),inv=(a,b,v)=>clamp((v-a)/(b-a)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
