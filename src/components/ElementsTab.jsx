import React, { useMemo, useState } from 'react'
import { BookOpen, Frame, Search, Sparkles, Sticker, X } from 'lucide-react'
import { normalizeVi } from '../data/themes'
import { G3_STICKER_CATS, G3_STICKERS, G3StickerSvg } from '../data/grade3Stickers'
import { G3_FRAME_GROUPS, G3_FRAME_PRESETS } from './Grade3Frames'

const SUB_TABS = [
  { id: 'tv3', label: '12 Khối TV 3', icon: BookOpen },
  { id: 'extra', label: 'Mở rộng', icon: Sparkles },
  { id: 'frames', label: 'Khung & Dấu', icon: Frame },
  { id: 'stickers', label: 'Sticker Lớp 3', icon: Sticker },
]

// 12 Khối sư phạm Tiếng Việt 3 – KNTT
const PEDAGOGICAL_TV3_12 = [
  { id: 'tv_reading', label: '1. Văn bản Đọc hiểu (Văn xuôi / Thơ)', desc: 'Chuyển Văn xuôi ↔ Thơ + Giải nghĩa từ ngữ' },
  { id: 'tv_dictation', label: '2. Khung Nghe – viết / Nhớ – viết', desc: 'Giấy 4 ô ly tiểu học chuẩn vở lớp 3' },
  { id: 'tv_handwriting', label: '3. Khung Ôn chữ viết hoa', desc: 'Ô ly lớn in mờ + tên riêng địa lí & ca dao' },
  { id: 'tv_cloze', label: '4. Điền âm/vần & Dấu câu (Cloze)', desc: 'Gõ [ch] hoặc [?] tự đục lỗ & hiện đáp án đỏ' },
  { id: 'tv_classify', label: '5. Bảng Phân loại Từ ngữ (2–3 cột)', desc: 'Sự vật / Hoạt động / Đặc điểm · Cùng/Trái nghĩa' },
  { id: 'tv_simile', label: '6. Bảng Phân tích Biện pháp So sánh', desc: '4 cột: Sự vật 1 | Đặc điểm | Từ so sánh | Sự vật 2' },
  { id: 'tv_match', label: '7. Bài tập Nối cột A – B', desc: 'Ghép câu / Nối ý đoạn văn kèm chấm đầu nối' },
  { id: 'tv_mindmap', label: '8. Sơ đồ Tư duy Lập dàn ý Viết đoạn', desc: '3 nhánh: Giới thiệu → Diễn biến → Cảm nghĩ' },
  { id: 'tv_bookcard', label: '9. Mẫu Phiếu Đọc Sách (Đọc mở rộng)', desc: 'Ngày đọc, tên sách, chi tiết hay, 5 ngôi sao' },
  { id: 'tv_form', label: '10. Đơn xin vào Đội / Bản Thông báo', desc: 'Chuẩn thể thức hành chính lớp 3 có dòng chấm' },
  { id: 'tv_email', label: '11. Thư điện tử (Email) & Phong bì thư', desc: 'Khung soạn Email (Đến, Chủ đề) ↔ Phong bì có tem' },
  { id: 'tv_crossword', label: '12. Trò chơi Giải ô chữ Tiếng Việt', desc: 'Lưới ô chữ + từ khóa hàng dọc tự điền đáp án đỏ' },
]

const EXTRA_TV3_BLOCKS = [
  { id: 'tv_writing', label: 'Khung Luyện viết đoạn (có gợi ý)', desc: 'Đổi nhanh Dòng kẻ chấm ↔ Ô ly 4 ô tiểu học' },
  { id: 'mcq', label: 'Câu hỏi Trắc nghiệm (A, B, C, D)', desc: 'Khoanh tròn chữ cái trước ý đúng' },
  { id: 'truefalse', label: 'Bài tập Đúng / Sai (Đ – S)', desc: 'Đánh giá nhận định nội dung bài đọc' },
]

