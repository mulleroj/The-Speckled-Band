// The optional folio is loaded only on demand. Leave the existing case file intact.
export function caseJournal(n, context) {
  let book;
  function offer(parent,label='My case notebook',tab='Index') {
    const trigger=document.createElement('button');
    trigger.type='button';
    trigger.className='mini-btn case-journal-entry';
    trigger.textContent=label;
    trigger.setAttribute('aria-haspopup','dialog');
    trigger.style.cssText='display:block;min-height:44px;margin:12px 0;color:var(--gold);border-color:var(--gold);font-size:.94rem';
    const note=document.createElement('span');
    note.setAttribute('role','status');
    trigger.onclick=async()=>{
      trigger.disabled=true;
      note.textContent='';
      try {
        const {showJournal,readPage}=await import('./case-journal.js');
        if(!trigger.isConnected)return;
        const ctx={...context(),n};
        ctx.stop?.();
        if(ctx.storage.school)book=readPage(ctx.storage,n);
        else book??=readPage(ctx.storage,n);
        showJournal(ctx,book,tab,trigger,()=>{note.textContent=book.dirty?'Notebook changes are not saved.':'';ctx.storage.school?.refresh?.();});
      } catch {
        note.textContent='The notebook is unavailable. You can keep reading.';
      } finally { trigger.disabled=false; }
    };
    parent.append(trigger,note);
  }
  function restart(){
    // Preserve earlier work without resurrecting it on a fresh playthrough.
    const key='baker-street.case01.journal.v1.ch0'+n;
    let writing=false;
    try {
      const {storage}=context();
      const raw=storage.getItem(key);
      if(raw){
        const row=JSON.parse(raw);
        if(row?.version!==1||row.chapter!==n||!row.page||!Array.isArray(row.archive))throw Error();
        writing=true;
        storage.setItem(key,JSON.stringify({...row,page:{},archive:[...row.archive,row.page]}));
      }
      book=undefined;
      return true;
    } catch {
      if(!writing){book=undefined;return true;}
      window.alert('Your notes could not be set aside. Check browser storage and try again.');
      return false;
    }
  }
  async function seal(){
    // A student may submit immediately after reloading an edited draft.
    if(!book){
      try {
        const {storage}=context();
        if(!storage.getItem('baker-street.case01.journal.v1.ch0'+n))return;
        const {readPage}=await import('../engine/case-journal.js');
        book=readPage(storage,n);
      } catch {return;}
    }
    if(book.warning)return;
    const {report,attached}=book.page;
    book.page.submission={report:{...report},attached:[...attached]};
    if(book.save())window.alert('Your report is in this tab only. You can still open the door.');
  }
  return {offer,restart,seal};
}
