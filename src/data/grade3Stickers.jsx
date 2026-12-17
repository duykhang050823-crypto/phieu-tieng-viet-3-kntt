import React from 'react'
import { normalizeVi } from './themes'

export const G3_STICKER_CATS = [
  { id: 'all', label: 'Tất cả (60)' },
  { id: 'books', label: 'Sách & Dấu câu (10)' },
  { id: 'nature', label: 'Thiên nhiên (10)' },
  { id: 'story', label: 'Truyện & Con vật (10)' },
  { id: 'vietnam', label: 'Quê hương VN (10)' },
  { id: 'life', label: 'Giao tiếp & Đời sống (10)' },
  { id: 'reward', label: 'Khen thưởng (10)' },
]

// 60 Sticker SVG Tiếng Việt 3 – nền trong suốt 100% (tuyệt đối không có khung trắng bao quanh)
const RAW_STICKERS = [
  // 1. Sách vở, Chữ viết & Dấu câu vui nhộn (10)
  ['tvs_openbook', 'books', 'Quyển sách mở bay chữ'],
  ['tvs_fountainpen', 'books', 'Bút máy mực tím'],
  ['tvs_qmark', 'books', 'Dấu chấm hỏi cười'],
  ['tvs_emark', 'books', 'Dấu chấm than cười'],
  ['tvs_comma', 'books', 'Dấu phẩy vui nhộn'],
  ['tvs_quotes', 'books', 'Dấu ngoặc kép'],
  ['tvs_letter_a', 'books', 'Chữ A đội mũ'],
  ['tvs_libcard', 'books', 'Thẻ thư viện'],
  ['tvs_redscarf', 'books', 'Khăn quàng đỏ'],
  ['tvs_schooldrum', 'books', 'Trống trường'],

  // 2. Thiên nhiên & Bầu trời (10)
  ['tvs_rainbow', 'nature', 'Cầu vồng tươi sáng'],
  ['tvs_raincloud', 'nature', 'Đám mây mưa'],
  ['tvs_sun', 'nature', 'Ông mặt trời'],
  ['tvs_moon', 'nature', 'Trăng khuyết'],
  ['tvs_kapok', 'nature', 'Cây gạo hoa đỏ'],
  ['tvs_palmleaf', 'nature', 'Lá cọ xanh'],
  ['tvs_wave', 'nature', 'Sóng biển'],
  ['tvs_cockscomb', 'nature', 'Bông hoa mào gà'],
  ['tvs_lotus', 'nature', 'Bông hoa sen'],
  ['tvs_mushroom', 'nature', 'Cây nấm rừng'],

  // 3. Nhân vật Truyện & Con vật quen thuộc (10)
  ['tvs_toad', 'story', 'Chú Cóc kiện Trời'],
  ['tvs_rabbit_persimmon', 'story', 'Thỏ con ôm quả hồng'],
  ['tvs_cat_fish', 'story', 'Mèo đi câu cá'],
  ['tvs_sparrow', 'story', 'Chim sẻ nhỏ'],
  ['tvs_elephant', 'story', 'Voi rừng Trường Sơn'],
  ['tvs_grasshopper', 'story', 'Châu chấu xanh'],
  ['tvs_puppy', 'story', 'Chó đốm con'],
  ['tvs_butterflies', 'story', 'Đàn bướm'],
  ['tvs_tailorbird', 'story', 'Chim chích bông'],
  ['tvs_robot_book', 'story', 'Rô-bốt đọc sách'],

  // 4. Đất nước & Quê hương Việt Nam (10)
  ['tvs_nharong', 'vietnam', 'Nhà rông Tây Nguyên'],
  ['tvs_huongboat', 'vietnam', 'Thuyền trên sông Hương'],
  ['tvs_kite', 'vietnam', 'Cánh diều quê hương'],
  ['tvs_lighthouse', 'vietnam', 'Ngọn hải đăng'],
  ['tvs_bamboo', 'vietnam', 'Lũy tre làng'],
  ['tvs_stone_steps', 'vietnam', 'Bậc đá vùng cao'],
  ['tvs_vnflag', 'vietnam', 'Cờ Tổ quốc'],
  ['tvs_vnmap', 'vietnam', 'Bản đồ Việt Nam'],
  ['tvs_bronzetrum', 'vietnam', 'Trống đồng mini'],
  ['tvs_earth', 'vietnam', 'Trái Đất xanh'],

  // 5. Giao tiếp & Đời sống (10)
  ['tvs_envelope', 'life', 'Phong bì thư'],
  ['tvs_phone', 'life', 'Điện thoại cổ điển'],
  ['tvs_email_pc', 'life', 'Máy tính gửi Email'],
  ['tvs_mic', 'life', 'Micro nói và nghe'],
  ['tvs_speaker', 'life', 'Loa phát thanh bản tin'],
  ['tvs_bdaycard', 'life', 'Tấm thiệp sinh nhật'],
  ['tvs_pottedplant', 'life', 'Chậu cây nhỏ'],
  ['tvs_giftbox', 'life', 'Hộp quà'],
  ['tvs_bicycle', 'life', 'Chiếc xe đạp'],
  ['tvs_cozyhouse', 'life', 'Căn nhà nhỏ ấm áp'],

  // 6. Khen thưởng Văn hay Chữ tốt (10)
  ['tvs_stamp_hand', 'reward', 'Tem “Chữ viết đẹp!”'],
  ['tvs_stamp_idea', 'reward', 'Tem “Ý văn hay!”'],
  ['tvs_stamp_read', 'reward', 'Tem “Đọc diễn cảm!”'],
  ['tvs_stamp_spell', 'reward', 'Tem “Chính tả chuẩn!”'],
  ['tvs_badge_pen', 'reward', 'Huy hiệu “Cây bút nhí”'],
  ['tvs_badge_reader', 'reward', 'Huy hiệu “Mọt sách chăm chỉ”'],
  ['tvs_flower10', 'reward', 'Hoa điểm 10'],
  ['tvs_5stars', 'reward', 'Chùm 5 sao vàng'],
  ['tvs_goldcup', 'reward', 'Cúp Vàng Tiếng Việt'],
  ['tvs_stamp_try', 'reward', 'Tem “Cần rèn thêm nét chữ”'],
]

