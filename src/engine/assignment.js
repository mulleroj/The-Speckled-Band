// A portable, versioned task list. No attempt, browser state or student input
// is serialized. The check value detects copying errors, not authorship.
const noncePattern=/^[A-F0-9]{12}$/;
const version='sb1';
const utf8=new TextEncoder();
const decode=new TextDecoder('utf-8',{fatal:true});
const safeText=s=>typeof s==='string' && !/[\p{Cc}\p{Cf}\p{Cs}]/u.test(s) && /[\p{L}\p{N}]/u.test(s);
function cleanTitle(text){
  if(!safeText(text))throw Error('Use a title with letters or numbers.');
  const title=text.trim().normalize('NFC');
  if(title.length>80)throw Error('Use up to 80 characters.');
  return title;
}
export function studentCode(text){
  if(!safeText(text)||text.trim().length>40)throw Error('Enter your student code.');
  return text.trim();
}
function encode(text){
  return btoa(String.fromCharCode(...utf8.encode(text))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
}
function checksum(text){
  // Adler-32 over an ASCII transport string.
  let a=1,b=0;
  for(const char of text){
    a=(a+char.charCodeAt(0))%65521;
    b=(b+a)%65521;
  }
  return (b*65536+a).toString(16).padStart(8,'0').toUpperCase();
}
function descriptor(title,required,nonce){
  if(!noncePattern.test(nonce)||!Array.isArray(required))throw Error('Invalid assignment');
  const ids=[1,2,3,4,5].filter(n=>required.includes(n));
  if(!ids.includes(5)||ids.length!==required.length||ids.some((n,i)=>n!==required[i]))
    throw Error('Invalid tasks');
  const payload=[version,nonce,ids.join(''),encode(cleanTitle(title))].join('.');
  return {payload,check:checksum(payload)};
}
function materialize(title,required,nonce){
  const {check}=descriptor(title,required,nonce);
  return {version:1,id:'SB-'+nonce+'-'+check,title:cleanTitle(title),required:[...required]};
}
export function createAssignment(title,required){
  const nonce=Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();
  return materialize(title,required,nonce);
}
export function validAssignment(item){
  try{
    if(item?.version!==1||Object.keys(item).length!==4||item.title!==cleanTitle(item.title))return false;
    const rebuilt=materialize(item.title,item.required,item.id.split('-')[1]);
    return rebuilt.id===item.id;
  }catch{return false;}
}
export function assignmentURL(address,item){
  if(!validAssignment(item))throw Error('Invalid assignment');
  const url=new URL(address);
  if(!['http:','https:'].includes(url.protocol))throw Error('Open the book over HTTP or HTTPS.');
  url.username='';url.password='';url.search='';url.hash='';
  const {payload,check}=descriptor(item.title,item.required,item.id.split('-')[1]);
  url.searchParams.set('assignment',payload+'.'+check);
  return url.href;
}
export function readAssignment(url){
  const params=url.searchParams;
  if([...params.keys()].length!==1||url.hash)throw Error('Use only the original link.');
  const token=params.get('assignment');
  if(!token||token.length>400||!/^sb1\.[A-F0-9]{12}\.[1-5]{1,5}\.[A-Za-z0-9_-]+\.[A-F0-9]{8}$/.test(token))
    throw Error('Invalid assignment link');
  const [,nonce,ids,name]=token.split('.');
  const bytes=Uint8Array.from(atob(name.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
  const result=materialize(decode.decode(bytes),[...ids].map(Number),nonce);
  if(new URL(assignmentURL(url,result)).searchParams.get('assignment')!==token)throw Error('Damaged assignment link');
  return result;
}
export function isLoopback(address){
  return /^(localhost\.?|.+\.localhost\.?|127(?:\.\d+){3}|\[::1\]|0\.0\.0\.0)$/i.test(new URL(address).hostname);
}
