// Gilt tools for the two boards. No external fonts, images or scripts.
const corner=`<svg viewBox="0 0 94 94" class="binding-corner" aria-hidden="true">
 <g fill="none" stroke="currentColor" stroke-width="1">
 <path d="M1 91V1H91M7 79V7H79M4 35Q4 4 35 4M8 62C12 28 28 12 62 8"/>
 <path d="M8 29C15 9 44 22 33 33C22 44 9 15 29 8M18 18C32 9 38 14 49 15S67 11 67 7M18 18C9 32 14 38 15 49S11 67 7 67"/>
 <path d="M28 28C42 37 52 21 41 20C36 19 36 26 40 25M28 28C37 42 21 52 20 41C19 36 26 36 25 40"/>
 </g>
 <g fill="currentColor">
 <path d="M0 0L14 5L5 14ZM12 12Q24 14 28 28Q14 24 12 12M34 34Q45 36 48 48Q36 45 34 34M44 12Q53 5 63 9Q56 15 44 12M12 44Q5 53 9 63Q15 56 12 44M71 7L81 5L89 7L81 9ZM7 71L5 81L7 89L9 81Z"/>
 <circle cx="7" cy="68" r="2"/><circle cx="68" cy="7" r="2"/><circle cx="51" cy="51" r="1.7"/>
 </g></svg>`;

const flourish=`<svg width="176" height="22" viewBox="0 0 176 22" fill="none" stroke="currentColor" aria-hidden="true">
 <path d="M0 11H57Q78 11 78 5C78 -2 65 4 74 9S98 16 103 11S112 3 103 4Q97 5 99 10M176 11H119Q98 11 98 17C98 24 111 18 102 13S78 6 73 11S64 19 73 18Q79 17 77 12"/>
 <path fill="currentColor" d="M88 4L92 11L88 18L84 11ZM47 11L54 9L62 11L54 13ZM129 11L122 9L114 11L122 13Z"/>
</svg>`;

export const binding=`<div class="binding-frame" aria-hidden="true">${corner.repeat(4)}</div>`;
export const divider=`<div class="binding-divider">${flourish}</div>`;
export const glass=`<svg viewBox="0 0 240 102" class="binding-glass" aria-hidden="true">
 <defs>
 <linearGradient id="brass" x2=".8" y2="1"><stop stop-color="#b48141"/><stop offset=".38" stop-color="#ffe4a0"/><stop offset=".65" stop-color="#be8845"/><stop offset="1" stop-color="#ffe3a2"/></linearGradient>
 <linearGradient id="lens" x2=".55" y2="1"><stop stop-color="#ffedb9" stop-opacity=".38"/><stop offset=".49" stop-color="#f8dfa3" stop-opacity=".04"/><stop offset="1" stop-color="#fff3c8" stop-opacity=".14"/></linearGradient>
 <g id="vine" fill="none" stroke="url(#brass)" stroke-width="1.25" stroke-linecap="round">
 <path d="M79 49C63 33 49 23 37 31C24 39 42 57 50 42C53 34 43 32 42 37Q41 41 45 40M32 37Q27 48 9 45M65 39C62 29 66 22 78 27C89 32 81 42 75 37Q71 34 75 32M73 47C54 39 50 64 63 62C70 61 66 52 62 56M78 53Q59 50 48 62T23 61"/>
 <path fill="url(#brass)" stroke="none" d="M34 44Q13 59 8 46Q21 53 34 44M36 28Q25 23 24 30Q29 28 36 28M30 33C27 26 13 29 13 38Q21 29 28 36Q21 34 21 39Q29 40 30 33M56 31Q56 18 44 16Q46 27 56 31M58 31Q55 21 67 15Q65 26 58 31M51 53C43 48 34 58 29 54C36 64 45 57 51 53M51 62Q43 73 35 69Q45 68 51 62M1 45L5 42L8 45L5 48Z"/>
 <circle cx="40" cy="20" r="1"/><circle cx="29" cy="68" r="1"/><circle cx="83" cy="48" r="1.4"/>
 </g></defs>
 <use href="#vine"/><use href="#vine" transform="translate(240 0) scale(-1 1)"/>
 <g stroke="url(#brass)" fill="none" transform="rotate(-39 117 40)">
 <circle cx="117" cy="40" r="35" stroke-width="1.3"/><circle cx="117" cy="40" r="32" stroke-width="2.7"/>
 <circle cx="117" cy="40" r="28.4" fill="url(#lens)"/>
 <path d="M94 41A23 23 0 0 1 113 17M98 37A19 19 0 0 1 109 23M140 41A23 23 0 0 1 126 61" stroke-width="1.4"/>
 <path d="M114 75V81H120V75M113 82H121L122 86H112ZM113 87Q115 96 111 108Q117 116 123 108Q119 96 121 87Z" fill="#192d22" stroke-width="1.6"/>
 <path d="M114 90L113 107M112 105H122M110 109H124M112 113H122M110 85H124" stroke-width="1.3"/>
 </g>
 <g fill="currentColor"><path d="M84 9l2 5 5 2-5 2-2 5-2-5-5-2 5-2ZM151 5l1 4 4 1-4 1-1 4-1-4-4-1 4-1Z"/></g>
</svg>`;
export const logo=`<svg aria-hidden="true" viewBox="0 0 44 44" width="38" height="38" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linejoin="round"><path d="M22 13Q14 6 4 8V33Q16 32 22 38Q28 32 40 33V8Q30 6 22 13V38M8 5Q15 4 22 10Q29 4 36 5M8 13Q14 12 18 16M8 18Q14 17 18 21M8 23Q14 22 18 26M36 13Q30 12 26 16M36 18Q30 17 26 21M36 23Q30 22 26 26"/></svg>`;