export const G3_STICKERS = RAW_STICKERS.map(([id, cat, label]) => ({
  id,
  cat,
  label,
  searchKey: normalizeVi(`${label} ${cat} ${id}`),
}))

const renderArt = (id) => {
  switch (id) {
    /* ===== 1. SÁCH VỞ, CHỮ VIẾT & DẤU CÂU ===== */
    case 'tvs_openbook':
      return (
        <>
          <path d="M8 46q12-7 24 0q12-7 24 0V22q-12-7-24 0q-12-7-24 0z" fill="#fef3c7" stroke="#0f766e" strokeWidth="2.4" strokeLinejoin="round" />
          <line x1="32" y1="22" x2="32" y2="46" stroke="#0f766e" strokeWidth="2" />
          <path d="M14 29h12M14 35h10M38 29h12M38 35h10" stroke="#0d9488" strokeWidth="1.6" strokeLinecap="round" />
          <text x="19" y="16" fontSize="11" fontWeight="800" fill="#e11d48">A</text>
          <text x="34" y="13" fontSize="10" fontWeight="800" fill="#d97706">B</text>
          <text x="45" y="17" fontSize="10" fontWeight="800" fill="#0284c7">C</text>
        </>
      )
    case 'tvs_fountainpen':
      return (
        <>
          <g transform="rotate(-38 32 32)">
            <rect x="26" y="10" width="12" height="30" rx="5" fill="#7c3aed" stroke="#4c1d95" strokeWidth="2" />
            <rect x="25" y="34" width="14" height="5" rx="1.5" fill="#fbbf24" stroke="#92400e" strokeWidth="1.4" />
            <polygon points="27,39 37,39 32,54" fill="#e2e8f0" stroke="#334155" strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="32" cy="45" r="1.6" fill="#4c1d95" />
          </g>
          <circle cx="48" cy="50" r="3.5" fill="#a855f7" opacity="0.7" />
        </>
      )
    case 'tvs_qmark':
      return (
        <>
          <path d="M21 22c0-7 5-12 12-12s12 4.5 12 11c0 6-6 8-9 11-2 2-2 4-2 6" fill="none" stroke="#0d9488" strokeWidth="7.5" strokeLinecap="round" />
          <circle cx="33" cy="49" r="5" fill="#f59e0b" stroke="#92400e" strokeWidth="1.8" />
          <circle cx="30" cy="18" r="1.7" fill="#fff" />
          <circle cx="37" cy="18" r="1.7" fill="#fff" />
          <path d="M30 22q3.5 3 7 0" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )
    case 'tvs_emark':
      return (
        <>
          <rect x="26" y="8" width="12" height="31" rx="6" fill="#e11d48" stroke="#881337" strokeWidth="2" />
          <circle cx="32" cy="50" r="6" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
          <circle cx="29.5" cy="19" r="1.5" fill="#fff" />
          <circle cx="34.5" cy="19" r="1.5" fill="#fff" />
          <path d="M29 24q3 2.5 6 0" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )
    case 'tvs_comma':
      return (
        <>
          <path d="M32 14c8 0 13 6 13 13 0 11-7 21-18 25l-4-6c7-3 10-8 10-13-7 0-12-5-12-11 0-5 5-8 11-8z" fill="#f59e0b" stroke="#92400e" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="29" cy="23" r="1.8" fill="#78350f" />
          <circle cx="36" cy="23" r="1.8" fill="#78350f" />
          <path d="M29.5 27.5q3 2.5 6 0" fill="none" stroke="#78350f" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )
    case 'tvs_quotes':
      return (
        <>
          <path d="M12 34c0-11 6-18 15-20l2 5c-5 2-8 6-8 10h6v15H12z" fill="#0d9488" stroke="#115e59" strokeWidth="2" strokeLinejoin="round" />
          <path d="M35 34c0-11 6-18 15-20l2 5c-5 2-8 6-8 10h6v15H35z" fill="#14b8a6" stroke="#115e59" strokeWidth="2" strokeLinejoin="round" />
        </>
      )
    case 'tvs_letter_a':
      return (
        <>
          <polygon points="32,16 14,54 22,54 26,45 38,45 42,54 50,54" fill="#0284c7" stroke="#0c4a6e" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="29,38 35,38 32,29" fill="#f0f9ff" />
          <path d="M22 18l10-10 10 10z" fill="#e11d48" stroke="#881337" strokeWidth="1.8" />
          <circle cx="32" cy="7" r="2.6" fill="#fbbf24" />
        </>
      )
    case 'tvs_libcard':
      return (
        <>
          <rect x="8" y="14" width="48" height="36" rx="5" fill="#fef9c3" stroke="#0f766e" strokeWidth="2.2" />
          <rect x="8" y="14" width="48" height="10" rx="4" fill="#0d9488" />
          <rect x="13" y="29" width="12" height="14" rx="2" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.5" />
          <path d="M29 32h21M29 37h18M29 42h14" stroke="#0f766e" strokeWidth="2" strokeLinecap="round" />
        </>
      )
    case 'tvs_redscarf':
      return (
        <>
          <polygon points="8,18 56,18 32,36" fill="#ef4444" stroke="#991b1b" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="32,32 20,56 30,52" fill="#dc2626" stroke="#991b1b" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="32,32 44,56 34,52" fill="#ef4444" stroke="#991b1b" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="32" cy="31" r="5" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="1.8" />
        </>
      )
    case 'tvs_schooldrum':
      return (
        <>
          <ellipse cx="32" cy="34" rx="18" ry="15" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.2" />
          <ellipse cx="32" cy="34" rx="10" ry="13" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
          <path d="M18 50l6-6M46 50l-6-6" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M14 14l16 12" stroke="#92400e" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="31" cy="27" r="3" fill="#fbbf24" />
        </>
      )

    /* ===== 2. THIÊN NHIÊN & BẦU TRỜI ===== */
    case 'tvs_rainbow':
      return (
        <>
          <path d="M10 44a22 22 0 0 1 44 0" fill="none" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M15 44a17 17 0 0 1 34 0" fill="none" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M20 44a12 12 0 0 1 24 0" fill="none" stroke="#22c55e" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M25 44a7 7 0 0 1 14 0" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M6 47a5 5 0 0 1 4-8 6 6 0 0 1 11 1 4.5 4.5 0 0 1 1 8z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.6" />
          <path d="M41 47a5 5 0 0 1 4-8 6 6 0 0 1 11 1 4.5 4.5 0 0 1 1 8z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.6" />
        </>
      )
    case 'tvs_raincloud':
      return (
        <>
          <path d="M16 36a9 9 0 0 1 2-18 13 13 0 0 1 24-2 9 9 0 0 1 6 20z" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.2" />
          <path d="M22 42l-2 8M32 43l-2 9M42 42l-2 8" stroke="#0ea5e9" strokeWidth="2.8" strokeLinecap="round" />
        </>
      )
    case 'tvs_sun':
      return (
        <>
          <g stroke="#f59e0b" strokeWidth="3" strokeLinecap="round">
            <line x1="32" y1="6" x2="32" y2="13" /><line x1="32" y1="51" x2="32" y2="58" />
            <line x1="6" y1="32" x2="13" y2="32" /><line x1="51" y1="32" x2="58" y2="32" />
            <line x1="14" y1="14" x2="19" y2="19" /><line x1="45" y1="45" x2="50" y2="50" />
            <line x1="50" y1="14" x2="45" y2="19" /><line x1="19" y1="45" x2="14" y2="50" />
          </g>
          <circle cx="32" cy="32" r="14" fill="#fde047" stroke="#d97706" strokeWidth="2.2" />
          <circle cx="27" cy="30" r="1.8" fill="#78350f" /><circle cx="37" cy="30" r="1.8" fill="#78350f" />
          <path d="M27 36q5 4 10 0" fill="none" stroke="#78350f" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )
    case 'tvs_moon':
      return (
        <>
          <path d="M40 12a20 20 0 1 0 12 36 16 16 0 1 1-12-36z" fill="#fde047" stroke="#ca8a04" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="46,16 48,20 52,21 49,24 50,28 46,26 42,28 43,24 40,21 44,20" fill="#fbbf24" />
        </>
      )
    case 'tvs_kapok':
      return (
        <>
          <path d="M30 56V30l-12-6M34 56V30l12-6" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="18" cy="22" r="7" fill="#ef4444" stroke="#991b1b" strokeWidth="1.6" />
          <circle cx="32" cy="16" r="8" fill="#dc2626" stroke="#991b1b" strokeWidth="1.6" />
          <circle cx="46" cy="22" r="7" fill="#ef4444" stroke="#991b1b" strokeWidth="1.6" />
          <circle cx="32" cy="16" r="2.2" fill="#fde047" /><circle cx="18" cy="22" r="1.8" fill="#fde047" /><circle cx="46" cy="22" r="1.8" fill="#fde047" />
        </>
      )
    case 'tvs_palmleaf':
      return (
        <>
          <path d="M32 56V20" stroke="#166534" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 34L12 18M32 34L16 12M32 34L24 9M32 34L40 9M32 34L48 12M32 34L52 18M32 34L10 28M32 34L54 28" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        </>
      )
    case 'tvs_wave':
      return (
        <>
          <path d="M8 40q10-18 22-8t26-4c-4 14-14 20-26 20H14q-6 0-6-8z" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M12 48q10-6 20 0t22 0" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )
    case 'tvs_cockscomb':
      return (
        <>
          <path d="M32 56V34" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M32 46c-8-2-12-6-12-10 6 0 10 3 12 10zM32 46c8-2 12-6 12-10-6 0-10 3-12 10z" fill="#4ade80" stroke="#15803d" strokeWidth="1.6" />
          <path d="M18 32c-2-10 4-18 10-16 2-6 8-6 10 0 6-2 12 6 10 16-6 4-24 4-30 0z" fill="#e11d48" stroke="#881337" strokeWidth="2" />
        </>
      )
    case 'tvs_lotus':
      return (
        <>
          <path d="M32 12c7 10 8 22 0 32-8-10-7-22 0-32z" fill="#f472b6" stroke="#9d174d" strokeWidth="1.8" />
          <path d="M32 44c-14-3-22-12-20-22 10 3 17 10 20 22z" fill="#fbcfe8" stroke="#9d174d" strokeWidth="1.8" />
          <path d="M32 44c14-3 22-12 20-22-10 3-17 10-20 22z" fill="#fbcfe8" stroke="#9d174d" strokeWidth="1.8" />
          <ellipse cx="32" cy="49" rx="22" ry="5" fill="#4ade80" stroke="#15803d" strokeWidth="1.8" />
        </>
      )
    case 'tvs_mushroom':
      return (
        <>
          <rect x="24" y="32" width="16" height="22" rx="6" fill="#fef3c7" stroke="#92400e" strokeWidth="2" />
          <path d="M10 34c0-14 10-22 22-22s22 8 22 22z" fill="#ef4444" stroke="#991b1b" strokeWidth="2.2" />
          <circle cx="22" cy="24" r="3.5" fill="#fff" /><circle cx="35" cy="20" r="4" fill="#fff" /><circle cx="43" cy="28" r="2.8" fill="#fff" />
        </>
      )

    /* ===== 3. NHÂN VẬT TRUYỆN & CON VẬT ===== */
    case 'tvs_toad':
      return (
        <>
          <ellipse cx="32" cy="38" rx="18" ry="14" fill="#65a30d" stroke="#365314" strokeWidth="2.2" />
          <ellipse cx="32" cy="42" rx="12" ry="8" fill="#ecfccb" />
          <circle cx="22" cy="23" r="6" fill="#84cc16" stroke="#365314" strokeWidth="2" />
          <circle cx="42" cy="23" r="6" fill="#84cc16" stroke="#365314" strokeWidth="2" />
          <circle cx="22" cy="23" r="2.2" fill="#1e293b" /><circle cx="42" cy="23" r="2.2" fill="#1e293b" />
          <path d="M24 36q8 5 16 0" fill="none" stroke="#365314" strokeWidth="2" strokeLinecap="round" />
        </>
      )
    case 'tvs_rabbit_persimmon':
      return (
        <>
          <ellipse cx="25" cy="15" rx="4.5" ry="11" fill="#fff" stroke="#475569" strokeWidth="2" />
          <ellipse cx="39" cy="15" rx="4.5" ry="11" fill="#fff" stroke="#475569" strokeWidth="2" />
          <circle cx="32" cy="32" r="13" fill="#fff" stroke="#475569" strokeWidth="2" />
          <circle cx="27" cy="30" r="1.8" fill="#1e293b" /><circle cx="37" cy="30" r="1.8" fill="#1e293b" />
          <circle cx="32" cy="48" r="9" fill="#f97316" stroke="#9a3412" strokeWidth="2" />
          <path d="M29 39l3 2 3-2" stroke="#15803d" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )
    case 'tvs_cat_fish':
      return (
        <>
          <polygon points="15,24 19,12 27,20" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
          <polygon points="45,24 41,12 33,20" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
          <circle cx="30" cy="30" r="14" fill="#fdba74" stroke="#9a3412" strokeWidth="2" />
          <circle cx="25" cy="28" r="1.8" fill="#1e293b" /><circle cx="35" cy="28" r="1.8" fill="#1e293b" />
          <path d="M44 36l12-18" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
          <path d="M56 18v22" stroke="#64748b" strokeWidth="1.4" />
          <ellipse cx="52" cy="45" rx="6" ry="3.5" fill="#38bdf8" stroke="#0369a1" strokeWidth="1.5" />
        </>
      )
    case 'tvs_sparrow':
      return (
        <>
          <ellipse cx="32" cy="36" rx="16" ry="12" fill="#d97706" stroke="#78350f" strokeWidth="2" />
          <ellipse cx="30" cy="39" rx="10" ry="7" fill="#fef3c7" />
          <polygon points="47,33 56,36 47,39" fill="#f59e0b" stroke="#92400e" strokeWidth="1.5" />
          <circle cx="40" cy="31" r="2" fill="#1e293b" />
          <path d="M16 34l-8-6v10z" fill="#92400e" />
        </>
      )
    case 'tvs_elephant':
      return (
        <>
          <ellipse cx="20" cy="32" rx="9" ry="12" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
          <ellipse cx="44" cy="32" rx="9" ry="12" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
          <circle cx="32" cy="30" r="14" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
          <path d="M32 36v14c0 4 5 5 7 2" fill="none" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="27" cy="27" r="2" fill="#0f172a" /><circle cx="37" cy="27" r="2" fill="#0f172a" />
        </>
      )
    case 'tvs_grasshopper':
      return (
        <>
          <ellipse cx="32" cy="36" rx="18" ry="8" fill="#4ade80" stroke="#15803d" strokeWidth="2" />
          <circle cx="48" cy="32" r="6" fill="#22c55e" stroke="#15803d" strokeWidth="2" />
          <path d="M24 32l-6-12-8 14M32 32l4-10 6 12" fill="none" stroke="#166534" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M51 27l6-8M48 26l4-9" stroke="#15803d" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )
    case 'tvs_puppy':
      return (
        <>
          <ellipse cx="16" cy="32" rx="6" ry="11" fill="#78350f" stroke="#451a03" strokeWidth="2" />
          <ellipse cx="48" cy="32" rx="6" ry="11" fill="#78350f" stroke="#451a03" strokeWidth="2" />
          <circle cx="32" cy="32" r="15" fill="#fffbeb" stroke="#78350f" strokeWidth="2" />
          <circle cx="25" cy="29" r="5" fill="#92400e" opacity="0.7" />
          <circle cx="26" cy="29" r="2" fill="#0f172a" /><circle cx="38" cy="29" r="2" fill="#0f172a" />
          <ellipse cx="32" cy="35" rx="3.5" ry="2.5" fill="#1e293b" />
        </>
      )
    case 'tvs_butterflies':
      return (
        <>
          <ellipse cx="22" cy="26" rx="11" ry="9" fill="#f472b6" stroke="#9d174d" strokeWidth="1.8" transform="rotate(-20 22 26)" />
          <ellipse cx="42" cy="26" rx="11" ry="9" fill="#f472b6" stroke="#9d174d" strokeWidth="1.8" transform="rotate(20 42 26)" />
          <ellipse cx="24" cy="40" rx="8" ry="7" fill="#fde047" stroke="#b45309" strokeWidth="1.8" />
          <ellipse cx="40" cy="40" rx="8" ry="7" fill="#fde047" stroke="#b45309" strokeWidth="1.8" />
          <rect x="30" y="20" width="4" height="24" rx="2" fill="#475569" />
        </>
      )
    case 'tvs_tailorbird':
      return (
        <>
          <ellipse cx="32" cy="36" rx="15" ry="11" fill="#34d399" stroke="#065f46" strokeWidth="2" />
          <path d="M24 26c4-6 12-6 16 0z" fill="#ef4444" />
          <polygon points="46,34 55,36 46,38" fill="#f59e0b" />
          <circle cx="39" cy="32" r="1.9" fill="#0f172a" />
          <path d="M17 34l-8-8 2 10z" fill="#059669" />
        </>
      )
    case 'tvs_robot_book':
      return (
        <>
          <line x1="32" y1="8" x2="32" y2="15" stroke="#0f766e" strokeWidth="2.5" />
          <circle cx="32" cy="7" r="3" fill="#f59e0b" />
          <rect x="16" y="15" width="32" height="24" rx="6" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.2" />
          <circle cx="25" cy="26" r="3" fill="#0f766e" /><circle cx="39" cy="26" r="3" fill="#0f766e" />
          <path d="M14 42q9-4 18 0q9-4 18 0v12q-9-4-18 0q-9-4-18 0z" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
        </>
      )

    /* ===== 4. ĐẤT NƯỚC & QUÊ HƯƠNG VIỆT NAM ===== */
    case 'tvs_nharong':
      return (
        <>
          <polygon points="32,6 10,36 54,36" fill="#b45309" stroke="#78350f" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="16" y="36" width="32" height="12" fill="#fde68a" stroke="#78350f" strokeWidth="2" />
          <path d="M18 48v8M28 48v8M36 48v8M46 48v8" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )
    case 'tvs_huongboat':
      return (
        <>
          <path d="M10 42h44l-6 9H16z" fill="#7c3aed" stroke="#4c1d95" strokeWidth="2" strokeLinejoin="round" />
          <path d="M22 42v-14h20v14" fill="#fef3c7" stroke="#92400e" strokeWidth="2" />
          <path d="M18 28h28l-4-6H22z" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.8" />
          <path d="M8 55q12-4 24 0t24 0" fill="none" stroke="#0ea5e9" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )
    case 'tvs_kite':
      return (
        <>
          <polygon points="32,8 50,26 32,44 14,26" fill="#f43f5e" stroke="#9f1239" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="32,8 50,26 32,26" fill="#fbbf24" />
          <path d="M32 44c2 6-5 8-3 14" fill="none" stroke="#0f766e" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )
    case 'tvs_lighthouse':
      return (
        <>
          <polygon points="24,54 27,22 37,22 40,54" fill="#fff" stroke="#1e293b" strokeWidth="2" />
          <rect x="26" y="30" width="12" height="7" fill="#ef4444" />
          <rect x="25" y="43" width="14" height="7" fill="#ef4444" />
          <rect x="25" y="14" width="14" height="8" rx="2" fill="#fde047" stroke="#ca8a04" strokeWidth="1.8" />
          <polygon points="23,14 32,7 41,14" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.8" />
        </>
      )
    case 'tvs_bamboo':
      return (
        <>
          <path d="M22 56V10M34 56V14M44 56V18" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M19 26h6M19 40h6M31 30h6M31 44h6M41 34h6" stroke="#dcfce7" strokeWidth="1.8" />
          <path d="M22 18c-8-4-12-1-12 2 6 2 10 1 12-2zM34 22c8-4 12-1 12 2-6 2-10 1-12-2z" fill="#4ade80" stroke="#15803d" strokeWidth="1.3" />
        </>
      )
    case 'tvs_stone_steps':
      return (
        <>
          <path d="M8 52h48v-8H16v-8h40v-8H24v-8h32v-8H36" fill="#cbd5e1" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
          <path d="M10 18a6 6 0 0 1 11-2 5 5 0 0 1 7 5H10z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
        </>
      )
    case 'tvs_vnflag':
      return (
        <>
          <line x1="12" y1="10" x2="12" y2="56" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="14" y="12" width="40" height="27" rx="2" fill="#dc2626" stroke="#991b1b" strokeWidth="1.8" />
          <polygon points="34,17 36.2,23 42.5,23 37.4,26.8 39.2,33 34,29.2 28.8,33 30.6,26.8 25.5,23 31.8,23" fill="#fde047" />
        </>
      )
    case 'tvs_vnmap':
      return (
        <>
          <path d="M30 8c6 1 9 5 7 9-3 4-4 8-1 13 4 5 7 11 4 17-3 5-8 8-13 9-2-4 2-7 5-10 3-4 2-9-2-13-4-4-7-9-5-15 1-5 2-9 5-10z" fill="#10b981" stroke="#065f46" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="48" cy="28" r="2" fill="#dc2626" /><circle cx="50" cy="44" r="2" fill="#dc2626" />
        </>
      )
    case 'tvs_bronzetrum':
      return (
        <>
          <circle cx="32" cy="32" r="22" fill="#fde68a" stroke="#92400e" strokeWidth="2.4" />
          <circle cx="32" cy="32" r="14" fill="none" stroke="#b45309" strokeWidth="1.6" strokeDasharray="3 2" />
          <polygon points="32,19 35,28 44,32 35,36 32,45 29,36 20,32 29,28" fill="#d97706" stroke="#78350f" strokeWidth="1.2" />
        </>
      )
    case 'tvs_earth':
      return (
        <>
          <circle cx="32" cy="32" r="21" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.2" />
          <path d="M18 24c4-4 10-4 12 2s-4 10-10 8-4-6-2-10zm20 10c4-3 10-1 11 5s-6 10-11 7-3-9 0-12z" fill="#22c55e" stroke="#15803d" strokeWidth="1.4" />
        </>
      )

    /* ===== 5. GIAO TIẾP & ĐỜI SỐNG ===== */
    case 'tvs_envelope':
      return (
        <>
          <rect x="8" y="16" width="48" height="32" rx="4" fill="#fffbeb" stroke="#d97706" strokeWidth="2.2" />
          <path d="M10 18l22 16 22-16" fill="none" stroke="#d97706" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M32 30c-3-3-7 0-5 4l5 5 5-5c2-4-2-7-5-4z" fill="#e11d48" />
        </>
      )
    case 'tvs_phone':
      return (
        <>
          <path d="M16 24c0-7 8-10 16-10s16 3 16 10h-8c0-3-4-4-8-4s-8 1-8 4z" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
          <path d="M14 48l6-20h24l6 20z" fill="#dc2626" stroke="#991b1b" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="32" cy="39" r="7" fill="#fef3c7" stroke="#92400e" strokeWidth="1.8" />
        </>
      )
    case 'tvs_email_pc':
      return (
        <>
          <rect x="10" y="12" width="44" height="30" rx="4" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.2" />
          <path d="M18 20h28v16H18z" fill="#fff" stroke="#0d9488" strokeWidth="1.6" />
          <path d="M18 20l14 9 14-9" fill="none" stroke="#0d9488" strokeWidth="1.6" />
          <path d="M6 46h52l-4 6H10z" fill="#64748b" stroke="#334155" strokeWidth="1.8" />
        </>
      )
    case 'tvs_mic':
      return (
        <>
          <rect x="24" y="10" width="16" height="26" rx="8" fill="#0d9488" stroke="#115e59" strokeWidth="2.2" />
          <path d="M18 30a14 14 0 0 0 28 0M32 44v10M24 54h16" fill="none" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )
    case 'tvs_speaker':
      return (
        <>
          <polygon points="14,28 42,14 42,46 14,34" fill="#f59e0b" stroke="#92400e" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M20 36l4 14h6l-3-12" fill="#475569" stroke="#1e293b" strokeWidth="1.8" />
          <path d="M48 24q5 6 0 12M53 20q7 10 0 20" fill="none" stroke="#0d9488" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )
    case 'tvs_bdaycard':
      return (
        <>
          <rect x="12" y="12" width="40" height="42" rx="4" fill="#fdf2f8" stroke="#db2777" strokeWidth="2.2" />
          <rect x="20" y="32" width="24" height="14" rx="2" fill="#fde68a" stroke="#b45309" strokeWidth="1.6" />
          <line x1="32" y1="22" x2="32" y2="32" stroke="#ec4899" strokeWidth="2.5" />
          <circle cx="32" cy="19" r="3" fill="#f59e0b" />
        </>
      )
    case 'tvs_pottedplant':
      return (
        <>
          <polygon points="20,38 44,38 40,54 24,54" fill="#ea580c" stroke="#9a3412" strokeWidth="2" />
          <path d="M32 38V22" stroke="#15803d" strokeWidth="2.8" />
          <path d="M32 28c-10-2-14-8-12-13 8 0 12 5 12 13zM32 26c10-2 14-8 12-13-8 0-12 5-12 13z" fill="#4ade80" stroke="#15803d" strokeWidth="1.8" />
        </>
      )
    case 'tvs_giftbox':
      return (
        <>
          <rect x="14" y="24" width="36" height="28" rx="3" fill="#fb7185" stroke="#9f1239" strokeWidth="2" />
          <rect x="11" y="18" width="42" height="8" rx="2" fill="#f43f5e" stroke="#9f1239" strokeWidth="2" />
          <rect x="29" y="18" width="6" height="34" fill="#fde047" />
          <path d="M32 18c-8-8-14-2-8 2h8m0-2c8-8 14-2 8 2h-8" fill="#fde047" stroke="#ca8a04" strokeWidth="1.6" />
        </>
      )
    case 'tvs_bicycle':
      return (
        <>
          <circle cx="17" cy="44" r="9" fill="none" stroke="#0f766e" strokeWidth="2.6" />
          <circle cx="47" cy="44" r="9" fill="none" stroke="#0f766e" strokeWidth="2.6" />
          <path d="M17 44l11-16h12l7 16M28 28l4 16H17M40 28l-2-8h6M24 24h8" fill="none" stroke="#e11d48" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )
    case 'tvs_cozyhouse':
      return (
        <>
          <polygon points="32,10 8,30 56,30" fill="#ea580c" stroke="#9a3412" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="14" y="30" width="36" height="24" fill="#fef3c7" stroke="#92400e" strokeWidth="2" />
          <rect x="27" y="40" width="10" height="14" rx="2" fill="#b45309" />
          <rect x="18" y="35" width="6" height="6" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.4" />
          <rect x="40" y="35" width="6" height="6" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.4" />
        </>
      )

    /* ===== 6. KHEN THƯỞNG VĂN HAY CHỮ TỐT ===== */
    case 'tvs_stamp_hand':
      return (
        <>
          <rect x="5" y="14" width="54" height="36" rx="8" fill="#fff1f2" stroke="#e11d48" strokeWidth="2.4" strokeDasharray="4 2" />
          <text x="32" y="30" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#be123c">CHỮ VIẾT</text>
          <text x="32" y="42" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#e11d48">ĐẸP! ★</text>
        </>
      )
    case 'tvs_stamp_idea':
      return (
        <>
          <rect x="5" y="14" width="54" height="36" rx="8" fill="#f0fdfa" stroke="#0d9488" strokeWidth="2.4" />
          <text x="32" y="30" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f766e">Ý VĂN</text>
          <text x="32" y="42" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0d9488">HAY! ✨</text>
        </>
      )
    case 'tvs_stamp_read':
      return (
        <>
          <rect x="5" y="14" width="54" height="36" rx="8" fill="#fefce8" stroke="#d97706" strokeWidth="2.4" />
          <text x="32" y="30" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">ĐỌC DIỄN</text>
          <text x="32" y="42" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#d97706">CẢM! ♪</text>
        </>
      )
    case 'tvs_stamp_spell':
      return (
        <>
          <rect x="5" y="14" width="54" height="36" rx="8" fill="#ecfdf5" stroke="#16a34a" strokeWidth="2.4" />
          <text x="32" y="30" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#166534">CHÍNH TẢ</text>
          <text x="32" y="42" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#15803d">CHUẨN! ✓</text>
        </>
      )
    case 'tvs_badge_pen':
      return (
        <>
          <polygon points="22,42 18,58 28,53 32,58 36,53 46,58 42,42" fill="#f59e0b" stroke="#92400e" strokeWidth="1.6" />
          <circle cx="32" cy="27" r="18" fill="#0d9488" stroke="#115e59" strokeWidth="2.2" />
          <text x="32" y="25" textAnchor="middle" fontSize="8" fontWeight="800" fill="#fff">CÂY BÚT</text>
          <text x="32" y="35" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#fde047">NHÍ</text>
        </>
      )
    case 'tvs_badge_reader':
      return (
        <>
          <polygon points="22,42 18,58 28,53 32,58 36,53 46,58 42,42" fill="#e11d48" stroke="#881337" strokeWidth="1.6" />
          <circle cx="32" cy="27" r="18" fill="#7c3aed" stroke="#4c1d95" strokeWidth="2.2" />
          <text x="32" y="25" textAnchor="middle" fontSize="8" fontWeight="800" fill="#fff">MỌT SÁCH</text>
          <text x="32" y="35" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#fde047">CHĂM CHỈ</text>
        </>
      )
    case 'tvs_flower10':
      return (
        <>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse key={a} cx="32" cy="14" rx="7" ry="10" fill="#fb7185" stroke="#be123c" strokeWidth="1.5" transform={`rotate(${a} 32 32)`} />
          ))}
          <circle cx="32" cy="32" r="12" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
          <text x="32" y="36.5" textAnchor="middle" fontSize="13" fontWeight="900" fill="#dc2626">10</text>
        </>
      )
    case 'tvs_5stars':
      return (
        <>
          {[[12, 34, 0.7], [22, 22, 0.85], [32, 16, 1], [42, 22, 0.85], [52, 34, 0.7]].map(([x, y, s], i) => (
            <polygon
              key={i}
              points="0,-9 2.5,-3 9,-2.5 4,2 5.5,8.5 0,5 -5.5,8.5 -4,2 -9,-2.5 -2.5,-3"
              fill="#facc15"
              stroke="#b45309"
              strokeWidth="1.4"
              transform={`translate(${x} ${y + 10}) scale(${s})`}
            />
          ))}
        </>
      )
    case 'tvs_goldcup':
      return (
        <>
          <path d="M18 14h28v12a14 14 0 0 1-28 0z" fill="#facc15" stroke="#a16207" strokeWidth="2.2" />
          <path d="M18 18h-6c0 8 4 10 6 10M46 18h6c0 8-4 10-6 10" fill="none" stroke="#a16207" strokeWidth="2.2" />
          <rect x="29" y="40" width="6" height="8" fill="#eab308" stroke="#a16207" strokeWidth="1.8" />
          <rect x="20" y="48" width="24" height="6" rx="2" fill="#d97706" stroke="#78350f" strokeWidth="1.8" />
          <text x="32" y="29" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#92400e">TV3</text>
        </>
      )
    case 'tvs_stamp_try':
      return (
        <>
          <rect x="5" y="14" width="54" height="36" rx="8" fill="#fff7ed" stroke="#ea580c" strokeWidth="2.2" strokeDasharray="4 2" />
          <text x="32" y="29" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#9a3412">CẦN RÈN THÊM</text>
          <text x="32" y="41" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#ea580c">NÉT CHỮ ✎</text>
        </>
      )
    default:
      return (
        <>
          <circle cx="32" cy="32" r="18" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.2" />
          <text x="32" y="36" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f766e">TV3</text>
        </>
      )
  }
}

export function G3StickerSvg({ id, size = '100%', lineArt = false }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={lineArt ? 'svg-lineart' : ''}
      style={{ display: 'block', background: 'transparent' }}
      aria-hidden="true"
    >
      {renderArt(id)}
    </svg>
  )
}
