import React, { useEffect, useRef, useState } from 'react'
import { ArrowRight, BookOpen, Mail, Sparkles, Star } from 'lucide-react'
import Editable from './Editable'

/* ==================== CÔNG CỤ ĐỤC LỖ THÔNG MINH (CLOZE SYNTAX) ==================== */
// Hỗ trợ gõ [ch], [tr], [?], [!]... trong văn bản:
// - Phiếu HS: hiện ô vuông / chỗ trống gọn đẹp
// - Đáp án GV: hiện chữ / dấu câu màu đỏ nổi bật ngay bên trong ô
// - Nhấp đúp để sửa trực tiếp cú pháp [đáp án]
export function ClozeText({ value = '', onCommit, show = false, className = '' }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value)
  const inputRef = useRef(null)

  useEffect(() => {
    setDraft(value)
  }, [value])

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [editing])

  const commit = () => {
    setEditing(false)
    if (draft !== value) onCommit?.(draft)
  }

  if (editing) {
    return (
      <textarea
        ref={inputRef}
        value={draft}
        rows={Math.max(2, Math.min(6, Math.ceil((draft || '').length / 55)))}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setDraft(value)
            setEditing(false)
          }
        }}
        onMouseDown={(e) => e.stopPropagation()}
        className="w-full rounded-lg border-2 border-teal-500 bg-amber-50/70 p-2 font-body text-[0.95em] leading-relaxed text-slate-900 outline-none"
      />
    )
  }

  const parts = String(value || '').split(/(\[[^\]]+\])/g)
  return (
    <span
      onDoubleClick={(e) => {
        e.stopPropagation()
        setEditing(true)
      }}
      title="Nhấp đúp để sửa — đặt chữ hoặc dấu câu trong ngoặc vuông [ch], [?] để tự đục lỗ"
      className={`cursor-text rounded px-0.5 transition-colors hover:bg-amber-100/60 ${className}`}
    >
      {parts.map((part, idx) => {
        if (part.startsWith('[') && part.endsWith(']') && part.length > 2) {
          const ans = part.slice(1, -1)
          const isPunct = /^[.,?!:;–\-""''…()]+$/.test(ans.trim())
          const minW = isPunct ? '1.55em' : `${Math.max(1.9, ans.length * 0.68 + 0.6)}em`
          return (
            <span
              key={idx}
              className={`cloze-box ${isPunct ? 'cloze-punct' : ''}`}
              style={{ minWidth: minW }}
            >
              {show ? <span className="ans">{ans}</span> : '\u00A0'}
            </span>
          )
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>
      })}
    </span>
  )
}

/* ==================== DÒNG VIẾT TAY (DÒNG KẺ CHẤM <-> 4 Ô LY TIỂU HỌC) ==================== */
export function WritingLines({ count = 4, lineStyle = 'dotted', answers = [], show = false, lineArt = false }) {
  const isOly = lineStyle === 'oly4'
  const n = Math.max(1, Math.min(14, Number(count) || 4))
  return (
    <div className="mt-1 flex flex-col">
      {Array.from({ length: n }).map((_, i) => (
        <div
          key={i}
          className={`dline ${isOly ? 'dline-oly4' : ''} px-1.5`}
          style={{
            borderBottomColor: lineArt ? '#111827' : undefined,
          }}
        >
          {show && answers[i] ? <span className="ans text-[0.92em] leading-tight">{answers[i]}</span> : null}
        </div>
      ))}
    </div>
  )
}