export default function ElementsTab({ onAdd, onAddCanvas }) {
  const [subTab, setSubTab] = useState('tv3')
  const [query, setQuery] = useState('')
  const [stickerCat, setStickerCat] = useState('all')

  const q = normalizeVi(query)

  const filteredPed = useMemo(
    () => PEDAGOGICAL_TV3_12.filter((x) => !q || normalizeVi(`${x.label} ${x.desc}`).includes(q)),
    [q],
  )
  const filteredExtra = useMemo(
    () => EXTRA_TV3_BLOCKS.filter((x) => !q || normalizeVi(`${x.label} ${x.desc}`).includes(q)),
    [q],
  )
  const filteredFrames = useMemo(
    () => G3_FRAME_PRESETS.filter((x) => !q || x.searchKey.includes(q)),
    [q],
  )
  const filteredStickers = useMemo(
    () => G3_STICKERS.filter((s) => (stickerCat === 'all' || s.cat === stickerCat) && (!q || s.searchKey.includes(q))),
    [stickerCat, q],
  )

  return (
    <div className="flex flex-col gap-3">
      {/* Thanh tìm kiếm tiếng Việt không dấu */}
      <div className="relative">
        <Search size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm thành phần (vd: doc hieu, chinh ta, o chu, email)…"
          aria-label="Tìm thành phần Tiếng Việt 3"
          className="h-9 w-full rounded-xl border border-slate-200 bg-white pl-8 pr-8 text-xs font-medium text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-500"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Xóa từ khóa"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-700"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* 4 Sub-tabs lọc nhanh chuẩn Studio */}
      <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200/80 bg-slate-100/70 p-1">
        {SUB_TABS.map(({ id, label, icon: I }) => {
          const on = subTab === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSubTab(id)}
              className={`flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 text-[11px] font-bold transition-all ${
                on
                  ? 'bg-white text-teal-700 shadow-xs ring-1 ring-slate-200/80'
                  : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'
              }`}
            >
              <I size={13} />
              <span>{label}</span>
            </button>
          )
        })}
      </div>

      {/* TAB 1: 12 KHỐI SƯ PHẠM TIẾNG VIỆT 3 – KNTT */}
      {subTab === 'tv3' && (
        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs font-extrabold tracking-tight text-slate-900">12 Khối sư phạm Tiếng Việt 3</span>
              <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-teal-700">KNTT</span>
            </div>
            <p className="mb-2.5 text-[11px] font-medium text-slate-500">Nhấp đúp sửa chữ · Tương thích Đáp án GV &amp; In Đen Trắng</p>
            <div className="flex flex-col gap-1.5">
              {filteredPed.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onAdd(item.id)}
                  className="group flex cursor-pointer flex-col rounded-xl border border-slate-200/80 bg-slate-50/50 px-2.5 py-2 text-left transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:bg-white hover:shadow-sm"
                >
                  <span className="text-xs font-bold text-slate-800 group-hover:text-teal-700">+ {item.label}</span>
                  <span className="text-[10.5px] font-medium text-slate-500">{item.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-2 text-xs font-extrabold tracking-tight text-slate-900">Đánh giá &amp; Khen thưởng Lớp 3</div>
            <div className="flex flex-col gap-1.5">
              <button type="button" onClick={() => onAdd('selfeval')} className="flex h-9 cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/50 px-2.5 text-xs font-semibold text-slate-800 transition-all hover:border-teal-300 hover:bg-white hover:shadow-xs">
                <span>+ Góc tự đánh giá &amp; Chinh phục</span><span className="text-[10px] font-semibold text-slate-400">3 mức</span>
              </button>
              <button type="button" onClick={() => onAdd('praise')} className="flex h-9 cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/50 px-2.5 text-xs font-semibold text-slate-800 transition-all hover:border-teal-300 hover:bg-white hover:shadow-xs">
                <span>+ Lời nhận xét của thầy/cô</span><span className="text-[10px] font-semibold text-slate-400">5 sao</span>
              </button>
              <button type="button" onClick={() => onAdd('footer')} className="flex h-9 cursor-pointer items-center justify-between rounded-xl border border-teal-200 bg-teal-50/70 px-2.5 text-xs font-bold text-teal-800 transition-all hover:border-teal-300 hover:bg-teal-100/70">
                <span>+ Cụm chân trang đầy đủ</span><span className="text-[10px] font-bold text-teal-600">Cả 2 khung</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: KHỐI BÀI TẬP MỞ RỘNG */}
      {subTab === 'extra' && (
        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-extrabold tracking-tight text-slate-900">Khối Luyện tập bổ trợ</span>
              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700">Linh hoạt</span>
            </div>
            <div className="flex flex-col gap-1.5">
              {filteredExtra.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => onAdd(g.id)}
                  className="group flex cursor-pointer flex-col rounded-xl border border-slate-200/80 bg-slate-50/50 px-2.5 py-2 text-left transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:bg-white hover:shadow-sm"
                >
                  <span className="text-xs font-bold text-slate-800 group-hover:text-amber-700">+ {g.label}</span>
                  <span className="text-[10.5px] font-medium text-slate-500">{g.desc}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-teal-100 bg-teal-50/60 p-3 text-[11px] leading-relaxed text-teal-900">
            <div className="mb-1 font-extrabold">Mẹo dùng Đục lỗ thông minh (Cloze):</div>
            Trong khối <strong>Điền âm/vần &amp; Dấu câu</strong>, nhấp đúp vào câu và gõ chữ hoặc dấu câu trong ngoặc vuông như <code className="rounded bg-white px-1 font-bold">[ch]</code>, <code className="rounded bg-white px-1 font-bold">[tr]</code>, <code className="rounded bg-white px-1 font-bold">[?]</code>. Phiếu HS tự biến thành ô trống, bật <strong>Đáp án GV</strong> sẽ hiện chữ đỏ!
          </div>
        </div>
      )}

      {/* TAB 3: KHUNG TRANG TRÍ & DẤU CÂU RỜI */}
      {subTab === 'frames' && (
        <div className="flex flex-col gap-3">
          {G3_FRAME_GROUPS.map((grp) => {
            const list = filteredFrames.filter((f) => f.group === grp.id)
            if (!list.length) return null
            return (
              <div key={grp.id} className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
                <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">{grp.label}</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {list.map((fr) => (
                    <button
                      key={fr.id}
                      type="button"
                      onClick={() => onAddCanvas({ kind: 'g3frame', frameId: fr.id, w: fr.w, h: fr.h, text: fr.text })}
                      className="group flex min-h-[48px] cursor-pointer flex-col justify-center rounded-xl border border-slate-200/80 bg-slate-50/60 px-2.5 py-1.5 text-left transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:bg-white hover:shadow-sm"
                    >
                      <span className="text-[11px] font-bold leading-tight text-slate-800 group-hover:text-teal-700">+ {fr.label}</span>
                      <span className="mt-0.5 truncate text-[9.5px] font-medium text-slate-500">{fr.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )
          })}

          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">Dấu câu &amp; Kí hiệu Tiếng Việt rời</div>
            <div className="flex flex-wrap gap-1.5">
              {['.', ',', '?', '!', ':', ';', '–', '“ ”', '…', '(', ')', '→', '★', '✓'].map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onClick={() => onAddCanvas({
                    kind: 'text',
                    text: sym,
                    w: sym.length > 1 ? 64 : 46,
                    h: 46,
                    style: { fontFamily: '"Baloo 2", sans-serif', fontSize: 20, bold: true, align: 'center', color: '#0f172a' },
                  })}
                  className="flex h-8 min-w-[34px] cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50/60 px-2 font-head text-sm font-bold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:bg-white hover:text-teal-700 hover:shadow-xs"
                >
                  {sym}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: STICKER SVG LỚP 3 */}
      {subTab === 'stickers' && (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-extrabold tracking-tight text-slate-900">60 Sticker SVG Tiếng Việt 3</span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">Trong suốt 100%</span>
          </div>
          <div className="thin-scroll mb-2.5 flex gap-1 overflow-x-auto pb-1">
            {G3_STICKER_CATS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setStickerCat(c.id)}
                className={`flex-none cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-1 text-[10.5px] font-bold transition-all ${
                  stickerCat === c.id
                    ? 'border-teal-600 bg-teal-600 text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-teal-300 hover:bg-white hover:text-slate-900'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {filteredStickers.map((st) => (
              <button
                key={st.id}
                type="button"
                title={st.label}
                onClick={() => onAddCanvas({ kind: 'g3sticker', stickerId: st.id, w: 80, h: 80 })}
                className="group flex h-[68px] cursor-pointer flex-col items-center justify-center rounded-xl border border-slate-200/70 bg-slate-50/40 p-1.5 transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:bg-white hover:shadow-sm"
              >
                <G3StickerSvg id={st.id} size="36px" />
                <span className="mt-1 max-w-full truncate text-[9.5px] font-semibold text-slate-600 group-hover:text-teal-700">{st.label}</span>
              </button>
            ))}
          </div>
          {filteredStickers.length === 0 && (
            <p className="py-4 text-center text-xs font-medium text-slate-400">Không tìm thấy sticker phù hợp.</p>
          )}
        </div>
      )}
    </div>
  )
}
