import { roomReading as task } from '../content/room-reading.js';

export const notebookKey = 'baker-street.case01.notebook.v1';
export const limit = 400;
const validId = id => task.segments.some(segment => segment.id === id);
const text = value => typeof value === 'string' ? value.slice(0,limit) : '';
const fields = Object.keys(task.fields);

export function cleanPage(raw = {}) {
  const notes = Object.fromEntries(fields.map(key => [key, text(raw?.notes?.[key])]));
  const kept = [...new Set(Array.isArray(raw?.kept) ? raw.kept.filter(validId) : [])];
  const links = {};
  for (const id of kept) {
    const relation = raw?.links?.[id];
    if (notes.idea.trim() && task.relations.includes(relation)) links[id] = relation;
  }
  return {
    notes, kept, links, selected: validId(raw?.selected) ? raw.selected : '',
    hint: Number.isInteger(raw?.hint) && raw.hint >= 0 && raw.hint <= task.hints.length ? raw.hint : 0,
    history: Array.isArray(raw?.history) ? raw.history.map(text).filter(s=>s.trim()).slice(-20) : []
  };
}

// A corrupt or newer notebook, or a concurrent edit, must never be overwritten.
export function openNotebook(storage) {
  let original, data, error = '', dirty = false;
  try {
    original = storage.getItem(notebookKey);
    if (original !== null) {
      const row = JSON.parse(original);
      if (row?.version !== 1 || row.activity !== task.id || !Number.isSafeInteger(row.revision)
          || !row.page || typeof row.page !== 'object' || Array.isArray(row.page)
          || !Array.isArray(row.archives)) throw new Error();
      data = row;
    }
  } catch {
    error = 'I cannot read the saved notebook. Your changes will stay on this page only.';
  }
  data ??= {version:1, activity:task.id, revision:0, archives:[], page:{}};
  data.page = cleanPage(data.page);

  function write() {
    dirty = true;
    if (error) return error;
    try {
      if (storage.getItem(notebookKey) !== original)
        return 'The notebook changed in another tab. Copy your new words before reloading.';
      const next = JSON.stringify({...data, revision:data.revision + 1});
      storage.setItem(notebookKey,next);
      original = next;
      data.revision++;
      dirty = false;
      return '';
    } catch {
      return 'Not saved. Your notes are still here until you leave the page.';
    }
  }
  return {
    get page() { return data.page; },
    get warning() { return error; },
    get dirty() { return dirty; },
    write,
    // Preserve earlier work on explicit restart. Never expose it in a new run.
    archive(onArchived) {
      if (original === null && !dirty) return '';
      const previous = data, before = original, wasDirty = dirty;
      data = {...data, archives:[...data.archives, data.page], page:cleanPage()};
      const failure = write();
      if (failure) {
        data = previous;
        dirty = wasDirty;
      } else if (onArchived) {
        // Chapter III has two separate notebook keys. If archiving the
        // second fails, restore this one only if no other tab changed it.
        const archived = original;
        onArchived(() => {
          try {
            if (storage.getItem(notebookKey) !== archived) return false;
            if (before === null) storage.removeItem(notebookKey);
            else storage.setItem(notebookKey,before);
            original = before;
            data = previous;
            dirty = wasDirty;
            return true;
          } catch { return false; }
        });
      }
      return failure;
    }
  };
}
