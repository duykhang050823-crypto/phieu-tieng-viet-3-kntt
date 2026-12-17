// Kho 24 Phong cách / Chủ đề đặc thù Tiếng Việt 3 – KNTT (4 nhóm × 6 mẫu theo 8 Chủ điểm SGK).
// Trung tâm trang luôn sáng sạch (#ffffff / #fffdf9 / #fafefc) để dễ đọc văn bản dài.
// Giữ alias tương thích cho các ID cốt lõi (forest, school, ocean, farm, festival, space, bw) để không bao giờ lỗi mẫu đã lưu.

export function normalizeVi(str = '') {
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim()
}

export const THEME_CATEGORIES = [
  { id: 'all', label: 'Tất cả (24)' },
  { id: 'tv_school', label: 'Mái trường & Sách vở (6)' },
  { id: 'tv_nature', label: 'Thiên nhiên Bốn mùa (6)' },
  { id: 'tv_home', label: 'Mái nhà & Cổ tích (6)' },
  { id: 'tv_country', label: 'Đất nước & Trái Đất (6)' },
]

// [id, cat, name, desc, accent, secondary, soft, band, paper, deco4, border, frame, lineArt]
const RAW_THEMES = [
  // 1. Mái trường, Sách vở & Khăn quàng đỏ (6 mẫu)
  ['tv_cong_truong', 'tv_school', 'Cổng trường rộng mở', 'Xanh lá bảng thân quen – vàng kem ấm áp, cành phượng nhỏ', '#0f766e', '#d97706', '#f0fdfa', '#fef3c7', '#ffffff', ['book', 'pencil', 'flower', 'sun'], 'classic_notebook', 'solid', false],
  ['tv_khan_quang', 'tv_school', 'Ngày em vào Đội', 'Đỏ san hô khăn quàng đỏ – xanh ngọc tươi sáng tự hào', '#e11d48', '#0d9488', '#fff1f2', '#ccfbf1', '#ffffff', ['star', 'book', 'drum', 'flower'], 'double', 'double', false],
  ['tv_thu_vien', 'tv_school', 'Góc Thư viện thân yêu', 'Xanh cổ vịt tri thức – vàng nắng trang sách mở gọn gàng', '#0369a1', '#d97706', '#f0f9ff', '#fef9c3', '#fffef9', ['book', 'pencil', 'star', 'leaf'], 'stitch', 'dashed', false],
  ['tv_hoa_phuong', 'tv_school', 'Cành phượng sân trường', 'Đỏ cam hoa phượng dịu – xanh lá non tươi mới lớp 3', '#ea580c', '#15803d', '#fff7ed', '#dcfce7', '#ffffff', ['flower', 'book', 'sun', 'pencil'], 'corner_leaf', 'solid', false],
  ['tv_but_muc', 'tv_school', 'Bút mực & Trang vở mới', 'Tím mực học trò thanh nhã – xanh bạc hà sạch sẽ dễ đọc', '#6d28d9', '#0d9488', '#f5f3ff', '#ccfbf1', '#ffffff', ['pencil', 'book', 'star', 'flower'], 'soft_round', 'solid', false],
  ['tv_trong_truong', 'tv_school', 'Tiếng trống khai trường', 'Xanh lục bảng lớp – đỏ san hô rộn ràng ngày tựu trường', '#15803d', '#e11d48', '#f0fdf4', '#ffe4e6', '#ffffff', ['drum', 'book', 'balloon', 'star'], 'bunting_flags', 'solid', false],

  // 2. Thiên nhiên Bốn mùa & Trải nghiệm thú vị (6 mẫu)
  ['tv_bau_troi', 'tv_nature', 'Bầu trời & Cánh diều', 'Xanh trời quang đãng – vàng nắng mây trắng nhẹ nhàng', '#0284c7', '#f59e0b', '#f0f9ff', '#fef3c7', '#ffffff', ['cloud', 'kite', 'sun', 'star'], 'wave', 'solid', false],
  ['tv_cau_vong', 'tv_nature', 'Cơn mưa & Cầu vồng', 'Xanh lam sau mưa – hồng san hô cầu vồng tươi tắn', '#0891b2', '#f43f5e', '#ecfeff', '#ffe4e6', '#ffffff', ['cloud', 'sun', 'flower', 'leaf'], 'dotted', 'dotted', false],
  ['tv_ra_bien', 'tv_nature', 'Lần đầu ra biển', 'Xanh ngọc đại dương – cam cát biển nắng hè lấp lánh', '#0d9488', '#ea580c', '#f0fdfa', '#ffedd5', '#f9fefe', ['boat', 'sun', 'starfish', 'fish'], 'sea_wave', 'solid', false],
  ['tv_cay_gao', 'tv_nature', 'Mùa hoa gạo đỏ', 'Đỏ thắm hoa gạo tháng Ba – xanh lá rừng quê bình yên', '#be123c', '#15803d', '#fff1f2', '#dcfce7', '#fffdfb', ['flower', 'tree', 'bee', 'sun'], 'vines', 'solid', false],
  ['tv_rung_nang', 'tv_nature', 'Cánh rừng trong nắng', 'Xanh lá cọ dịu mắt – vàng mật ong ánh nắng xuyên tán cây', '#166534', '#ca8a04', '#f0fdf4', '#fef08a', '#fafefc', ['tree', 'leaf', 'squirrel', 'sun'], 'corner_leaf', 'solid', false],
  ['tv_mua_he', 'tv_nature', 'Mùa hè lấp lánh', 'Vàng hướng dương rực rỡ – xanh ngọc bầu trời mùa hạ', '#d97706', '#0d9488', '#fffbeb', '#ccfbf1', '#fffef9', ['sun', 'flower', 'kite', 'bee'], 'stars', 'solid', false],

  // 3. Mái nhà yêu thương & Truyện cổ tích (6 mẫu)
  ['tv_nguong_cua', 'tv_home', 'Ngưỡng cửa yêu thương', 'Nâu gỗ ấm áp – kem giấy cổ tích gần gũi, dễ chịu', '#92400e', '#d97706', '#fffbeb', '#fef3c7', '#fffdf8', ['flower', 'sun', 'cat', 'leaf'], 'soft_shadow', 'solid', false],
  ['tv_mai_ngoi', 'tv_home', 'Mái nhà ấm áp', 'Đỏ ngói đất nung dịu – vàng nắng sân nhà thân thương', '#c2410c', '#eab308', '#fff7ed', '#fef9c3', '#fffdfb', ['sun', 'flower', 'cat', 'tree'], 'sketch_hand', 'dashed', false],
  ['tv_co_tich', 'tv_home', 'Trang giấy Cổ tích', 'Vàng đồng huyền ảo – tím hoa cà dịu dàng chuyện xưa', '#b45309', '#7c3aed', '#fefce8', '#ede9fe', '#fffdf7', ['lantern', 'star', 'cloud', 'flower'], 'double_offset', 'solid', false],
  ['tv_den_long', 'tv_home', 'Đêm hội Đèn lồng', 'Đỏ san hô đèn lồng – vàng trăng rằm ấm áp sum vầy', '#dc2626', '#d97706', '#fef2f2', '#fef3c7', '#fffdf9', ['lantern', 'star', 'drum', 'cloud'], 'lanterns', 'solid', false],
  ['tv_tia_nang', 'tv_home', 'Tia nắng bé nhỏ', 'Cam mơ ngọt ngào – xanh bạc hà êm dịu tình bà cháu', '#ea580c', '#0d9488', '#fff7ed', '#ccfbf1', '#fffefa', ['sun', 'flower', 'bee', 'leaf'], 'dash_dot', 'dashed', false],
  ['tv_ban_nho', 'tv_home', 'Bạn nhỏ trong nhà', 'Hồng đào thân thiện – xanh trời tươi sáng vui nhộn', '#db2777', '#0284c7', '#fdf2f8', '#e0f2fe', '#ffffff', ['cat', 'rabbit', 'flower', 'star'], 'soft_round', 'solid', false],

  // 4. Đất nước Ngàn năm & Trái Đất Xanh (6 mẫu)
  ['tv_song_huong', 'tv_country', 'Sông Hương thơ mộng', 'Tím sen xứ Huế – xanh ngọc dòng sông Hương hiền hòa', '#7c3aed', '#0d9488', '#f5f3ff', '#ccfbf1', '#ffffff', ['boat', 'flower', 'cloud', 'lantern'], 'wave', 'solid', false],
  ['tv_hoa_sen', 'tv_country', 'Hương sen Đồng Tháp', 'Hồng sen thanh khiết – xanh lá sen truyền thống Việt Nam', '#be185d', '#15803d', '#fdf2f8', '#dcfce7', '#fffdfe', ['flower', 'leaf', 'sun', 'boat'], 'double', 'double', false],
  ['tv_nha_rong', 'tv_country', 'Nhà rông Tây Nguyên', 'Nâu đỏ bazan – vàng nắng đại ngàn khỏe khoắn, trang trọng', '#9a3412', '#ca8a04', '#fff7ed', '#fef08a', '#fffdf8', ['tree', 'sun', 'drum', 'star'], 'zigzag', 'solid', false],
  ['tv_trong_dong', 'tv_country', 'Đất nước Ngàn năm', 'Vàng đồng lịch sử – đỏ cờ sao trang nghiêm, tinh tế', '#b45309', '#dc2626', '#fffbeb', '#fee2e2', '#fffdf7', ['star', 'drum', 'flower', 'cloud'], 'chamfer', 'solid', false],
  ['tv_trai_dat', 'tv_country', 'Một mái nhà chung', 'Xanh ngọc hành tinh xanh – xanh lá mầm bảo vệ Trái Đất', '#0f766e', '#16a34a', '#f0fdfa', '#dcfce7', '#fafefc', ['planet', 'leaf', 'tree', 'sun'], 'vines', 'solid', false],
  ['tv_photocopy', 'tv_country', 'Tối giản In Photocopy', 'Nét mảnh đen trắng sắc nét, tiết kiệm mực in tuyệt đối', '#111827', '#475569', '#ffffff', '#ffffff', '#ffffff', ['book', 'pencil', 'flower', 'star'], 'dashed', 'dashed', true],
]

export const THEME_LIST = RAW_THEMES.map(([id, cat, name, desc, accent, secondary, soft, band, paper, deco, border, frame, lineArt]) => ({
  id,
  cat,
  name,
  desc,
  accent,
  secondary,
  soft,
  band,
  paper,
  deco,
  border,
  frame,
  lineArt,
  searchKey: normalizeVi(`${name} ${desc} ${cat} ${id}`),
}))

const BASE_MAP = Object.fromEntries(THEME_LIST.map((t) => [t.id, t]))

// Alias tương thích 100% với các mã chủ đề cũ (forest, school, ocean, farm, festival, space, bw)
export const THEMES = {
  ...BASE_MAP,
  forest: BASE_MAP.tv_cong_truong,
  school: BASE_MAP.tv_thu_vien,
  ocean: BASE_MAP.tv_ra_bien,
  farm: BASE_MAP.tv_nguong_cua,
  festival: BASE_MAP.tv_den_long,
  space: BASE_MAP.tv_trai_dat,
  bw: BASE_MAP.tv_photocopy,
}

export const THEME_IDS = THEME_LIST.map((t) => t.id)
