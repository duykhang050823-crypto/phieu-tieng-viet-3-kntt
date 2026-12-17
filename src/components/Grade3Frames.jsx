import React from 'react'
import Editable from './Editable'
import { normalizeVi } from '../data/themes'

export const G3_FRAME_GROUPS = [
  { id: 'reading', label: 'Trích dẫn & Đọc hiểu (4)' },
  { id: 'writing', label: 'Chính tả & Luyện viết (4)' },
  { id: 'dialog', label: 'Đối thoại & Đánh giá (4)' },
  { id: 'div', label: 'Dải phân cách văn học (4)' },
]

// 16 Khung & Hình khối trang trí đặc thù Tiếng Việt 3 – KNTT
const RAW_FRAMES = [
  // 1. Trích dẫn & Đọc hiểu (4)
  ['tv_quote_poem', 'reading', 'Khung trích dẫn thơ', 'Có dấu ngoặc kép nghệ thuật mềm mại', 330, 118, '“Quê hương là chùm khế ngọt\nCho con trèo hái mỗi ngày…”'],
  ['tv_glossary', 'reading', 'Khung “Góc Giải nghĩa từ”', 'Hộp giải thích từ khó trong bài đọc', 310, 112, 'Giải nghĩa từ:\n– Ban mai: buổi sáng sớm khi mặt trời mới mọc.'],
  ['tv_main_idea', 'reading', 'Khung “Nội dung chính”', 'Tóm tắt ý nghĩa câu chuyện / bài thơ', 320, 108, 'Nội dung bài đọc: Ca ngợi tình cảm gia đình ấm áp, yêu thương.'],
  ['tv_title_ribbon', 'reading', 'Ruy-băng Tiêu đề bài học', 'Dải ruy-băng trang nhã nổi bật', 310, 60, 'PHẦN I. ĐỌC HIỂU VĂN BẢN'],

  // 2. Chính tả & Luyện viết (4)
  ['tv_spell_tip', 'writing', 'Khung “Mẹo Chính tả”', 'Ghi nhớ luật c/k, g/gh, ng/ngh, ch/tr', 310, 112, 'Mẹo Chính tả: Trước e, ê, i luôn viết k, gh, ngh!'],
  ['tv_write_hint', 'writing', 'Khung “Gợi ý viết đoạn hay”', 'Dàn ý nhanh & từ ngữ gợi tả', 320, 118, 'Gợi ý viết đoạn hay: Mở đầu giới thiệu → Kể 2–3 chi tiết nổi bật → Nêu cảm nghĩ của em.'],
  ['tv_oly4_frame', 'writing', 'Khung giấy 4 ô ly luyện chữ', 'Ô ly tiểu học chuẩn vở lớp 3', 310, 145, 'Luyện viết sạch đẹp:'],
  ['tv_ltvc_note', 'writing', 'Khung “Ghi nhớ LTVC”', 'Tóm tắt So sánh, Câu kể/hỏi/cảm/khiến', 310, 112, 'Ghi nhớ: Biện pháp so sánh thường dùng các từ: như, tựa, giống như, là…'],

  // 3. Đối thoại & Đánh giá (4)
  ['tv_bubble_left', 'dialog', 'Bong bóng thoại (Trái)', 'Nhân vật trò chuyện hướng sang trái', 280, 96, '“Cậu có muốn cùng tớ vào thư viện đọc sách không?”'],
  ['tv_bubble_right', 'dialog', 'Bong bóng thoại (Phải)', 'Nhân vật đáp lời hướng sang phải', 280, 96, '“Tuyệt quá! Chúng mình cùng đi ngay thôi!”'],
  ['tv_eval_card', 'dialog', 'Thẻ “Góc Tự đánh giá”', '3 mức tự đánh giá sinh động', 290, 82, 'Góc Tự đánh giá:\n☐ Rất hiểu bài   ☐ Hiểu bài   ☐ Cần rèn thêm'],
  ['tv_teacher_card', 'dialog', 'Thẻ “Nhận xét thầy/cô”', 'Khung lời khen kèm 5 ngôi sao', 300, 96, 'Nhận xét của thầy/cô:\nLời văn trong sáng, chữ viết rất tiến bộ! ★★★★★'],

  // 4. Dải phân cách văn học (4)
  ['tv_div_quill', 'div', 'Dải phân cách Bút lông', 'Ngăn phần bài tập phong cách văn học', 390, 34, ''],
  ['tv_div_book', 'div', 'Dải phân cách Trang sách mở', 'Biểu tượng quyển sách ở giữa', 390, 34, ''],
  ['tv_div_lotus', 'div', 'Dải phân cách Cánh hoa sen', 'Họa tiết hoa sen thanh nhã', 390, 34, ''],
  ['tv_div_leaves', 'div', 'Dải phân cách Lá xanh & Chim', 'Đường lá mảnh tươi sáng', 390, 34, ''],
]

