import { useState, useEffect } from 'react';
import { Mail, MailOpen, Trash2, Search, Phone, Calendar } from 'lucide-react';
import { getMessages, markAsRead, deleteMessage } from '../../data/adminMessageStore';

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedMsg, setSelectedMsg] = useState(null);

  const fetchMessages = async () => {
    const data = await getMessages();
    setMessages(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleRead = async (msg) => {
    setSelectedMsg(msg);
    if (!msg.isRead) {
      await markAsRead(msg.id);
      fetchMessages();
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('آیا از حذف این پیام مطمئن هستید؟')) {
      await deleteMessage(id);
      if (selectedMsg?.id === id) setSelectedMsg(null);
      fetchMessages();
    }
  };

  const filtered = messages.filter(m => 
    (m.name && m.name.includes(search)) || 
    (m.subject && m.subject.includes(search))
  );

  if (loading) return <div className="p-10 text-center text-gray-500">در حال بارگذاری پیام‌ها...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">صندوق پیام‌ها</h1>
        <p className="text-sm text-gray-500">پیام‌های دریافتی از فرم تماس سایت</p>
      </div>

      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <div className="relative max-w-md">
          <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="جستجو..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pr-10 pl-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-[600px]">
          <div className="p-4 border-b border-gray-100 bg-gray-50 font-bold text-gray-700 text-sm">پیام‌ها ({filtered.length})</div>
          <div className="overflow-y-auto flex-1 divide-y divide-gray-100">
            {filtered.length === 0 ? <div className="p-10 text-center text-gray-500">پیامی وجود ندارد.</div> : (
              filtered.map((msg) => (
                <div key={msg.id} onClick={() => handleRead(msg)} className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${!msg.isRead ? 'bg-blue-50/30' : ''} ${selectedMsg?.id === msg.id ? 'bg-brand-50 border-r-4 border-brand-500' : ''}`}>
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex items-center gap-2">
                      {msg.isRead ? <MailOpen size={14} className="text-gray-400" /> : <Mail size={14} className="text-brand-600" />}
                      <span className={`text-sm ${!msg.isRead ? 'font-bold text-gray-900' : 'font-medium text-gray-700'}`}>{msg.name}</span>
                    </div>
                    <span className="text-[10px] text-gray-400">{msg.date}</span>
                  </div>
                  <div className={`text-xs mb-1 truncate ${!msg.isRead ? 'font-bold text-gray-800' : 'text-gray-600'}`}>{msg.subject}</div>
                  <div className="text-[11px] text-gray-500 truncate">{msg.message}</div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col h-[600px]">
          {selectedMsg ? (
            <>
              <div className="p-6 border-b border-gray-100 flex justify-between items-start">
                <div>
                  <h2 className="text-lg font-bold text-gray-900 mb-2">{selectedMsg.subject}</h2>
                  <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><Mail size={14} /> {selectedMsg.email || '—'}</span>
                    <span className="flex items-center gap-1"><Phone size={14} /> {selectedMsg.phone}</span>
                    <span className="flex items-center gap-1"><Calendar size={14} /> {selectedMsg.date} - {selectedMsg.time}</span>
                  </div>
                </div>
                <button onClick={(e) => handleDelete(selectedMsg.id, e)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg" title="حذف"><Trash2 size={18} /></button>
              </div>
              <div className="p-6 overflow-y-auto flex-1 text-gray-700 leading-relaxed whitespace-pre-wrap">{selectedMsg.message}</div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400 flex-col gap-2"><MailOpen size={48} className="opacity-20" /><p>برای مشاهده پیام، روی آن کلیک کنید.</p></div>
          )}
        </div>
      </div>
    </div>
  );
}