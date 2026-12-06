import React, { useState } from 'react';
import { Plus, Save, Edit, Trash2, ExternalLink, X } from 'lucide-react';
import { store, LinkInput } from '../services/storage';
import { RelatedLink } from '../types';
import { useToast } from './Toast';

const empty: LinkInput = { title: '', url: '', source: '', description: '', date: '' };
const input =
  'w-full p-2.5 bg-[#FAF8F5] border border-[#DDD5C7] rounded-xl text-sm text-stone-900 focus:outline-none focus:border-[#268F0C]';

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
};

/** Admin: add / edit / delete the external "related links" shown on the home page. */
export const RelatedLinksManager: React.FC = () => {
  const { showToast } = useToast();
  const links = store.getLinks();
  const [form, setForm] = useState<LinkInput>(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const set = (k: keyof LinkInput, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const reset = () => {
    setForm(empty);
    setEditingId(null);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.url.trim() || !form.title.trim()) {
      showToast('يرجى كتابة الرابط والعنوان', 'error');
      return;
    }
    setBusy(true);
    const res = editingId ? await store.updateLink(editingId, form) : await store.addLink(form);
    setBusy(false);
    if (res.ok) {
      showToast(editingId ? 'تم حفظ تعديل الرابط' : 'تمت إضافة الرابط وظهر في الموقع', 'success');
      reset();
    } else {
      showToast(res.error || 'تعذر حفظ الرابط', 'error');
    }
  };

  const startEdit = (l: RelatedLink) => {
    setEditingId(l.id);
    setForm({ title: l.title, url: l.url, source: l.source, description: l.description || '', date: l.date || '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const remove = async (l: RelatedLink) => {
    if (!window.confirm(`حذف الرابط "${l.title}"؟`)) return;
    const res = await store.deleteLink(l.id);
    if (res.ok) {
      showToast('تم حذف الرابط', 'info');
      if (editingId === l.id) reset();
    } else showToast(res.error || 'تعذر حذف الرابط', 'error');
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <form onSubmit={submit} className="bg-white p-4 sm:p-6 rounded-3xl border border-[#E5DDD0] space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-stone-900">{editingId ? 'تعديل الرابط' : 'إضافة رابط جديد'}</h3>
          {editingId && (
            <button type="button" onClick={reset} className="flex items-center gap-1 text-sm text-stone-500 hover:text-stone-800 cursor-pointer">
              <X className="w-4 h-4" /> إلغاء التعديل
            </button>
          )}
        </div>

        <div>
          <label className="block text-sm font-bold text-stone-700 mb-1">الرابط *</label>
          <input
            className={input}
            dir="ltr"
            type="url"
            placeholder="https://…"
            value={form.url}
            onChange={(e) => set('url', e.target.value)}
            maxLength={1000}
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-stone-700 mb-1">العنوان *</label>
          <input className={input} value={form.title} onChange={(e) => set('title', e.target.value)} maxLength={200} placeholder="مثال: «مدن الإنسان».. كتاب يعيد المدينة لسكانها" />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-1">المصدر</label>
            <input
              className={input}
              value={form.source}
              onChange={(e) => set('source', e.target.value)}
              maxLength={80}
              placeholder={hostOf(form.url) || 'مثال: صحيفة الشرق'}
            />
            <p className="text-xs text-stone-400 mt-1">إن تُرك فارغاً يُستخدم اسم الموقع من الرابط.</p>
          </div>
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-1">تاريخ النشر</label>
            <input className={input} type="date" dir="ltr" value={form.date} onChange={(e) => set('date', e.target.value)} />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-stone-700 mb-1">وصف قصير</label>
          <textarea
            className={input}
            rows={3}
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
            maxLength={500}
            placeholder="سطر أو سطران عن محتوى الرابط"
          />
        </div>

        <button
          type="submit"
          disabled={busy}
          className="w-full sm:w-auto px-6 py-3 min-h-[44px] flex items-center justify-center gap-2 text-sm font-bold text-white bg-[#268F0C] hover:bg-[#1F7509] rounded-xl disabled:opacity-60 cursor-pointer"
        >
          {editingId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {busy ? 'جارٍ الحفظ…' : editingId ? 'حفظ التعديل' : 'نشر الرابط'}
        </button>
      </form>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-stone-600">الروابط المنشورة ({links.length})</h3>
        {links.length === 0 && (
          <p className="p-6 text-center text-sm text-stone-500 bg-white rounded-2xl border border-[#E5DDD0]">لم تُضف روابط بعد.</p>
        )}
        {links.map((l) => (
          <div key={l.id} className="p-4 bg-white rounded-2xl border border-[#E5DDD0] flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
            <div className="min-w-0">
              <div className="text-sm text-stone-400">
                <span className="font-bold text-[#268F0C]">{l.source}</span>
                {l.date && <span className="tabular-nums"> · {l.date}</span>}
              </div>
              <h4 className="text-base font-bold text-stone-900 mt-0.5">{l.title}</h4>
              <p className="text-xs text-stone-400 truncate" dir="ltr">{l.url}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <a
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                title="فتح الرابط"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-stone-500 hover:text-stone-900 hover:bg-[#FAF8F5] rounded-lg"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
              <button onClick={() => startEdit(l)} title="تعديل" className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-stone-500 hover:text-stone-900 hover:bg-[#FAF8F5] rounded-lg cursor-pointer">
                <Edit className="w-4 h-4" />
              </button>
              <button onClick={() => remove(l)} title="حذف" className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg cursor-pointer">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