export const G3_FRAME_PRESETS = RAW_FRAMES.map(([id, group, label, desc, w, h, text]) => ({
  id,
  group,
  label,
  desc,
  w,
  h,
  text,
  searchKey: normalizeVi(`${label} ${desc} ${group}`),
}))

export function G3FrameContent({ item, onUpdate, lineArt }) {
  const f = item.frameId || item.shape
  const st = item.style || {}
  const txtCol = lineArt ? '#000000' : (st.color || '#0f172a')
  const fs = st.fontSize ? `${st.fontSize}pt` : '12pt'

  // 1. Khung trích dẫn thơ (dấu ngoặc kép nghệ thuật)
  if (f === 'tv_quote_poem') {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center rounded-2xl border-2 px-7 py-3"
        style={{
          background: lineArt ? '#ffffff' : (st.bg || '#fffdf7'),
          borderColor: lineArt ? '#000000' : (st.borderColor || '#d97706'),
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-2.5 top-0 font-serif text-4xl font-bold leading-none select-none"
          style={{ color: lineArt ? '#000000' : '#f59e0b', opacity: 0.75 }}
        >
          “
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 bottom-0 font-serif text-4xl font-bold leading-none select-none"
          style={{ color: lineArt ? '#000000' : '#f59e0b', opacity: 0.75 }}
        >
          ”
        </span>
        <div className="whitespace-pre-line text-center font-serif italic leading-relaxed" style={{ fontSize: fs, color: txtCol }}>
          <Editable value={item.text || ''} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 2. Khung Góc Giải nghĩa từ
  if (f === 'tv_glossary') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-center rounded-2xl border-2 border-dashed p-3 pt-4"
        style={{
          background: lineArt ? '#ffffff' : (st.bg || '#f0fdfa'),
          borderColor: lineArt ? '#000000' : (st.borderColor || '#0d9488'),
        }}
      >
        <span
          className="absolute -top-2.5 left-3 rounded-full border px-2.5 py-0.5 font-head text-[10px] font-extrabold uppercase tracking-wide"
          style={{
            background: lineArt ? '#ffffff' : '#0f766e',
            color: lineArt ? '#000000' : '#ffffff',
            borderColor: lineArt ? '#000000' : '#0f766e',
          }}
        >
          Góc Giải nghĩa từ
        </span>
        <div className="whitespace-pre-line font-semibold leading-snug" style={{ fontSize: fs, color: txtCol }}>
          <Editable value={item.text || ''} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 3. Khung Nội dung chính bài đọc
  if (f === 'tv_main_idea') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-center rounded-2xl border-2 p-3 pl-4"
        style={{
          background: lineArt ? '#ffffff' : (st.bg || '#fff1f2'),
          borderColor: lineArt ? '#000000' : (st.borderColor || '#f43f5e'),
        }}
      >
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-1.5 top-2 w-1.5 rounded-full"
          style={{ background: lineArt ? '#000000' : '#e11d48' }}
        />
        <div className="whitespace-pre-line font-bold leading-snug" style={{ fontSize: fs, color: lineArt ? '#000' : (st.color || '#881337') }}>
          <Editable value={item.text || ''} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 4. Ruy-băng Tiêu đề bài học
  if (f === 'tv_title_ribbon') {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <svg viewBox="0 0 310 60" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M10 9h290l-16 21 16 21H10l16-21z" fill={lineArt ? '#ffffff' : (st.bg || '#ccfbf1')} stroke={lineArt ? '#000' : '#0f766e'} strokeWidth="2.6" strokeLinejoin="round" />
        </svg>
        <div className="relative z-10 px-7 text-center font-head font-extrabold" style={{ fontSize: fs, color: lineArt ? '#000' : (st.color || '#115e59') }}>
          <Editable value={item.text || 'PHẦN I. ĐỌC HIỂU VĂN BẢN'} onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 5. Khung Mẹo Chính tả
  if (f === 'tv_spell_tip') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-center rounded-2xl border-2 p-3 pt-4"
        style={{
          background: lineArt ? '#ffffff' : (st.bg || '#fffbeb'),
          borderColor: lineArt ? '#000000' : (st.borderColor || '#f59e0b'),
        }}
      >
        <span
          className="absolute -top-2.5 left-3 rounded-full border px-2.5 py-0.5 font-head text-[10px] font-extrabold uppercase"
          style={{
            background: lineArt ? '#ffffff' : '#d97706',
            color: lineArt ? '#000000' : '#ffffff',
            borderColor: lineArt ? '#000000' : '#d97706',
          }}
        >
          Mẹo Chính tả
        </span>
        <div className="whitespace-pre-line font-bold leading-snug" style={{ fontSize: fs, color: lineArt ? '#000' : (st.color || '#78350f') }}>
          <Editable value={item.text || ''} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 6. Khung Gợi ý viết đoạn hay
  if (f === 'tv_write_hint') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-center rounded-2xl border-2 p-3 pt-4"
        style={{
          background: lineArt ? '#ffffff' : (st.bg || '#f0fdf4'),
          borderColor: lineArt ? '#000000' : (st.borderColor || '#16a34a'),
        }}
      >
        <span
          className="absolute -top-2.5 left-3 rounded-full border px-2.5 py-0.5 font-head text-[10px] font-extrabold uppercase"
          style={{
            background: lineArt ? '#ffffff' : '#15803d',
            color: lineArt ? '#000000' : '#ffffff',
            borderColor: lineArt ? '#000000' : '#15803d',
          }}
        >
          Gợi ý viết đoạn hay
        </span>
        <div className="whitespace-pre-line font-semibold leading-snug" style={{ fontSize: fs, color: lineArt ? '#000' : (st.color || '#14532d') }}>
          <Editable value={item.text || ''} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 7. Khung giấy 4 ô ly luyện chữ
  if (f === 'tv_oly4_frame') {
    return (
      <div
        className="oly4-box flex h-full w-full flex-col rounded-xl border-2 p-2.5"
        style={{
          borderColor: lineArt ? '#000000' : (st.borderColor || '#0d9488'),
          backgroundColor: '#ffffff',
        }}
      >
        <div className="mb-1 font-head text-[11px] font-extrabold" style={{ color: lineArt ? '#000' : '#0f766e' }}>
          <Editable value={item.text || 'Luyện viết sạch đẹp:'} onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 8. Khung Ghi nhớ LTVC
  if (f === 'tv_ltvc_note') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-center rounded-2xl border-2 p-3 pt-4"
        style={{
          background: lineArt ? '#ffffff' : (st.bg || '#f5f3ff'),
          borderColor: lineArt ? '#000000' : (st.borderColor || '#7c3aed'),
        }}
      >
        <span
          className="absolute -top-2.5 left-3 rounded-full border px-2.5 py-0.5 font-head text-[10px] font-extrabold uppercase"
          style={{
            background: lineArt ? '#ffffff' : '#6d28d9',
            color: lineArt ? '#000000' : '#ffffff',
            borderColor: lineArt ? '#000000' : '#6d28d9',
          }}
        >
          Ghi nhớ Luyện từ &amp; Câu
        </span>
        <div className="whitespace-pre-line font-semibold leading-snug" style={{ fontSize: fs, color: lineArt ? '#000' : (st.color || '#4c1d95') }}>
          <Editable value={item.text || ''} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 9 & 10. Bong bóng thoại nhân vật (Trái / Phải)
  if (f === 'tv_bubble_left' || f === 'tv_bubble_right') {
    const isLeft = f === 'tv_bubble_left'
    return (
      <div className="relative flex h-full w-full items-center justify-center p-2 pb-4">
        <svg viewBox="0 0 280 96" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path
            d={isLeft
              ? 'M16 8h248a12 12 0 0 1 12 12v48a12 12 0 0 1-12 12H58l-22 12 4-12H16A12 12 0 0 1 4 68V20A12 12 0 0 1 16 8z'
              : 'M16 8h248a12 12 0 0 1 12 12v48a12 12 0 0 1-12 12h-24l4 12-22-12H16A12 12 0 0 1 4 68V20A12 12 0 0 1 16 8z'}
            fill={lineArt ? '#ffffff' : (st.bg || (isLeft ? '#f0fdfa' : '#fffbeb'))}
            stroke={lineArt ? '#000000' : (st.borderColor || (isLeft ? '#0d9488' : '#d97706'))}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
        <div className="relative z-10 px-3 text-center font-semibold italic leading-snug" style={{ fontSize: fs, color: txtCol }}>
          <Editable value={item.text || ''} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 11. Khung thẻ Góc Tự đánh giá
  if (f === 'tv_eval_card') {
    return (
      <div
        className="flex h-full w-full items-center justify-center rounded-2xl border-2 px-3 py-2 text-center"
        style={{
          background: lineArt ? '#ffffff' : (st.bg || '#ecfdf5'),
          borderColor: lineArt ? '#000000' : (st.borderColor || '#059669'),
        }}
      >
        <div className="whitespace-pre-line font-bold leading-snug" style={{ fontSize: fs, color: lineArt ? '#000' : (st.color || '#065f46') }}>
          <Editable value={item.text || ''} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 12. Khung thẻ Nhận xét của thầy/cô
  if (f === 'tv_teacher_card') {
    return (
      <div
        className="flex h-full w-full items-center justify-center rounded-2xl border-2 border-dashed px-3.5 py-2 text-center"
        style={{
          background: lineArt ? '#ffffff' : (st.bg || '#fff1f2'),
          borderColor: lineArt ? '#000000' : (st.borderColor || '#e11d48'),
        }}
      >
        <div className="whitespace-pre-line font-bold leading-snug" style={{ fontSize: fs, color: lineArt ? '#000' : (st.color || '#9f1239') }}>
          <Editable value={item.text || ''} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 13. Dải phân cách Bút lông
  if (f === 'tv_div_quill') {
    const col = lineArt ? '#000' : (st.borderColor || '#0f766e')
    return (
      <svg viewBox="0 0 390 34" className="h-full w-full" aria-hidden="true">
        <line x1="10" y1="17" x2="165" y2="17" stroke={col} strokeWidth="2" strokeDasharray="5 4" />
        <line x1="225" y1="17" x2="380" y2="17" stroke={col} strokeWidth="2" strokeDasharray="5 4" />
        <path d="M180 24c8-14 22-20 30-16-4 10-14 16-24 16l-8 4 2-4z" fill={lineArt ? '#fff' : '#f59e0b'} stroke={col} strokeWidth="1.8" />
        <path d="M178 26l26-16" stroke={col} strokeWidth="1.4" />
      </svg>
    )
  }

  // 14. Dải phân cách Trang sách mở
  if (f === 'tv_div_book') {
    const col = lineArt ? '#000' : (st.borderColor || '#0d9488')
    return (
      <svg viewBox="0 0 390 34" className="h-full w-full" aria-hidden="true">
        <line x1="10" y1="17" x2="164" y2="17" stroke={col} strokeWidth="1.8" />
        <line x1="226" y1="17" x2="380" y2="17" stroke={col} strokeWidth="1.8" />
        <path d="M174 10q10-4 21 2q11-6 21-2v15q-10-4-21 2q-11-6-21-2z" fill={lineArt ? '#fff' : '#ccfbf1'} stroke={col} strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="195" y1="12" x2="195" y2="27" stroke={col} strokeWidth="1.6" />
      </svg>
    )
  }

  // 15. Dải phân cách Cánh hoa sen
  if (f === 'tv_div_lotus') {
    const col = lineArt ? '#000' : (st.borderColor || '#be185d')
    return (
      <svg viewBox="0 0 390 34" className="h-full w-full" aria-hidden="true">
        <line x1="10" y1="18" x2="166" y2="18" stroke={col} strokeWidth="1.6" strokeDasharray="3 4" />
        <line x1="224" y1="18" x2="380" y2="18" stroke={col} strokeWidth="1.6" strokeDasharray="3 4" />
        <path d="M195 6c5 6 6 14 0 20c-6-6-5-14 0-20z" fill={lineArt ? '#fff' : '#f472b6'} stroke={col} strokeWidth="1.5" />
        <path d="M195 25c-9-2-15-8-14-15c7 2 12 7 14 15z" fill={lineArt ? '#fff' : '#fbcfe8'} stroke={col} strokeWidth="1.4" />
        <path d="M195 25c9-2 15-8 14-15c-7 2-12 7-14 15z" fill={lineArt ? '#fff' : '#fbcfe8'} stroke={col} strokeWidth="1.4" />
      </svg>
    )
  }

  // 16. Dải phân cách Lá xanh & Cánh chim
  const col = lineArt ? '#000' : (st.borderColor || '#15803d')
  return (
    <svg viewBox="0 0 390 34" className="h-full w-full" aria-hidden="true">
      <path d="M14 20q90-10 181 0t181 0" fill="none" stroke={col} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M175 18c6-10 16-12 20-6-6 6-13 9-20 6z" fill={lineArt ? '#fff' : '#4ade80'} stroke={col} strokeWidth="1.4" />
      <path d="M215 18c-6-10-16-12-20-6 6 6 13 9 20 6z" fill={lineArt ? '#fff' : '#86efac'} stroke={col} strokeWidth="1.4" />
      <path d="M90 12q6-6 12 0q6-6 12 0M276 12q6-6 12 0q6-6 12 0" fill="none" stroke={col} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}
