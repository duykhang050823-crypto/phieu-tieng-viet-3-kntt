// 8 Chủ điểm – 62 Bài học & 4 Tuần ôn tập chuẩn SGK Tiếng Việt 3 – Kết nối tri thức với cuộc sống (KNTT).
// Tập 1: Tuần 1–18 (Chủ điểm 1–4, Bài 1–32 + Tuần 9, Tuần 18)
// Tập 2: Tuần 19–35 (Chủ điểm 5–8, Bài 1–30 + Tuần 27, Tuần 35)

const L = (no, bookLabel, week, title, meta = {}) => ({
  no,
  bookLabel,
  week,
  title,
  kind: `tv3_${no}`,
  genre: meta.genre || 'prose',
  spell: meta.spell || 'ch/tr',
  ltvc: meta.ltvc || 'sv_hd_dd',
  write: meta.write || 'doan_ke',
  handwriting: meta.handwriting || 'A',
  isReview: !!meta.isReview,
})

export const TOPICS = [
  // ==================== TẬP 1 (TUẦN 1–18) ====================
  {
    no: 1,
    vol: 1,
    weeks: 'Tuần 1–4',
    title: 'Chủ điểm 1: Những trải nghiệm thú vị',
    shortTitle: 'Những trải nghiệm thú vị',
    lessons: [
      L(1, 'Bài 1', 1, 'Ngày gặp lại', { genre: 'prose', spell: 'c/k', ltvc: 'sv_hd_dd', write: 'doan_ke', handwriting: 'A' }),
      L(2, 'Bài 2', 1, 'Về thăm quê', { genre: 'poem', spell: 'g/gh', ltvc: 'sv_hd_dd', write: 'doan_ke', handwriting: 'Ă' }),
      L(3, 'Bài 3', 2, 'Cánh rừng trong nắng', { genre: 'prose', spell: 'ng/ngh', ltvc: 'so_sanh', write: 'doan_ta', handwriting: 'Â' }),
      L(4, 'Bài 4', 2, 'Lần đầu ra biển', { genre: 'prose', spell: 'ch/tr', ltvc: 'sv_hd_dd', write: 'doan_ke', handwriting: 'B' }),
      L(5, 'Bài 5', 3, 'Nhật kí tập bơi', { genre: 'prose', spell: 's/x', ltvc: 'cau_loai', write: 'doan_ke', handwriting: 'C' }),
      L(6, 'Bài 6', 3, 'Tập nấu ăn', { genre: 'prose', spell: 'r/d/gi', ltvc: 'sv_hd_dd', write: 'doan_ke', handwriting: 'D' }),
      L(7, 'Bài 7', 4, 'Mùa hè lấp lánh', { genre: 'poem', spell: 'l/n', ltvc: 'so_sanh', write: 'doan_cam_nghi', handwriting: 'Đ' }),
      L(8, 'Bài 8', 4, 'Tạm biệt mùa hè', { genre: 'prose', spell: 'hỏi/ngã', ltvc: 'dau_cau', write: 'doan_ke', handwriting: 'E' }),
    ],
  },
  {
    no: 2,
    vol: 1,
    weeks: 'Tuần 5–8',
    title: 'Chủ điểm 2: Cổng trường rộng mở',
    shortTitle: 'Cổng trường rộng mở',
    lessons: [
      L(9, 'Bài 9', 5, 'Đi học vui sao', { genre: 'poem', spell: 'c/k', ltvc: 'sv_hd_dd', write: 'doan_ke', handwriting: 'Ê' }),
      L(10, 'Bài 10', 5, 'Con đường đến trường', { genre: 'prose', spell: 'ch/tr', ltvc: 'so_sanh', write: 'doan_ta', handwriting: 'G' }),
      L(11, 'Bài 11', 6, 'Lời giải toán đặc biệt', { genre: 'prose', spell: 's/x', ltvc: 'cau_loai', write: 'doan_ke', handwriting: 'H' }),
      L(12, 'Bài 12', 6, 'Bài tập làm văn', { genre: 'prose', spell: 'r/d/gi', ltvc: 'dau_cau', write: 'doan_ke', handwriting: 'I' }),
      L(13, 'Bài 13', 7, 'Bàn tay cô giáo', { genre: 'poem', spell: 'l/n', ltvc: 'sv_hd_dd', write: 'doan_cam_nghi', handwriting: 'K' }),
      L(14, 'Bài 14', 7, 'Cuộc họp của chữ viết', { genre: 'prose', spell: 'dau_cau', ltvc: 'dau_cau', write: 'thong_bao', handwriting: 'L' }),
      L(15, 'Bài 15', 8, 'Thư viện', { genre: 'prose', spell: 'at/ac', ltvc: 'cung_trai', write: 'thong_bao', handwriting: 'M' }),
      L(16, 'Bài 16', 8, 'Ngày em vào Đội', { genre: 'poem', spell: 'an/ang', ltvc: 'cau_loai', write: 'don_doi', handwriting: 'N' }),
    ],
  },
  {
    no: 3,
    vol: 1,
    weeks: 'Tuần 9',
    title: 'Tuần 9: Ôn tập giữa học kì 1',
    shortTitle: 'Ôn tập giữa học kì 1',
    isReviewTopic: true,
    lessons: [
      L(17, 'Tuần 9', 9, 'Ôn tập giữa học kì 1', { genre: 'prose', spell: 'ch/tr', ltvc: 'so_sanh', write: 'doan_ke', handwriting: 'O', isReview: true }),
    ],
  },
  {
    no: 4,
    vol: 1,
    weeks: 'Tuần 10–13',
    title: 'Chủ điểm 3: Mái nhà yêu thương',
    shortTitle: 'Mái nhà yêu thương',
    lessons: [
      L(18, 'Bài 17', 10, 'Ngưỡng cửa', { genre: 'poem', spell: 'hỏi/ngã', ltvc: 'sv_hd_dd', write: 'doan_cam_nghi', handwriting: 'Ô' }),
      L(19, 'Bài 18', 10, 'Món quà đặc biệt', { genre: 'prose', spell: 'g/gh', ltvc: 'cau_loai', write: 'doan_ke', handwriting: 'Ơ' }),
      L(20, 'Bài 19', 11, 'Khi cả nhà bé tí', { genre: 'poem', spell: 'ng/ngh', ltvc: 'cung_trai', write: 'doan_cam_nghi', handwriting: 'P' }),
      L(21, 'Bài 20', 11, 'Trò chuyện cùng mẹ', { genre: 'prose', spell: 's/x', ltvc: 'dau_cau', write: 'doan_ke', handwriting: 'Q' }),
      L(22, 'Bài 21', 12, 'Tia nắng bé nhỏ', { genre: 'prose', spell: 'ch/tr', ltvc: 'so_sanh', write: 'doan_cam_nghi', handwriting: 'R' }),
      L(23, 'Bài 22', 12, 'Để cháu nắm tay ông', { genre: 'prose', spell: 'r/d/gi', ltvc: 'sv_hd_dd', write: 'doan_cam_nghi', handwriting: 'S' }),
      L(24, 'Bài 23', 13, 'Tôi yêu em tôi', { genre: 'poem', spell: 'l/n', ltvc: 'cau_loai', write: 'doan_cam_nghi', handwriting: 'T' }),
      L(25, 'Bài 24', 13, 'Bạn nhỏ trong nhà', { genre: 'prose', spell: 'iêu/ươu', ltvc: 'so_sanh', write: 'doan_ta', handwriting: 'U' }),
    ],
  },
  {
    no: 5,
    vol: 1,
    weeks: 'Tuần 14–17',
    title: 'Chủ điểm 4: Cộng đồng gắn bó',
    shortTitle: 'Cộng đồng gắn bó',
    lessons: [
      L(26, 'Bài 25', 14, 'Những bậc đá chạm mây', { genre: 'prose', spell: 'ch/tr', ltvc: 'so_sanh', write: 'doan_ke', handwriting: 'Ư' }),
      L(27, 'Bài 26', 14, 'Đi tìm mặt trời', { genre: 'prose', spell: 's/x', ltvc: 'cau_loai', write: 'doan_ke', handwriting: 'V' }),
      L(28, 'Bài 27', 15, 'Những chiếc áo ấm', { genre: 'prose', spell: 'r/d/gi', ltvc: 'cung_trai', write: 'doan_cam_nghi', handwriting: 'X' }),
      L(29, 'Bài 28', 15, 'Con đường của bé', { genre: 'poem', spell: 'l/n', ltvc: 'sv_hd_dd', write: 'doan_ta', handwriting: 'Y' }),
      L(30, 'Bài 29', 16, 'Ngôi nhà trong cỏ', { genre: 'prose', spell: 'at/ac', ltvc: 'dau_cau', write: 'doan_ta', handwriting: 'A' }),
      L(31, 'Bài 30', 16, 'Những ngọn hải đăng', { genre: 'prose', spell: 'an/ang', ltvc: 'so_sanh', write: 'doan_cam_nghi', handwriting: 'B' }),
      L(32, 'Bài 31', 17, 'Người làm đồ chơi', { genre: 'prose', spell: 'hỏi/ngã', ltvc: 'cung_trai', write: 'doan_ke', handwriting: 'C' }),
      L(33, 'Bài 32', 17, 'Cây bút thần', { genre: 'prose', spell: 'iêu/ươu', ltvc: 'cau_loai', write: 'doan_ke', handwriting: 'D' }),
    ],
  },
  {
    no: 6,
    vol: 1,
    weeks: 'Tuần 18',
    title: 'Tuần 18: Ôn tập và Đánh giá cuối học kì 1',
    shortTitle: 'Ôn tập cuối học kì 1',
    isReviewTopic: true,
    lessons: [
      L(34, 'Tuần 18', 18, 'Ôn tập và Đánh giá cuối học kì 1', { genre: 'prose', spell: 'dau_cau', ltvc: 'cau_loai', write: 'doan_cam_nghi', handwriting: 'Đ', isReview: true }),
    ],
  },

  // ==================== TẬP 2 (TUẦN 19–35) ====================
  {
    no: 7,
    vol: 2,
    weeks: 'Tuần 19–22',
    title: 'Chủ điểm 5: Những sắc màu thiên nhiên',
    shortTitle: 'Những sắc màu thiên nhiên',
    lessons: [
      L(35, 'Bài 1', 19, 'Bầu trời', { genre: 'prose', spell: 'ch/tr', ltvc: 'so_sanh', write: 'doan_ta', handwriting: 'E' }),
      L(36, 'Bài 2', 19, 'Mưa', { genre: 'poem', spell: 's/x', ltvc: 'sv_hd_dd', write: 'doan_ta', handwriting: 'G' }),
      L(37, 'Bài 3', 20, 'Cóc kiện Trời', { genre: 'prose', spell: 'r/d/gi', ltvc: 'cau_loai', write: 'doan_ke', handwriting: 'H' }),
      L(38, 'Bài 4', 20, 'Những cái tên đáng yêu', { genre: 'prose', spell: 'l/n', ltvc: 'cung_trai', write: 'doan_ta', handwriting: 'K' }),
      L(39, 'Bài 5', 21, 'Ngày hội rừng xanh', { genre: 'poem', spell: 'hỏi/ngã', ltvc: 'so_sanh', write: 'doan_ta', handwriting: 'L' }),
      L(40, 'Bài 6', 21, 'Cây gạo', { genre: 'prose', spell: 'at/ac', ltvc: 'so_sanh', write: 'doan_ta', handwriting: 'M' }),
      L(41, 'Bài 7', 22, 'Mặt trời xanh của tôi', { genre: 'poem', spell: 'an/ang', ltvc: 'sv_hd_dd', write: 'doan_cam_nghi', handwriting: 'N' }),
      L(42, 'Bài 8', 22, 'Bầy voi rừng Trường Sơn', { genre: 'prose', spell: 'iêu/ươu', ltvc: 'dau_cau', write: 'doan_ta', handwriting: 'O' }),
    ],
  },
  {
    no: 8,
    vol: 2,
    weeks: 'Tuần 23–26',
    title: 'Chủ điểm 6: Bài học từ cuộc sống',
    shortTitle: 'Bài học từ cuộc sống',
    lessons: [
      L(43, 'Bài 9', 23, 'Lời kêu gọi toàn dân tập thể dục', { genre: 'prose', spell: 'c/k', ltvc: 'cau_loai', write: 'thong_bao', handwriting: 'P' }),
      L(44, 'Bài 10', 23, 'Quả hồng của thỏ con', { genre: 'prose', spell: 'g/gh', ltvc: 'cung_trai', write: 'doan_ke', handwriting: 'Q' }),
      L(45, 'Bài 11', 24, 'Chuyện bên cửa sổ', { genre: 'prose', spell: 'ng/ngh', ltvc: 'dau_cau', write: 'doan_ke', handwriting: 'R' }),
      L(46, 'Bài 12', 24, 'Tay trái và tay phải', { genre: 'prose', spell: 'ch/tr', ltvc: 'cung_trai', write: 'doan_cam_nghi', handwriting: 'S' }),
      L(47, 'Bài 13', 25, 'Mèo đi câu cá', { genre: 'poem', spell: 's/x', ltvc: 'cau_loai', write: 'doan_ke', handwriting: 'T' }),
      L(48, 'Bài 14', 25, 'Học nghề', { genre: 'prose', spell: 'r/d/gi', ltvc: 'sv_hd_dd', write: 'doan_ke', handwriting: 'U' }),
      L(49, 'Bài 15', 26, 'Ngày như thế nào là đẹp?', { genre: 'prose', spell: 'l/n', ltvc: 'cau_loai', write: 'doan_cam_nghi', handwriting: 'V' }),
      L(50, 'Bài 16', 26, 'A lô, tớ đây', { genre: 'prose', spell: 'dau_cau', ltvc: 'dau_cau', write: 'email', handwriting: 'X' }),
    ],
  },
  {
    no: 9,
    vol: 2,
    weeks: 'Tuần 27',
    title: 'Tuần 27: Ôn tập giữa học kì 2',
    shortTitle: 'Ôn tập giữa học kì 2',
    isReviewTopic: true,
    lessons: [
      L(51, 'Tuần 27', 27, 'Ôn tập giữa học kì 2', { genre: 'prose', spell: 's/x', ltvc: 'cung_trai', write: 'doan_ta', handwriting: 'Y', isReview: true }),
    ],
  },
  {
    no: 10,
    vol: 2,
    weeks: 'Tuần 28–31',
    title: 'Chủ điểm 7: Đất nước ngàn năm',
    shortTitle: 'Đất nước ngàn năm',
    lessons: [
      L(52, 'Bài 17', 28, 'Đất nước là gì?', { genre: 'poem', spell: 'hỏi/ngã', ltvc: 'so_sanh', write: 'doan_cam_nghi', handwriting: 'A' }),
      L(53, 'Bài 18', 28, 'Núi quê tôi', { genre: 'prose', spell: 'at/ac', ltvc: 'so_sanh', write: 'doan_ta', handwriting: 'B' }),
      L(54, 'Bài 19', 29, 'Sông Hương', { genre: 'prose', spell: 'an/ang', ltvc: 'so_sanh', write: 'doan_ta', handwriting: 'C' }),
      L(55, 'Bài 20', 29, 'Tiếng nước mình', { genre: 'poem', spell: 'ch/tr', ltvc: 'cung_trai', write: 'doan_cam_nghi', handwriting: 'D' }),
      L(56, 'Bài 21', 30, 'Nhà rông', { genre: 'prose', spell: 'r/d/gi', ltvc: 'sv_hd_dd', write: 'doan_ta', handwriting: 'Đ' }),
      L(57, 'Bài 22', 30, 'Sự tích ông Đùng, bà Đùng', { genre: 'prose', spell: 's/x', ltvc: 'cau_loai', write: 'doan_ke', handwriting: 'G' }),
      L(58, 'Bài 23', 31, 'Hai Bà Trưng', { genre: 'prose', spell: 'l/n', ltvc: 'dau_cau', write: 'doan_ke', handwriting: 'H' }),
      L(59, 'Bài 24', 31, 'Cùng Bác qua suối', { genre: 'prose', spell: 'iêu/ươu', ltvc: 'cau_loai', write: 'doan_cam_nghi', handwriting: 'L' }),
    ],
  },
  {
    no: 11,
    vol: 2,
    weeks: 'Tuần 32–34',
    title: 'Chủ điểm 8: Trái Đất của chúng mình',
    shortTitle: 'Trái Đất của chúng mình',
    lessons: [
      L(60, 'Bài 25', 32, 'Ngọn lửa Ô-lim-pích', { genre: 'prose', spell: 'c/k', ltvc: 'sv_hd_dd', write: 'doan_ke', handwriting: 'M' }),
      L(61, 'Bài 26', 32, 'Rô-bốt ở quanh ta', { genre: 'prose', spell: 'ch/tr', ltvc: 'cau_loai', write: 'doan_ta', handwriting: 'N' }),
      L(62, 'Bài 27', 33, 'Thư của ông Trái Đất gửi các bạn nhỏ', { genre: 'prose', spell: 'dau_cau', ltvc: 'dau_cau', write: 'email', handwriting: 'P' }),
      L(63, 'Bài 28', 33, 'Những điều nhỏ tớ làm cho Trái Đất', { genre: 'prose', spell: 's/x', ltvc: 'cung_trai', write: 'doan_ke', handwriting: 'Q' }),
      L(64, 'Bài 29', 34, 'Bác sĩ Y-éc-xanh', { genre: 'prose', spell: 'r/d/gi', ltvc: 'cau_loai', write: 'doan_cam_nghi', handwriting: 'S' }),
      L(65, 'Bài 30', 34, 'Một mái nhà chung', { genre: 'poem', spell: 'hỏi/ngã', ltvc: 'so_sanh', write: 'doan_cam_nghi', handwriting: 'T' }),
    ],
  },
  {
    no: 12,
    vol: 2,
    weeks: 'Tuần 35',
    title: 'Tuần 35: Ôn tập và Đánh giá cuối học kì 2',
    shortTitle: 'Ôn tập cuối học kì 2',
    isReviewTopic: true,
    lessons: [
      L(66, 'Tuần 35', 35, 'Ôn tập và Đánh giá cuối học kì 2', { genre: 'prose', spell: 'dau_cau', ltvc: 'so_sanh', write: 'doan_cam_nghi', handwriting: 'V', isReview: true }),
    ],
  },
]

export const LESSONS = TOPICS.flatMap((t) =>
  t.lessons.map((l) => ({
    ...l,
    topic: t.no,
    vol: t.vol,
    topicTitle: t.shortTitle || t.title,
    topicFullTitle: t.title,
  })),
)

export const lessonByNo = (no) => LESSONS.find((l) => l.no === Number(no)) || LESSONS[0]

// Bộ lọc Phân môn nhanh Tiếng Việt 3 – KNTT
export const GOALS = [
  { id: 'tonghop', label: 'Tổng hợp', short: 'Tổng hợp' },
  { id: 'dochieu', label: 'Đọc hiểu', short: 'Đọc hiểu' },
  { id: 'chinhta', label: 'Chính tả & Tập viết', short: 'Chính tả' },
  { id: 'ltvc', label: 'Luyện từ và câu', short: 'LTVC' },
  { id: 'vietdoan', label: 'Luyện viết đoạn', short: 'Viết đoạn' },
  { id: 'docmr', label: 'Đọc mở rộng', short: 'Đọc MR' },
]