/* ==================== 1. KHỐI VĂN BẢN ĐỌC HIỂU (VĂN XUÔI / THƠ) ==================== */
export function TvReadingBlock({ b, upd, lineArt }) {
  const isPoem = b.format === 'poem'
  const glossary = Array.isArray(b.glossary) ? b.glossary : []

  const setGloss = (idx, patch) =>
    upd((x) => ({
      ...x,
      glossary: (x.glossary || []).map((g, j) => (j === idx ? { ...g, ...patch } : g)),
    }))

  return (
    <div className="tv-card" style={{ background: lineArt ? '#fff' : '#f0fdfa', borderColor: lineArt ? '#111' : '#99f6e4' }}>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <div className="flex-1 text-center font-head text-[1.08em] font-extrabold" style={{ color: lineArt ? '#000' : 'var(--accent)' }}>
          <Editable value={b.title || 'Tên bài đọc'} onCommit={(t) => upd((x) => ({ ...x, title: t }))} />
        </div>
        <button
          type="button"
          onClick={() => upd((x) => ({ ...x, format: x.format === 'poem' ? 'prose' : 'poem' }))}
          className="no-print flex-none cursor-pointer rounded-lg border border-teal-300 bg-white px-2 py-0.5 text-[10.5px] font-bold text-teal-800 hover:bg-teal-50"
          title="Chuyển định dạng Văn xuôi / Thơ"
        >
          {isPoem ? 'Định dạng: Thơ' : 'Định dạng: Văn xuôi'}
        </button>
      </div>

      <div
        className={`whitespace-pre-line text-[0.96em] leading-[1.65] text-slate-800 ${
          isPoem ? 'mx-auto max-w-[82%] pl-6 text-left italic' : 'text-justify indent-6'
        }`}
      >
        <Editable
          value={b.content || ''}
          multiline
          onCommit={(t) => upd((x) => ({ ...x, content: t }))}
        />
      </div>

      {b.author && (
        <div className="mt-1.5 text-right text-[0.88em] font-bold italic text-slate-600">
          (<Editable value={b.author} onCommit={(t) => upd((x) => ({ ...x, author: t }))} />)
        </div>
      )}

      {glossary.length > 0 && (
        <div
          className="mt-2.5 rounded-lg border border-dashed px-2.5 py-1.5 text-[0.86em]"
          style={{
            borderColor: lineArt ? '#111' : '#5eead4',
            background: lineArt ? '#fff' : 'rgba(255,255,255,0.85)',
          }}
        >
          <div className="mb-0.5 flex items-center gap-1 font-head font-bold" style={{ color: lineArt ? '#000' : '#0f766e' }}>
            <BookOpen size={13} className="inline" /> Giải nghĩa từ ngữ:
          </div>
          <div className="flex flex-col gap-0.5">
            {glossary.map((g, idx) => (
              <div key={idx} className="leading-snug">
                <span className="font-bold text-slate-900">
                  – <Editable value={g.word} onCommit={(t) => setGloss(idx, { word: t })} />:
                </span>{' '}
                <Editable value={g.meaning} onCommit={(t) => setGloss(idx, { meaning: t })} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/* ==================== 2. KHUNG NGHE – VIẾT / NHỚ – VIẾT (GIẤY Ô LY 4 Ô) ==================== */
export function TvDictationBlock({ b, upd, show, lineArt, globalLineStyle }) {
  const mode = b.dictationMode || 'Nghe – viết'
  const lineStyle = b.lineStyle || 'oly4'
  const lines = b.lines ?? 6
  const sampleLines = String(b.sampleText || '').split('\n').filter(Boolean)

  return (
    <div className="tv-card" style={{ borderColor: lineArt ? '#111' : '#99f6e4' }}>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => upd((x) => ({ ...x, dictationMode: x.dictationMode === 'Nhớ – viết' ? 'Nghe – viết' : 'Nhớ – viết' }))}
          className="rounded-full border px-2.5 py-0.5 text-[0.82em] font-extrabold"
          style={{
            borderColor: lineArt ? '#000' : 'var(--accent)',
            color: lineArt ? '#000' : 'var(--accent)',
            background: lineArt ? '#fff' : 'var(--soft)',
          }}
          title="Bấm để đổi giữa Nghe – viết và Nhớ – viết"
        >
          {mode}
        </button>
        <div className="flex-1 text-center font-head font-extrabold text-slate-900">
          Tên bài: <Editable value={b.title || '………………………………'} onCommit={(t) => upd((x) => ({ ...x, title: t }))} />
        </div>
        <div className="text-[0.85em] font-semibold italic text-slate-600">
          Tác giả: <Editable value={b.author || '………………'} onCommit={(t) => upd((x) => ({ ...x, author: t }))} />
        </div>
      </div>

      <WritingLines
        count={lines}
        lineStyle={lineStyle || globalLineStyle}
        answers={sampleLines}
        show={show}
        lineArt={lineArt}
      />
    </div>
  )
}

/* ==================== 3. KHUNG ÔN CHỮ VIẾT HOA ==================== */
export function TvHandwritingBlock({ b, upd, lineArt }) {
  const letter = b.letter || 'A'
  return (
    <div className="tv-card" style={{ borderColor: lineArt ? '#111' : '#fcd34d', background: lineArt ? '#fff' : '#fffdf7' }}>
      {/* Hàng 1: Chữ viết hoa cỡ lớn in mờ */}
      <div className="mb-1 flex items-center gap-2 text-[0.84em] font-bold text-slate-600">
        <span>Chữ hoa:</span>
        <span className="rounded bg-amber-100 px-1.5 py-0.5 font-head text-amber-900">
          <Editable value={letter} onCommit={(t) => upd((x) => ({ ...x, letter: t }))} />
        </span>
        <span className="ml-2">Tên riêng địa lí:</span>
        <span className="font-bold text-slate-800">
          <Editable value={b.place || 'An Giang'} onCommit={(t) => upd((x) => ({ ...x, place: t }))} />
        </span>
      </div>

      {/* Dòng ô ly lớn 1: Chữ hoa in mờ lặp lại */}
      <div className="dline-oly4-lg flex items-end gap-8 overflow-hidden px-3 pb-1">
        {Array.from({ length: 6 }).map((_, i) => (
          <span
            key={i}
            className="select-none font-serif text-[1.9em] font-bold italic leading-none"
            style={{ color: i === 0 ? (lineArt ? '#111' : '#0f766e') : (lineArt ? '#cbd5e1' : '#94a3b8'), opacity: i === 0 ? 0.9 : 0.42 }}
          >
            {letter}
          </span>
        ))}
      </div>

      {/* Dòng ô ly lớn 2: Tên riêng địa lí in mờ */}
      <div className="dline-oly4-lg flex items-end gap-10 overflow-hidden px-3 pb-1">
        {Array.from({ length: 3 }).map((_, i) => (
          <span
            key={i}
            className="select-none font-serif text-[1.35em] font-semibold italic leading-none"
            style={{ color: i === 0 ? (lineArt ? '#111' : '#0f766e') : '#94a3b8', opacity: i === 0 ? 0.9 : 0.38 }}
          >
            {b.place || 'An Giang'}
          </span>
        ))}
      </div>

      {/* 2 dòng ca dao / tục ngữ ứng dụng */}
      <div className="mt-2 text-[0.84em] font-bold text-slate-600">Câu ứng dụng (ca dao / tục ngữ):</div>
      <div className="dline dline-oly4 flex items-end px-3">
        <span className="font-serif text-[1.05em] italic" style={{ color: lineArt ? '#475569' : '#64748b', opacity: 0.72 }}>
          <Editable value={b.proverb1 || 'Ai ơi bưng bát cơm đầy,'} onCommit={(t) => upd((x) => ({ ...x, proverb1: t }))} />
        </span>
      </div>
      <div className="dline dline-oly4 flex items-end px-3">
        <span className="font-serif text-[1.05em] italic" style={{ color: lineArt ? '#475569' : '#64748b', opacity: 0.72 }}>
          <Editable value={b.proverb2 || 'Dẻo thơm một hạt, đắng cay muôn phần.'} onCommit={(t) => upd((x) => ({ ...x, proverb2: t }))} />
        </span>
      </div>
    </div>
  )
}

/* ==================== 4. BÀI TẬP ĐIỀN ÂM/VẦN & DẤU CÂU (CLOZE) ==================== */
export function TvClozeBlock({ b, upd, show, lineArt }) {
  const items = Array.isArray(b.items) ? b.items : []
  const setItemText = (idx, text) =>
    upd((x) => ({
      ...x,
      items: (x.items || []).map((it, j) => (j === idx ? { ...it, text } : it)),
    }))

  return (
    <div className="flex flex-col gap-2">
      {b.hint && (
        <div
          className="inline-flex w-fit items-center gap-1.5 rounded-lg border px-2.5 py-0.5 text-[0.86em] font-bold"
          style={{
            borderColor: lineArt ? '#000' : '#f59e0b',
            background: lineArt ? '#fff' : '#fffbeb',
            color: lineArt ? '#000' : '#b45309',
          }}
        >
          <span>Gợi ý chọn:</span>
          <Editable value={b.hint} onCommit={(t) => upd((x) => ({ ...x, hint: t }))} />
        </div>
      )}

      {b.passage ? (
        <div className="tv-card leading-[2] text-slate-900">
          <ClozeText value={b.passage} onCommit={(t) => upd((x) => ({ ...x, passage: t }))} show={show} />
        </div>
      ) : null}

      {items.length > 0 && (
        <div className={`grid gap-x-4 gap-y-2 ${items.length >= 4 && !b.singleCol ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {items.map((it, idx) => (
            <div key={idx} className="leading-[1.9] text-slate-900">
              {it.label && <span className="mr-1 font-bold text-slate-700">{it.label}</span>}
              <ClozeText value={it.text} onCommit={(t) => setItemText(idx, t)} show={show} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/* ==================== 5. BẢNG PHÂN LOẠI TỪ NGỮ (2–3 CỘT) ==================== */
export function TvClassifyBlock({ b, upd, show, lineArt }) {
  const cols = Array.isArray(b.columns) ? b.columns : []
  const setCol = (idx, patch) =>
    upd((x) => ({
      ...x,
      columns: (x.columns || []).map((c, j) => (j === idx ? { ...c, ...patch } : c)),
    }))

  const toggleCols = () => {
    upd((x) => {
      const cur = x.columns || []
      if (cur.length >= 3) return { ...x, columns: cur.slice(0, 2) }
      return { ...x, columns: [...cur, { title: 'Từ chỉ đặc điểm', answer: 'xanh biếc, dịu dàng, rực rỡ' }] }
    })
  }

  return (
    <div className="flex flex-col gap-2">
      {b.wordBank && (
        <div
          className="rounded-xl border border-dashed px-3 py-1.5 text-[0.94em] font-semibold leading-relaxed text-slate-800"
          style={{ borderColor: lineArt ? '#000' : '#0d9488', background: lineArt ? '#fff' : '#f0fdfa' }}
        >
          <Editable value={b.wordBank} onCommit={(t) => upd((x) => ({ ...x, wordBank: t }))} />
        </div>
      )}

      <div className="relative">
        <button
          type="button"
          onClick={toggleCols}
          className="no-print absolute -top-7 right-0 cursor-pointer rounded-lg border border-teal-200 bg-white px-2 py-0.5 text-[10.5px] font-bold text-teal-700 hover:bg-teal-50"
        >
          {cols.length >= 3 ? 'Đổi thành 2 cột' : 'Đổi thành 3 cột'}
        </button>

        <table className="w-full border-collapse text-[0.92em]" style={{ borderColor: lineArt ? '#000' : '#0f766e' }}>
          <thead>
            <tr>
              {cols.map((col, idx) => (
                <th
                  key={idx}
                  className="border px-2 py-1.5 text-center font-head font-extrabold"
                  style={{
                    width: `${100 / Math.max(1, cols.length)}%`,
                    borderColor: lineArt ? '#000' : '#0f766e',
                    background: lineArt ? '#fff' : 'var(--soft)',
                    color: lineArt ? '#000' : 'var(--accent)',
                  }}
                >
                  <Editable value={col.title} onCommit={(t) => setCol(idx, { title: t })} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              {cols.map((col, idx) => (
                <td
                  key={idx}
                  className="border p-2 align-top"
                  style={{ borderColor: lineArt ? '#000' : '#0f766e', minHeight: '4.5em' }}
                >
                  {show ? (
                    <div className="ans leading-relaxed">
                      <Editable value={col.answer || ''} onCommit={(t) => setCol(idx, { answer: t })} />
                    </div>
                  ) : (
                    <div className="flex flex-col gap-1">
                      {Array.from({ length: b.lines || 3 }).map((_, li) => (
                        <div key={li} className={`dline ${b.lineStyle === 'oly4' ? 'dline-oly4' : ''} !h-[1.65em]`} />
                      ))}
                    </div>
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ==================== 6. BẢNG PHÂN TÍCH BIỆN PHÁP SO SÁNH ==================== */
export function TvSimileBlock({ b, upd, show, lineArt }) {
  const rows = Array.isArray(b.rows) ? b.rows : []
  const setRow = (idx, patch) =>
    upd((x) => ({
      ...x,
      rows: (x.rows || []).map((r, j) => (j === idx ? { ...r, ...patch } : r)),
    }))

  return (
    <div className="flex flex-col gap-2">
      {b.sentences && (
        <div
          className="rounded-xl border px-3 py-1.5 text-[0.93em] italic leading-relaxed text-slate-800"
          style={{ borderColor: lineArt ? '#000' : '#fcd34d', background: lineArt ? '#fff' : '#fffbeb' }}
        >
          <Editable value={b.sentences} multiline onCommit={(t) => upd((x) => ({ ...x, sentences: t }))} />
        </div>
      )}

      <table className="w-full border-collapse text-[0.9em]">
        <thead>
          <tr>
            {['Sự vật 1', 'Đặc điểm', 'Từ so sánh', 'Sự vật 2'].map((h) => (
              <th
                key={h}
                className="border px-2 py-1.5 text-center font-head font-extrabold"
                style={{
                  borderColor: lineArt ? '#000' : '#0f766e',
                  background: lineArt ? '#fff' : 'var(--soft)',
                  color: lineArt ? '#000' : 'var(--accent)',
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) => (
            <tr key={idx}>
              {['sv1', 'dd', 'tu', 'sv2'].map((k) => (
                <td
                  key={k}
                  className="border px-2 py-2 text-center align-middle"
                  style={{ borderColor: lineArt ? '#000' : '#0f766e', minHeight: '2.2em' }}
                >
                  {r.isSample ? (
                    <span className="font-semibold text-slate-700">
                      <Editable value={r[k] || ''} onCommit={(t) => setRow(idx, { [k]: t })} />
                    </span>
                  ) : show ? (
                    <span className="ans">
                      <Editable value={r[k] || ''} onCommit={(t) => setRow(idx, { [k]: t })} />
                    </span>
                  ) : (
                    <span className="inline-block h-[1.3em]">&nbsp;</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ==================== 7. BÀI TẬP NỐI CỘT A – B (GHÉP CÂU / NỐI Ý) ==================== */
export function TvMatchBlock({ b, upd, show, lineArt }) {
  const left = Array.isArray(b.left) ? b.left : []
  const right = Array.isArray(b.right) ? b.right : []
  const map = Array.isArray(b.map) ? b.map : left.map((_, i) => i)
  const n = Math.max(left.length, right.length, 1)

  const setLeft = (i, text) => upd((x) => ({ ...x, left: (x.left || []).map((v, j) => (j === i ? text : v)) }))
  const setRight = (i, text) => upd((x) => ({ ...x, right: (x.right || []).map((v, j) => (j === i ? text : v)) }))

  return (
    <div className="relative grid grid-cols-[1fr_4.5em_1fr] items-stretch gap-y-2">
      {/* Cột A */}
      <div className="flex flex-col justify-between gap-2">
        {left.map((txt, i) => (
          <div
            key={i}
            className="relative flex min-h-[2.4em] items-center rounded-xl border px-2.5 py-1.5 pr-4 text-[0.92em] font-semibold"
            style={{ borderColor: lineArt ? '#000' : '#0d9488', background: lineArt ? '#fff' : '#f0fdfa' }}
          >
            <Editable value={txt} onCommit={(t) => setLeft(i, t)} />
            <span className="dot absolute -right-[0.42em]" />
          </div>
        ))}
      </div>

      {/* Vùng kẻ nối SVG (hiện nét đỏ khi bật Đáp án GV) */}
      <div className="relative">
        {show && (
          <svg
            viewBox={`0 0 100 ${n * 100}`}
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {left.map((_, i) => {
              const target = map[i] ?? i
              const y1 = i * 100 + 50
              const y2 = target * 100 + 50
              return (
                <line
                  key={i}
                  x1="0"
                  y1={y1}
                  x2="100"
                  y2={y2}
                  stroke="#e11d48"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              )
            })}
          </svg>
        )}
      </div>

      {/* Cột B */}
      <div className="flex flex-col justify-between gap-2">
        {right.map((txt, i) => (
          <div
            key={i}
            className="relative flex min-h-[2.4em] items-center rounded-xl border px-2.5 py-1.5 pl-4 text-[0.92em] font-semibold"
            style={{ borderColor: lineArt ? '#000' : '#f59e0b', background: lineArt ? '#fff' : '#fffbeb' }}
          >
            <span className="dot absolute -left-[0.42em]" />
            <Editable value={txt} onCommit={(t) => setRight(i, t)} />
          </div>
        ))}
      </div>
    </div>
  )
}

/* ==================== 8. SƠ ĐỒ TƯ DUY LẬP DÀN Ý VIẾT ĐOẠN (3–4 NHÁNH) ==================== */
export function TvMindmapBlock({ b, upd, show, lineArt }) {
  const branches = Array.isArray(b.branches) ? b.branches : []
  const setBranch = (idx, patch) =>
    upd((x) => ({
      ...x,
      branches: (x.branches || []).map((br, j) => (j === idx ? { ...br, ...patch } : br)),
    }))

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Đám mây chủ đề */}
      <div
        className="rounded-full border-2 px-4 py-1 text-center font-head text-[0.98em] font-extrabold"
        style={{
          borderColor: lineArt ? '#000' : 'var(--accent)',
          background: lineArt ? '#fff' : 'var(--band)',
          color: lineArt ? '#000' : 'var(--accent)',
        }}
      >
        <Editable value={b.topic || 'Đề bài: Viết đoạn văn ngắn'} onCommit={(t) => upd((x) => ({ ...x, topic: t }))} />
      </div>

      {/* Các nhánh mũi tên nối tiếp */}
      <div className="flex w-full items-stretch gap-1.5">
        {branches.map((br, idx) => (
          <React.Fragment key={idx}>
            <div
              className="flex min-w-0 flex-1 flex-col rounded-2xl border-2 p-2"
              style={{
                borderColor: lineArt ? '#000' : (idx % 2 === 0 ? '#0d9488' : '#f59e0b'),
                background: lineArt ? '#fff' : (idx % 2 === 0 ? '#f0fdfa' : '#fffbeb'),
              }}
            >
              <div className="font-head text-[0.9em] font-extrabold" style={{ color: lineArt ? '#000' : (idx % 2 === 0 ? '#0f766e' : '#b45309') }}>
                <Editable value={br.label} onCommit={(t) => setBranch(idx, { label: t })} />
              </div>
              <div className="mb-1 text-[0.8em] italic text-slate-500">
                <Editable value={br.hint || ''} onCommit={(t) => setBranch(idx, { hint: t })} />
              </div>
              {show && br.answer ? (
                <div className="ans text-[0.86em] leading-snug">
                  <Editable value={br.answer} onCommit={(t) => setBranch(idx, { answer: t })} />
                </div>
              ) : (
                <div className="mt-auto flex flex-col">
                  {Array.from({ length: b.lines || 2 }).map((_, li) => (
                    <div key={li} className={`dline ${b.lineStyle === 'oly4' ? 'dline-oly4' : ''} !h-[1.55em]`} />
                  ))}
                </div>
              )}
            </div>
            {idx < branches.length - 1 && (
              <div className="flex flex-none items-center justify-center text-slate-400">
                <ArrowRight size={16} strokeWidth={2.5} />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

/* ==================== 9. MẪU PHIẾU ĐỌC SÁCH (ĐỌC MỞ RỘNG) ==================== */
export function TvBookCardBlock({ b, upd, show, lineArt }) {
  const lineStyle = b.lineStyle || 'dotted'
  const lines = b.lines ?? 3
  return (
    <div
      className="rounded-2xl border-2 p-3"
      style={{ borderColor: lineArt ? '#000' : '#0d9488', background: lineArt ? '#fff' : '#f0fdfa' }}
    >
      <div className="mb-2 text-center font-head text-[1.08em] font-extrabold uppercase" style={{ color: lineArt ? '#000' : '#0f766e' }}>
        <Editable value={b.cardTitle || 'PHIẾU ĐỌC SÁCH'} onCommit={(t) => upd((x) => ({ ...x, cardTitle: t }))} />
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[0.92em]">
        <div className="flex items-baseline gap-1">
          <span className="flex-none font-bold">Ngày đọc:</span>
          <span className="flex-1 border-b border-dotted border-slate-500">
            {show ? <span className="ans">{b.sampleDate || '15/10/2026'}</span> : '\u00A0'}
          </span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="flex-none font-bold">Tác giả:</span>
          <span className="flex-1 border-b border-dotted border-slate-500">
            {show ? <span className="ans">{b.sampleAuthor || 'Tô Hoài'}</span> : '\u00A0'}
          </span>
        </div>
        <div className="col-span-2 flex items-baseline gap-1">
          <span className="flex-none font-bold">Tên bài / Tên sách:</span>
          <span className="flex-1 border-b border-dotted border-slate-500">
            {show ? <span className="ans">{b.sampleBook || 'Dế Mèn phiêu lưu kí'}</span> : '\u00A0'}
          </span>
        </div>
      </div>

      <div className="mt-2 text-[0.92em] font-bold text-slate-800">
        Chi tiết / Nhân vật em yêu thích nhất:
      </div>
      <WritingLines
        count={lines}
        lineStyle={lineStyle}
        answers={b.sampleDetail ? [b.sampleDetail] : ['Em thích chi tiết Dế Mèn dũng cảm giúp đỡ chị Nhà Trò.']}
        show={show}
        lineArt={lineArt}
      />

      <div className="mt-2.5 flex items-center justify-between gap-2 text-[0.92em]">
        <span className="font-bold text-slate-800">Mức độ yêu thích (Tô màu số ngôi sao):</span>
        <div className="flex items-center gap-1.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={20}
              strokeWidth={1.8}
              className="text-amber-500"
              style={{ stroke: lineArt ? '#000' : '#d97706' }}
              fill={show ? (lineArt ? '#000' : '#f59e0b') : 'none'}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ==================== 10. MẪU ĐƠN XIN VÀO ĐỘI / BẢN THÔNG BÁO ==================== */
export function TvFormBlock({ b, upd, show, lineArt }) {
  const isNotice = b.formKind === 'thongbao'
  const lineStyle = b.lineStyle || 'dotted'
  const lines = b.lines ?? 4

  return (
    <div
      className="relative rounded-xl border-2 bg-white p-3 text-[0.91em]"
      style={{ borderColor: lineArt ? '#000' : '#475569' }}
    >
      <button
        type="button"
        onClick={() =>
          upd((x) => ({
            ...x,
            formKind: x.formKind === 'thongbao' ? 'don' : 'thongbao',
          }))
        }
        className="no-print absolute right-2 top-2 cursor-pointer rounded-lg border border-teal-200 bg-teal-50 px-2 py-0.5 text-[10.5px] font-bold text-teal-800 hover:bg-teal-100"
      >
        {isNotice ? 'Đổi sang: Đơn xin vào Đội' : 'Đổi sang: Bản Thông báo'}
      </button>

      {!isNotice ? (
        <>
          <div className="text-center font-bold uppercase leading-snug">
            <div>ĐỘI THIẾU NIÊN TIỀN PHONG HỒ CHÍ MINH</div>
            <div className="mt-0.5 text-right text-[0.9em] font-normal italic normal-case">
              <Editable value={b.placeDate || '…………, ngày … tháng … năm 20…'} onCommit={(t) => upd((x) => ({ ...x, placeDate: t }))} />
            </div>
          </div>
          <div className="my-1.5 text-center font-head text-[1.12em] font-extrabold uppercase" style={{ color: lineArt ? '#000' : 'var(--accent)' }}>
            <Editable value={b.docTitle || 'ĐƠN XIN VÀO ĐỘI'} onCommit={(t) => upd((x) => ({ ...x, docTitle: t }))} />
          </div>
          <div className="mb-1 font-semibold">
            Kính gửi: <Editable value={b.recipient || 'Ban phụ trách Đội Trường Tiểu học …………………………………'} onCommit={(t) => upd((x) => ({ ...x, recipient: t }))} />
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
            <div>Em tên là: ……………………………………</div>
            <div>Sinh ngày: ……/……/20……</div>
            <div className="col-span-2">Học sinh lớp: ……… Trường Tiểu học: ………………………………………………</div>
          </div>
          <div className="mt-1 font-semibold">Lí do xin vào Đội &amp; lời hứa của em:</div>
          <WritingLines
            count={lines}
            lineStyle={lineStyle}
            answers={show ? ['Em rất yêu thích các hoạt động của Đội và luôn cố gắng chăm ngoan, học giỏi.', 'Em xin hứa thực hiện tốt 5 điều Bác Hồ dạy và Điều lệ Đội.'] : []}
            show={show}
            lineArt={lineArt}
          />
          <div className="mt-2 flex justify-end pr-6 text-center">
            <div>
              <div className="font-bold">Người làm đơn</div>
              <div className="text-[0.82em] italic text-slate-500">(Kí và ghi rõ họ tên)</div>
              <div className="h-6" />
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="flex justify-between text-[0.86em] font-bold">
            <div className="text-center uppercase">
              <Editable value={b.orgName || 'TRƯỜNG TIỂU HỌC …………………'} onCommit={(t) => upd((x) => ({ ...x, orgName: t }))} />
            </div>
            <div className="italic font-normal">
              <Editable value={b.placeDate || '……, ngày … tháng … năm 20…'} onCommit={(t) => upd((x) => ({ ...x, placeDate: t }))} />
            </div>
          </div>
          <div className="my-1.5 text-center font-head text-[1.12em] font-extrabold uppercase" style={{ color: lineArt ? '#000' : 'var(--accent)' }}>
            <Editable value={b.noticeTitle || 'THÔNG BÁO'} onCommit={(t) => upd((x) => ({ ...x, noticeTitle: t }))} />
          </div>
          <div className="mb-1 text-center font-semibold italic">
            <Editable value={b.noticeSub || 'Về việc: ……………………………………………………………………'} onCommit={(t) => upd((x) => ({ ...x, noticeSub: t }))} />
          </div>
          <WritingLines
            count={lines}
            lineStyle={lineStyle}
            answers={show ? ['Thời gian: 8 giờ sáng thứ Bảy tuần này.', 'Địa điểm: Thư viện Trường Tiểu học.', 'Kính mời các bạn học sinh lớp 3 tham gia đầy đủ!'] : []}
            show={show}
            lineArt={lineArt}
          />
          <div className="mt-2 flex justify-end pr-6 text-center">
            <div>
              <div className="font-bold">Người thông báo</div>
              <div className="h-6" />
            </div>
          </div>
        </>
      )}
    </div>
  )
}

/* ==================== 11. MẪU TIN NHẮN / THƯ ĐIỆN TỬ (EMAIL) & PHONG BÌ THƯ ==================== */
export function TvEmailBlock({ b, upd, show, lineArt }) {
  const isEnvelope = b.mailKind === 'envelope'
  const lineStyle = b.lineStyle || 'dotted'
  const lines = b.lines ?? 4

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => upd((x) => ({ ...x, mailKind: x.mailKind === 'envelope' ? 'email' : 'envelope' }))}
        className="no-print absolute -top-7 right-0 cursor-pointer rounded-lg border border-teal-200 bg-white px-2 py-0.5 text-[10.5px] font-bold text-teal-700 hover:bg-teal-50"
      >
        {isEnvelope ? 'Đổi sang: Thư điện tử (Email)' : 'Đổi sang: Phong bì thư'}
      </button>

      {!isEnvelope ? (
        <div
          className="overflow-hidden rounded-xl border-2 bg-white text-[0.91em]"
          style={{ borderColor: lineArt ? '#000' : '#0d9488' }}
        >
          <div
            className="flex items-center justify-between border-b px-3 py-1.5 font-head font-bold"
            style={{
              borderColor: lineArt ? '#000' : '#99f6e4',
              background: lineArt ? '#fff' : '#f0fdfa',
              color: lineArt ? '#000' : '#0f766e',
            }}
          >
            <span className="flex items-center gap-1.5">
              <Mail size={14} /> Thư điện tử mới (Email)
            </span>
            <span className="flex gap-1">
              <span className="h-2.5 w-2.5 rounded-full border border-current opacity-50" />
              <span className="h-2.5 w-2.5 rounded-full border border-current opacity-50" />
            </span>
          </div>
          <div className="p-2.5">
            <div className="flex items-baseline gap-2 border-b border-slate-200 pb-1">
              <span className="font-bold text-slate-600">Đến:</span>
              <Editable value={b.to || 'banthan@email.vn'} onCommit={(t) => upd((x) => ({ ...x, to: t }))} />
            </div>
            <div className="mt-1 flex items-baseline gap-2 border-b border-slate-200 pb-1">
              <span className="font-bold text-slate-600">Chủ đề:</span>
              <Editable value={b.subject || 'Kể chuyện tuần học mới của tớ'} onCommit={(t) => upd((x) => ({ ...x, subject: t }))} />
            </div>
            <div className="mt-1.5 font-semibold text-slate-600">Nội dung:</div>
            <WritingLines
              count={lines}
              lineStyle={lineStyle}
              answers={show ? ['Chào cậu thân mến!', 'Tuần này lớp tớ vừa có buổi đọc sách rất vui ở thư viện.', 'Hẹn sớm nhận được thư hồi âm của cậu nhé!'] : []}
              show={show}
              lineArt={lineArt}
            />
            <div className="mt-1.5 flex justify-end gap-2 font-semibold">
              <span>Ký tên:</span>
              <span className="inline-block min-w-[8em] border-b border-dotted border-slate-500">
                {show ? <span className="ans">Bạn của cậu – Minh An</span> : '\u00A0'}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div
          className="relative rounded-xl border-2 border-dashed bg-white p-3.5 text-[0.91em]"
          style={{ borderColor: lineArt ? '#000' : '#0d9488' }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="font-bold text-slate-800">Người gửi:</div>
              <div className="dline !h-[1.6em]">{show && <span className="ans">Nguyễn Minh An – Lớp 3A</span>}</div>
              <div className="dline !h-[1.6em]">{show && <span className="ans">Trường Tiểu học Hoa Sen</span>}</div>
            </div>
            <div
              className="flex h-16 w-14 flex-none flex-col items-center justify-center rounded-md border-2 border-dashed text-[10px] font-bold text-slate-400"
              style={{ borderColor: lineArt ? '#000' : '#f59e0b' }}
            >
              <span>Ô DÁN</span>
              <span>TEM</span>
            </div>
          </div>
          <div className="mt-4 ml-auto w-[62%]">
            <div className="font-bold text-slate-800">Người nhận:</div>
            <div className="dline !h-[1.6em]">{show && <span className="ans">Ông bà ngoại kính yêu</span>}</div>
            <div className="dline !h-[1.6em]">{show && <span className="ans">Xóm 3, xã Quỳnh Lâm, Nghệ An</span>}</div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ==================== 12. KHUNG TRÒ CHƠI GIẢI Ô CHỮ TIẾNG VIỆT ==================== */
export function TvCrosswordBlock({ b, upd, show, lineArt }) {
  const rows = Array.isArray(b.rows) ? b.rows : []
  const keyCol = Number.isFinite(Number(b.keywordCol)) ? Number(b.keywordCol) : 2

  const maxRight = rows.reduce((mx, r) => {
    const letters = Array.from(String(r.word || '').replace(/\s+/g, '').toUpperCase())
    const offset = Number(r.offset) || 0
    return Math.max(mx, offset + letters.length)
  }, keyCol + 3)

  const setRow = (idx, patch) =>
    upd((x) => ({
      ...x,
      rows: (x.rows || []).map((r, j) => (j === idx ? { ...r, ...patch } : r)),
    }))

  return (
    <div className="flex flex-col gap-2.5">
      {/* Lưới ô chữ */}
      <div className="flex flex-col items-center gap-1 overflow-x-auto py-1">
        {rows.map((r, rIdx) => {
          const letters = Array.from(String(r.word || '').replace(/\s+/g, '').toUpperCase())
          const offset = Number(r.offset) || 0
          return (
            <div key={rIdx} className="flex items-center gap-1">
              <span className="w-5 text-right text-[0.82em] font-extrabold text-slate-500">{rIdx + 1}.</span>
              <div className="flex gap-1">
                {Array.from({ length: maxRight }).map((_, cIdx) => {
                  const charIdx = cIdx - offset
                  const hasCell = charIdx >= 0 && charIdx < letters.length
                  const isKey = cIdx === keyCol
                  if (!hasCell) {
                    return <span key={cIdx} className="inline-block h-[1.85em] w-[1.85em]" />
                  }
                  return (
                    <span
                      key={cIdx}
                      className="inline-flex h-[1.85em] w-[1.85em] items-center justify-center rounded-[0.3em] border font-head text-[0.95em] font-extrabold"
                      style={{
                        borderColor: lineArt ? '#000' : (isKey ? '#d97706' : '#0f766e'),
                        borderWidth: isKey ? '2px' : '1.4px',
                        background: lineArt ? '#fff' : (isKey ? '#fef3c7' : '#ffffff'),
                      }}
                    >
                      {show ? <span className="ans">{letters[charIdx]}</span> : ''}
                    </span>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      {/* Từ khóa hàng dọc */}
      {b.keyword && (
        <div className="text-center text-[0.88em] font-bold text-slate-700">
          <Sparkles size={13} className="mr-1 inline text-amber-500" />
          Từ khóa hàng dọc: {show ? <span className="ans">{b.keyword}</span> : <span className="text-slate-400">…………………………</span>}
        </div>
      )}

      {/* Gợi ý hàng ngang */}
      <div className="grid grid-cols-1 gap-1 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-[0.88em]">
        {rows.map((r, idx) => (
          <div key={idx} className="leading-snug">
            <span className="font-extrabold text-teal-800">Hàng ngang {idx + 1}:</span>{' '}
            <Editable value={r.clue} onCommit={(t) => setRow(idx, { clue: t })} />
          </div>
        ))}
      </div>
    </div>
  )
}

/* ==================== KHUNG LUYỆN VIẾT ĐOẠN (KÈM GỢI Ý & TÙY CHỈNH DÒNG) ==================== */
export function TvWritingBlock({ b, upd, show, lineArt, globalLineStyle }) {
  const lineStyle = b.lineStyle || globalLineStyle || 'dotted'
  const lines = b.lines ?? 5
  const sampleLines = String(b.sample || '').split('\n').filter(Boolean)

  return (
    <div className="flex flex-col gap-1.5">
      {b.guide && (
        <div
          className="rounded-xl border border-dashed px-3 py-1.5 text-[0.88em] italic text-slate-700"
          style={{ borderColor: lineArt ? '#000' : '#f59e0b', background: lineArt ? '#fff' : '#fffbeb' }}
        >
          <span className="font-bold not-italic text-amber-800">Gợi ý: </span>
          <Editable value={b.guide} onCommit={(t) => upd((x) => ({ ...x, guide: t }))} />
        </div>
      )}
      <WritingLines count={lines} lineStyle={lineStyle} answers={sampleLines} show={show} lineArt={lineArt} />
    </div>
  )
}
