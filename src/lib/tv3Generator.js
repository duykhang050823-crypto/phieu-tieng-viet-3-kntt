import { makeRng } from './rng'
import { uid } from './id'
import { lessonByNo } from '../data/curriculum'

const blk = (type, prompt, extra = {}) => ({
  id: uid(),
  type,
  prompt,
  icon: null,
  style: {},
  ...extra,
})

/* ==================== KHO BÀI TẬP CHÍNH TẢ (CLOZE SYNTAX) ==================== */
const SPELL_BANKS = {
  'c/k': [
    {
      hint: 'c hoặc k',
      items: [
        { label: 'a)', text: 'Ông [k]ể chuyện ngày xưa dưới gốc [c]ây đa.' },
        { label: 'b)', text: 'Bé [k]ẻ khung bảng rồi viết chữ thật [c]ẩn thận.' },
        { label: 'c)', text: 'Những [c]ánh diều bay [c]ao trên bầu trời [k]ì diệu.' },
        { label: 'd)', text: 'Đàn [k]iến chăm chỉ tha mồi về tổ [c]ủa mình.' },
      ],
    },
    {
      hint: 'c hoặc k',
      items: [
        { label: 'a)', text: 'Chiếc [k]éo nhỏ nằm gọn trong hộp dụng [c]ụ.' },
        { label: 'b)', text: 'Mẹ mua [c]á chép và [k]hoai tây ngoài chợ.' },
        { label: 'c)', text: 'Em [k]ính trọng thầy [c]ô và yêu quý bạn bè.' },
        { label: 'd)', text: 'Con [k]ênh xanh mát chảy qua [c]ánh đồng lúa.' },
      ],
    },
  ],
  'g/gh': [
    {
      hint: 'g hoặc gh',
      items: [
        { label: 'a)', text: 'Chiếc [gh]ế [g]ỗ được bác thợ mộc bào nhẵn bóng.' },
        { label: 'b)', text: 'Bạn Lan [gh]i chép bài học rất [g]ọn [g]àng.' },
        { label: 'c)', text: 'Đàn [g]à con chạy lon ton quanh [g]ốc bưởi.' },
        { label: 'd)', text: 'Cuối tuần, gia đình em [gh]é thăm ông bà ngoại.' },
      ],
    },
    {
      hint: 'g hoặc gh',
      items: [
        { label: 'a)', text: 'Mặt trời [g]ác núi, đàn chim [g]ọi nhau về tổ.' },
        { label: 'b)', text: 'Bé [gh]ép từng mảnh hình thành bức tranh [g]ấu bông.' },
        { label: 'c)', text: 'Bà [g]ói bánh chưng xanh bên bếp lửa [g]ần nhà.' },
        { label: 'd)', text: 'Chú mèo mướp nằm cuộn tròn dưới [gh]ế dài.' },
      ],
    },
  ],
  'ng/ngh': [
    {
      hint: 'ng hoặc ngh',
      items: [
        { label: 'a)', text: 'Bé [ngh]e bà kể chuyện cổ tích rồi chìm vào giấc [ng]ủ.' },
        { label: 'b)', text: 'Trong giờ ra chơi, chúng em được [ngh]ỉ giải lao rất vui.' },
        { label: 'c)', text: 'Em [ngh]ĩ mãi mới tìm ra cách giải bài toán hay.' },
        { label: 'd)', text: 'Con đường làng rợp bóng [ng]ô xanh mướt vào [ng]ày hè.' },
      ],
    },
    {
      hint: 'ng hoặc ngh',
      items: [
        { label: 'a)', text: 'Bác nông dân làm [ngh]ề trồng lúa trên cánh đồng [ng]át hương.' },
        { label: 'b)', text: 'Đàn [ngh]é con tung tăng theo mẹ ra bờ [ng]òi.' },
        { label: 'c)', text: 'Mùa thu về, bầu trời trong xanh và [ng]ọt lành.' },
        { label: 'd)', text: 'Các bạn học sinh [ngh]iêm trang đứng chào cờ.' },
      ],
    },
  ],
  'ch/tr': [
    {
      hint: 'ch hoặc tr',
      items: [
        { label: 'a)', text: 'Ánh nắng [tr]ong veo chiếu xuống sân [tr]ường rộn rã.' },
        { label: 'b)', text: 'Đàn [ch]im sẻ hót líu lo trên cành [tr]e xanh.' },
        { label: 'c)', text: 'Các bạn nhỏ [ch]ăm [ch]ỉ học bài dưới ánh đèn [tr]ắng.' },
        { label: 'd)', text: 'Bầu [tr]ời buổi sáng có những đám mây [tr]ôi nhẹ nhàng.' },
      ],
    },
    {
      hint: 'ch hoặc tr',
      items: [
        { label: 'a)', text: 'Con [tr]âu thong thả gặm cỏ trên bờ đê [ch]iều.' },
        { label: 'b)', text: 'Em [ch]ào ông bà trước khi đi học buổi [tr]ưa.' },
        { label: 'c)', text: 'Cây phượng nở hoa đỏ rực [tr]ước cổng [tr]ường.' },
        { label: 'd)', text: 'Bé vẽ bức [tr]anh tặng mẹ nhân ngày sinh nhật [ch]ung.' },
      ],
    },
  ],
  's/x': [
    {
      hint: 's hoặc x',
      items: [
        { label: 'a)', text: 'Dòng [s]ông [x]anh uốn lượn quanh làng quê yên bình.' },
        { label: 'b)', text: 'Những ngôi [s]ao lấp lánh trên bầu trời đêm [x]a.' },
        { label: 'c)', text: 'Mùa [x]uân đến, hoa đào nở rộ khắp núi rừng Tây Bắc [s]ương sớm.' },
        { label: 'd)', text: 'Bạn Nam [x]ếp [s]ách vở ngay ngắn lên giá gỗ.' },
      ],
    },
    {
      hint: 's hoặc x',
      items: [
        { label: 'a)', text: 'Buổi [s]áng, giọt [s]ương long lanh đọng trên lá [x]anh.' },
        { label: 'b)', text: 'Tiếng [s]áo diều vi vu bay [x]a trên cánh đồng.' },
        { label: 'c)', text: 'Cả lớp cùng nhau [x]ới đất, trồng cây hoa [s]en.' },
        { label: 'd)', text: 'Mẹ [s]ửa soạn mâm cơm thơm ngon cho bữa tối [x]um vầy.' },
      ],
    },
  ],
  'r/d/gi': [
    {
      hint: 'r, d hoặc gi',
      items: [
        { label: 'a)', text: 'Tiếng [gi]ó thổi vi vu qua khu [r]ừng thông xanh mát.' },
        { label: 'b)', text: 'Cô [gi]áo [d]ạy chúng em hát bài ca về quê hương.' },
        { label: 'c)', text: 'Những hạt mưa [r]ơi tí tách trên mái ngói [d]ịu mát.' },
        { label: 'd)', text: 'Bà em [gi]ữ gìn chiếc khăn len rất cẩn thận.' },
      ],
    },
    {
      hint: 'r, d hoặc gi',
      items: [
        { label: 'a)', text: 'Đàn cá tung tăng bơi lội [d]ưới làn nước trong veo.' },
        { label: 'b)', text: 'Mùa thu, lá vàng [r]ụng đầy sân trường rộn [r]àng.' },
        { label: 'c)', text: 'Em [gi]úp mẹ nhặt [r]au và dọn bàn ăn.' },
        { label: 'd)', text: 'Bố [d]ắt tay bé đi dạo quanh công viên lúc hoàng hôn.' },
      ],
    },
  ],
  'l/n': [
    {
      hint: 'l hoặc n',
      items: [
        { label: 'a)', text: 'Ánh [n]ắng ban mai chiếu qua tán [l]á xanh non.' },
        { label: 'b)', text: 'Cánh đồng [l]úa chín vàng trải dài đến tận chân [n]úi.' },
        { label: 'c)', text: 'Bạn [L]an [n]ói năng lễ phép nên ai cũng yêu quý.' },
        { label: 'd)', text: 'Đêm trung thu, ánh trăng sáng tỏ khắp [l]àng quê [n]ước ta.' },
      ],
    },
    {
      hint: 'l hoặc n',
      items: [
        { label: 'a)', text: 'Chiếc [n]ón [l]á che nắng cho bà mỗi khi ra đồng.' },
        { label: 'b)', text: 'Những [n]ụ hoa hồng hé nở sau cơn mưa đêm [l]ạnh.' },
        { label: 'c)', text: 'Chúng em [l]uôn giữ gìn trường [l]ớp sạch đẹp.' },
        { label: 'd)', text: 'Dòng suối chảy róc rách quanh sườn [n]úi [l]ớn.' },
      ],
    },
  ],
  'hỏi/ngã': [
    {
      hint: 'Điền tiếng có dấu hỏi hoặc dấu ngã',
      items: [
        { label: 'a)', text: 'Em [vẽ] bức tranh biển xanh với những con sóng [nhỏ].' },
        { label: 'b)', text: 'Ông em [kể] chuyện xưa bằng giọng nói trầm ấm, [dễ] nghe.' },
        { label: 'c)', text: 'Cả lớp [cùng] nhau [giữ] gìn sách vở sạch đẹp, [thẳng] hàng.' },
        { label: 'd)', text: 'Bé [ngủ] ngon giấc sau một buổi chiều [chạy] nhảy vui [vẻ].' },
      ],
    },
    {
      hint: 'Điền tiếng có dấu hỏi hoặc dấu ngã',
      items: [
        { label: 'a)', text: 'Quê hương em có những [bãi] cát trắng trải dài bên [biển].' },
        { label: 'b)', text: 'Bạn Minh [dũng] cảm giúp đỡ em nhỏ khi bị [ngã].' },
        { label: 'c)', text: 'Cô giáo [hỏi] bài và khen cả tổ chuẩn bị rất [kĩ].' },
        { label: 'd)', text: 'Mẹ [rửa] sạch hoa [quả] rồi bày lên đĩa thật đẹp.' },
      ],
    },
  ],
  'at/ac': [
    {
      hint: 'at hoặc ac',
      items: [
        { label: 'a)', text: 'Tiếng chim hót trong vườn nghe thật vui tai và êm [át].' },
        { label: 'b)', text: 'Các bạn nhỏ đang ca h[át] rộn ràng dưới gốc bàng m[át] rượi.' },
        { label: 'c)', text: 'B[ác] nông dân v[ác] cuốc ra đồng từ sáng sớm.' },
        { label: 'd)', text: 'Mùa thu, trời cao xanh ng[át], gió thổi man m[ác].' },
      ],
    },
  ],
  'an/ang': [
    {
      hint: 'an hoặc ang',
      items: [
        { label: 'a)', text: 'Buổi s[áng], các b[ạn] nhỏ ríu rít đến trường.' },
        { label: 'b)', text: 'Cây b[àng] tỏa bóng mát xuống sân trường rộng thênh th[ang].' },
        { label: 'c)', text: 'Đ[àn] cò trắng bay lượn trên cánh đồng lúa chín v[àng].' },
        { label: 'd)', text: 'Chúng em quét dọn b[àn] ghế thật gọn g[àng].' },
      ],
    },
  ],
  'iêu/ươu': [
    {
      hint: 'iêu hoặc ươu',
      items: [
        { label: 'a)', text: 'Buổi ch[iều], đàn h[ươu] sao ra bờ suối uống nước.' },
        { label: 'b)', text: 'Những cánh d[iều] no gió bay cao trên bầu trời quê hương thân [yêu].' },
        { label: 'c)', text: 'Trong vườn thú có chú kh[ướu] hót hay và chú h[ươu] cao cổ.' },
        { label: 'd)', text: 'Ông nội rất [yêu] quý và luôn chiều chuộng các cháu.' },
      ],
    },
  ],
  'dau_cau': [
    {
      hint: 'Điền dấu câu thích hợp: .  ?  !  ,  :',
      passage: 'Sáng Chủ nhật[,] Lan theo mẹ ra vườn hái hoa[.] Lan reo lên[:] "Ôi[,] bông hoa hồng này đẹp quá[!]" Mẹ mỉm cười hỏi[:] "Con có muốn cắm hoa vào bình không[?]"',
      items: [],
    },
    {
      hint: 'Điền dấu câu thích hợp: .  ?  !  ,  :',
      passage: 'Giờ ra chơi[,] sân trường thật náo nhiệt[.] Các bạn nam đá cầu[,] các bạn nữ nhảy dây[.] Nam gọi lớn[:] "Minh ơi[,] sang đây chơi cùng chúng tớ đi[!]" Minh vui vẻ đáp[:] "Tớ đến ngay đây[.]"',
      items: [],
    },
  ],
}

/* ==================== KHO BÀI TẬP LUYỆN TỪ VÀ CÂU ==================== */
const LTVC_CLASSIFY_BANKS = {
  sv_hd_dd: [
    {
      prompt: 'Xếp các từ ngữ sau vào 3 nhóm thích hợp (Từ chỉ sự vật / Từ chỉ hoạt động / Từ chỉ đặc điểm):',
      wordBank: 'học sinh, đọc sách, xanh biếc, bảng đen, chạy nhảy, dịu dàng, phượng vĩ, viết bài, rực rỡ',
      columns: [
        { title: 'Từ chỉ sự vật', answer: 'học sinh, bảng đen, phượng vĩ' },
        { title: 'Từ chỉ hoạt động', answer: 'đọc sách, chạy nhảy, viết bài' },
        { title: 'Từ chỉ đặc điểm', answer: 'xanh biếc, dịu dàng, rực rỡ' },
      ],
    },
    {
      prompt: 'Phân loại các từ ngữ dưới đây vào đúng cột trong bảng:',
      wordBank: 'cánh đồng, gặt lúa, vàng ươm, dòng sông, bơi lội, trong vắt, đám mây, bay lượn, trắng xốp',
      columns: [
        { title: 'Từ chỉ sự vật', answer: 'cánh đồng, dòng sông, đám mây' },
        { title: 'Từ chỉ hoạt động', answer: 'gặt lúa, bơi lội, bay lượn' },
        { title: 'Từ chỉ đặc điểm', answer: 'vàng ươm, trong vắt, trắng xốp' },
      ],
    },
  ],
  cung_trai: [
    {
      prompt: 'Xếp các cặp từ sau vào 2 cột: Từ có nghĩa giống nhau và Từ có nghĩa trái ngược nhau:',
      wordBank: 'chăm chỉ – siêng năng; cao lớn – thấp bé; rộng rãi – chật hẹp; dũng cảm – gan dạ; vui vẻ – buồn bã; hiền lành – dịu hiền',
      columns: [
        { title: 'Từ có nghĩa giống nhau', answer: 'chăm chỉ – siêng năng; dũng cảm – gan dạ; hiền lành – dịu hiền' },
        { title: 'Từ có nghĩa trái ngược nhau', answer: 'cao lớn – thấp bé; rộng rãi – chật hẹp; vui vẻ – buồn bã' },
      ],
    },
    {
      prompt: 'Phân loại các cặp từ dưới đây thành 2 nhóm thích hợp:',
      wordBank: 'sạch sẽ – gọn gàng; nhanh nhẹn – chậm chạp; yêu quý – thương mến; sáng sủa – tối tăm; đoàn kết – gắn bó; nóng nực – mát mẻ',
      columns: [
        { title: 'Từ có nghĩa giống nhau', answer: 'sạch sẽ – gọn gàng; yêu quý – thương mến; đoàn kết – gắn bó' },
        { title: 'Từ có nghĩa trái ngược nhau', answer: 'nhanh nhẹn – chậm chạp; sáng sủa – tối tăm; nóng nực – mát mẻ' },
      ],
    },
  ],
  cau_loai: [
    {
      prompt: 'Xếp các câu sau vào đúng nhóm (Câu kể / Câu hỏi / Câu cảm – Câu khiến):',
      wordBank: '(1) Mùa thu, lá bàng ngả màu đỏ thắm.  (2) Cậu đã đọc cuốn sách này chưa?  (3) Ôi, bầu trời hôm nay đẹp quá!  (4) Em hãy giữ gìn vở sạch chữ đẹp nhé!',
      columns: [
        { title: 'Câu kể', answer: '(1) Mùa thu, lá bàng ngả màu đỏ thắm.' },
        { title: 'Câu hỏi', answer: '(2) Cậu đã đọc cuốn sách này chưa?' },
        { title: 'Câu cảm / Câu khiến', answer: '(3) Ôi, bầu trời hôm nay đẹp quá! (cảm)\n(4) Em hãy giữ gìn vở sạch chữ đẹp nhé! (khiến)' },
      ],
    },
  ],
}

const SIMILE_BANKS = [
  {
    sentences: 'a) Mặt biển rộng mênh mông như một tấm thảm xanh khổng lồ.\nb) Tiếng suối chảy róc rách tựa tiếng đàn cầm vang vọng giữa rừng.',
    rows: [
      { sv1: 'Mặt biển', dd: 'rộng mênh mông', tu: 'như', sv2: 'tấm thảm xanh khổng lồ', isSample: false },
      { sv1: 'Tiếng suối chảy', dd: 'róc rách', tu: 'tựa', sv2: 'tiếng đàn cầm', isSample: false },
    ],
  },
  {
    sentences: 'a) Những chùm hoa gạo đỏ rực như những ngọn đèn lồng thắp sáng bầu trời.\nb) Dòng sông Hương mềm mại giống như dải lụa đào uốn lượn quanh thành phố.',
    rows: [
      { sv1: 'Những chùm hoa gạo', dd: 'đỏ rực', tu: 'như', sv2: 'những ngọn đèn lồng', isSample: false },
      { sv1: 'Dòng sông Hương', dd: 'mềm mại', tu: 'giống như', sv2: 'dải lụa đào', isSample: false },
    ],
  },
  {
    sentences: 'a) Đôi mắt chú mèo tròn xoe như hai hòn bi ve lấp lánh.\nb) Mảnh trăng non cong cong tựa chiếc thuyền nhỏ trôi giữa biển mây.',
    rows: [
      { sv1: 'Đôi mắt chú mèo', dd: 'tròn xoe', tu: 'như', sv2: 'hai hòn bi ve', isSample: false },
      { sv1: 'Mảnh trăng non', dd: 'cong cong', tu: 'tựa', sv2: 'chiếc thuyền nhỏ', isSample: false },
    ],
  },
]

/* ==================== KHO Ô CHỮ TIẾNG VIỆT 3 ==================== */
const CROSSWORD_BANKS = [
  {
    keyword: 'HOC GIOI',
    keywordCol: 1,
    rows: [
      { word: 'THAY', offset: 0, clue: 'Người trực tiếp giảng dạy em trên lớp (4 chữ cái).' },
      { word: 'CO', offset: 0, clue: 'Người phụ nữ dạy học, gần gũi như mẹ hiền (2 chữ cái).' },
      { word: 'SACH', offset: 0, clue: 'Đồ dùng chứa nhiều kiến thức hay mà em đọc hằng ngày (4 chữ cái).' },
      { word: 'NGHE', offset: 0, clue: 'Hoạt động tiếp nhận lời giảng bằng tai (4 chữ cái).' },
      { word: 'VIET', offset: 0, clue: 'Hoạt động dùng bút ghi chữ lên trang giấy (4 chữ cái).' },
    ],
  },
  {
    keyword: 'QUE HUONG',
    keywordCol: 2,
    rows: [
      { word: 'CAQUAN', offset: 0, clue: 'Nơi có dòng sông, cánh đồng gắn bó với tuổi thơ (6 chữ cái).' },
      { word: 'CHUONG', offset: 0, clue: 'Tiếng ngân vang từ ngôi chùa làng mỗi sớm mai (6 chữ cái).' },
      { word: 'TRE', offset: 0, clue: 'Loài cây thân đốt xanh mướt đứng thành lũy quanh làng (3 chữ cái).' },
      { word: 'SEN', offset: 1, clue: 'Loài hoa thơm ngát nở rộ trong đầm vào mùa hè (3 chữ cái).' },
      { word: 'NUI', offset: 1, clue: 'Vùng đất nhô cao sừng sững giữa thiên nhiên (3 chữ cái).' },
    ],
  },
]

/* ==================== KHO ĐOẠN ĐỌC HIỂU THEO CHỦ ĐIỂM ==================== */
const TOPIC_READINGS = {
  1: {
    prose: {
      title: 'Kỉ niệm mùa hè đáng nhớ',
      author: 'Sưu tầm',
      content: 'Mùa hè vừa qua, em được theo bố mẹ về thăm quê ngoại. Buổi sáng, em cùng ông ra vườn tưới cây, nghe tiếng chim hót ríu rít trên vòm lá xanh mát. Buổi chiều, em theo các bạn trong xóm thả diều trên triền đê lộng gió. Những cánh diều giấy đủ màu sắc chao liệng trên bầu trời cao rộng làm em thấy thật vui và yêu quê hương biết bao!',
      glossary: [
        { word: 'triền đê', meaning: 'sườn dốc thoai thoải chạy dọc theo con đê.' },
        { word: 'chao liệng', meaning: 'nghiêng cánh bay qua bay lại nhẹ nhàng trên không.' },
      ],
      mcq: {
        question: 'Buổi chiều ở quê ngoại, bạn nhỏ cùng các bạn trong xóm làm gì?',
        options: [
          { key: 'A', text: 'Đi bắt cá dưới dòng suối nhỏ' },
          { key: 'B', text: 'Thả diều trên triền đê lộng gió' },
          { key: 'C', text: 'Tưới cây ngoài vườn cùng ông' },
          { key: 'D', text: 'Đọc truyện tranh trong nhà' },
        ],
        correct: 1,
      },
    },
    poem: {
      title: 'Mùa hè quê em',
      author: 'Phỏng theo thơ thiếu nhi',
      content: 'Mùa hè về rộn rã\nTiếng ve gọi trưa sang\nCánh diều căng no gió\nChao nghiêng khắp xóm làng.\n\nEm về thăm quê ngoại\nVườn xanh rợp bóng cây\nNghe lời bà dịu ngọt\nTình thương đong thật đầy.',
      glossary: [
        { word: 'rộn rã', meaning: 'nhộn nhịp, vui tươi với nhiều âm thanh nối tiếp nhau.' },
        { word: 'đong đầy', meaning: 'tràn ngập, chứa chan tình cảm.' },
      ],
      mcq: {
        question: 'Âm thanh nào báo hiệu mùa hè đã về trong khổ thơ đầu?',
        options: [
          { key: 'A', text: 'Tiếng trống trường vang lên' },
          { key: 'B', text: 'Tiếng mưa rơi tí tách' },
          { key: 'C', text: 'Tiếng ve gọi trưa sang' },
          { key: 'D', text: 'Tiếng sóng biển rì rào' },
        ],
        correct: 2,
      },
    },
  },
  2: {
    prose: {
      title: 'Ngôi trường thân yêu của em',
      author: 'Sưu tầm',
      content: 'Sáng sớm, ánh nắng ban mai trải vàng trên sân trường sạch sẽ. Hàng phượng vĩ vươn tán lá xanh um, che mát cho chúng em vui chơi. Khi tiếng trống trường vang lên giòn giã, chúng em nhanh chóng xếp hàng ngay ngắn bước vào lớp. Tiếng cô giáo giảng bài trầm ấm mở ra bao điều mới lạ, kì diệu qua từng trang sách.',
      glossary: [
        { word: 'ban mai', meaning: 'buổi sáng sớm khi mặt trời mới mọc.' },
        { word: 'giòn giã', meaning: 'âm thanh vang lên đều đặn, rộn ràng và vui tai.' },
      ],
      mcq: {
        question: 'Khi tiếng trống trường vang lên, các bạn học sinh làm gì?',
        options: [
          { key: 'A', text: 'Chơi nhảy dây dưới gốc phượng' },
          { key: 'B', text: 'Xếp hàng ngay ngắn bước vào lớp' },
          { key: 'C', text: 'Ra thư viện mượn truyện tranh' },
          { key: 'D', text: 'Tưới nước cho bồn hoa sân trường' },
        ],
        correct: 1,
      },
    },
    poem: {
      title: 'Đến trường thật vui',
      author: 'Phỏng theo thơ thiếu nhi',
      content: 'Sáng nay em đến lớp\nNắng rải vàng trên sân\nGặp thầy cô, bè bạn\nNiềm vui cứ rộn ràng.\n\nTrang vở thơm mùi mới\nBàn tay cô ân cần\nDạy em từng nét chữ\nƯơm mầm ước mơ xanh.',
      glossary: [
        { word: 'ân cần', meaning: 'tỏ ra hết sức chu đáo, dịu dàng và quan tâm.' },
      ],
      mcq: {
        question: 'Hình ảnh bàn tay cô giáo trong bài thơ gắn với việc làm nào?',
        options: [
          { key: 'A', text: 'Dạy em từng nét chữ, ươm mầm ước mơ' },
          { key: 'B', text: 'Trồng cây xanh quanh sân trường' },
          { key: 'C', text: 'Đánh trống báo giờ ra chơi' },
          { key: 'D', text: 'Gấp thuyền giấy thả xuống suối' },
        ],
        correct: 0,
      },
    },
  },
  4: {
    prose: {
      title: 'Bữa cơm ấm áp của gia đình',
      author: 'Sưu tầm',
      content: 'Chiều nào cũng vậy, khi ánh nắng ngoài sân dịu dần, cả nhà em lại quây quần bên mâm cơm ấm cúng. Bà kể chuyện ngày xưa, bố hỏi han việc học của hai chị em, còn mẹ nhẹ nhàng gắp thức ăn ngon cho từng người. Tiếng cười nói râm ran làm cho ngôi nhà nhỏ lúc nào cũng tràn ngập yêu thương.',
      glossary: [
        { word: 'quây quần', meaning: 'tụ họp lại đông đủ, đầm ấm bên nhau.' },
        { word: 'râm ran', meaning: 'nhiều tiếng nói cười hòa vào nhau vui vẻ, ấm áp.' },
      ],
      mcq: {
        question: 'Điều gì làm cho ngôi nhà nhỏ của bạn nhỏ luôn tràn ngập yêu thương?',
        options: [
          { key: 'A', text: 'Có rất nhiều đồ chơi đắt tiền' },
          { key: 'B', text: 'Cả nhà quây quần, quan tâm và trò chuyện vui vẻ bên nhau' },
          { key: 'C', text: 'Ngôi nhà được sơn màu sắc sặc sỡ' },
          { key: 'D', text: 'Cả nhà đi du lịch xa mỗi tuần' },
        ],
        correct: 1,
      },
    },
  },
  5: {
    prose: {
      title: 'Tấm lòng sẻ chia nơi xóm nhỏ',
      author: 'Sưu tầm',
      content: 'Mùa đông năm nay gió lạnh về sớm. Cô chú trong khu phố cùng các bạn nhỏ lớp 3A đã quyên góp quần áo ấm, sách vở mới gửi tặng các bạn học sinh vùng cao. Ai cũng tỉ mỉ gấp từng chiếc áo len gọn gàng, kèm theo tấm thiệp chúc các bạn luôn mạnh khỏe và học thật giỏi.',
      glossary: [
        { word: 'quyên góp', meaning: 'cùng nhau đóng góp tiền bạc, đồ dùng để giúp đỡ người khó khăn.' },
      ],
      mcq: {
        question: 'Các bạn lớp 3A đã gửi kèm theo gì cùng những chiếc áo ấm?',
        options: [
          { key: 'A', text: 'Một chiếc bánh sinh nhật' },
          { key: 'B', text: 'Tấm thiệp chúc các bạn vùng cao mạnh khỏe, học giỏi' },
          { key: 'C', text: 'Một bức ảnh chụp cả lớp' },
          { key: 'D', text: 'Một hộp bút màu nước' },
        ],
        correct: 1,
      },
    },
  },
  7: {
    prose: {
      title: 'Khu rừng sau cơn mưa rào',
      author: 'Sưu tầm',
      content: 'Cơn mưa rào mùa hạ vừa tạnh, khu rừng bỗng bừng tỉnh trong làn nắng mới. Những giọt nước trong veo đọng trên lá non lấp lánh như hàng nghìn hạt ngọc. Đàn chim sơn ca cất tiếng hót vang lừng, còn những chú sóc nâu nhanh nhẹn chuyền từ cành này sang cành khác tìm quả chín.',
      glossary: [
        { word: 'bừng tỉnh', meaning: 'trở nên tươi mới, tràn đầy sức sống.' },
      ],
      mcq: {
        question: 'Những giọt nước đọng trên lá non được so sánh với hình ảnh nào?',
        options: [
          { key: 'A', text: 'Những chiếc gương nhỏ' },
          { key: 'B', text: 'Hàng nghìn hạt ngọc lấp lánh' },
          { key: 'C', text: 'Những bông tuyết trắng' },
          { key: 'D', text: 'Những ngôi sao ban đêm' },
        ],
        correct: 1,
      },
    },
  },
  8: {
    prose: {
      title: 'Bài học từ chú kiến nhỏ',
      author: 'Sưu tầm',
      content: 'Một buổi sáng, chú kiến nhỏ tìm thấy hạt gạo to gấp đôi thân mình. Kiến cố gắng đẩy nhưng hạt gạo chẳng nhúc nhích. Không nản lòng, kiến chạy về gọi thêm các bạn trong đàn. Nhờ đồng lòng hợp sức, cả đàn kiến đã cùng nhau đưa được hạt gạo về tổ trước khi cơn mưa ập tới.',
      glossary: [
        { word: 'hợp sức', meaning: 'góp chung sức lực của nhiều người để cùng làm một việc.' },
      ],
      mcq: {
        question: 'Câu chuyện về đàn kiến khuyên chúng ta điều gì?',
        options: [
          { key: 'A', text: 'Chỉ nên làm những việc thật dễ dàng' },
          { key: 'B', text: 'Biết đoàn kết, hợp sức sẽ vượt qua khó khăn' },
          { key: 'C', text: 'Không nên ra khỏi nhà khi trời nắng' },
          { key: 'D', text: 'Nên cất giấu đồ ăn cho riêng mình' },
        ],
        correct: 1,
      },
    },
  },
  10: {
    prose: {
      title: 'Vẻ đẹp dòng sông quê hương',
      author: 'Sưu tầm',
      content: 'Đất nước Việt Nam tươi đẹp với biết bao dòng sông hiền hòa, uốn lượn như dải lụa mềm. Hai bên bờ sông là những lũy tre xanh rì rào trong gió, những cánh đồng lúa thẳng cánh cò bay. Mỗi buổi sớm mai, mặt sông ánh lên sắc hồng rực rỡ, chở nặng phù sa bồi đắp cho mùa màng tốt tươi.',
      glossary: [
        { word: 'phù sa', meaning: 'đất cát mịn giàu dinh dưỡng theo dòng nước sông bồi đắp cho ruộng đồng.' },
      ],
      mcq: {
        question: 'Dòng sông mang lại lợi ích gì cho ruộng đồng hai bên bờ?',
        options: [
          { key: 'A', text: 'Chở nặng phù sa bồi đắp cho mùa màng tốt tươi' },
          { key: 'B', text: 'Làm cho bầu trời có nhiều mây trắng' },
          { key: 'C', text: 'Giúp cây phượng nở hoa vào mùa đông' },
          { key: 'D', text: 'Tạo ra những ngọn núi cao chót vót' },
        ],
        correct: 0,
      },
    },
  },
  11: {
    prose: {
      title: 'Giữ gìn hành tinh xanh của chúng mình',
      author: 'Sưu tầm',
      content: 'Trái Đất là ngôi nhà chung xanh tươi của muôn loài. Để giữ cho Trái Đất luôn sạch đẹp, mỗi bạn nhỏ đều có thể góp sức bằng những việc làm giản dị hằng ngày: bỏ rác đúng nơi quy định, tiết kiệm điện nước, chăm sóc cây xanh và hạn chế dùng túi ni-lông. Những hành động nhỏ bé ấy sẽ làm nên điều kì diệu cho tương lai!',
      glossary: [
        { word: 'hành tinh xanh', meaning: 'cách gọi thân thương chỉ Trái Đất với biển cả và cây cối xanh tươi.' },
      ],
      mcq: {
        question: 'Theo bài đọc, việc làm nào giúp bảo vệ Trái Đất?',
        options: [
          { key: 'A', text: 'Bật đèn sáng cả ngày trong phòng trống' },
          { key: 'B', text: 'Bỏ rác đúng nơi quy định, tiết kiệm điện nước và trồng cây xanh' },
          { key: 'C', text: 'Sử dụng thật nhiều túi ni-lông dùng một lần' },
          { key: 'D', text: 'Hái hoa bẻ cành trong công viên' },
        ],
        correct: 1,
      },
    },
  },
}

const HANDWRITING_PLACES = {
  A: ['An Giang', 'Ai ơi bưng bát cơm đầy,', 'Dẻo thơm một hạt, đắng cay muôn phần.'],
  Ă: ['Ăn Khê', 'Ăn quả nhớ kẻ trồng cây,', 'Ăn khoai nhớ kẻ cho dây mà trồng.'],
  Â: ['Ân Thi', 'Âm vang tiếng trống hội làng,', 'Đất trời vào hội rộn ràng mùa xuân.'],
  B: ['Bắc Giang', 'Bầu ơi thương lấy bí cùng,', 'Tuy rằng khác giống nhưng chung một giàn.'],
  C: ['Cà Mau', 'Công cha như núi Thái Sơn,', 'Nghĩa mẹ như nước trong nguồn chảy ra.'],
  D: ['Diên Khánh', 'Dù ai đi ngược về xuôi,', 'Nhớ ngày giỗ Tổ mùng mười tháng ba.'],
  Đ: ['Đà Nẵng', 'Đường vô xứ Nghệ quanh quanh,', 'Non xanh nước biếc như tranh họa đồ.'],
  E: ['Ea Súp', 'Em yêu trường lớp thân thương,', 'Có thầy cô giáo, có phường bạn thân.'],
  Ê: ['Ê-đê', 'Êm đềm sóng vỗ bờ xa,', 'Quê hương biển đảo chan hòa nắng mai.'],
  G: ['Gia Lai', 'Gần mực thì đen, gần đèn thì rạng,', 'Học thầy không tày học bạn.'],
  H: ['Hà Nội', 'Học ăn, học nói, học gói, học mở,', 'Chăm ngoan học giỏi rạng rỡ tương lai.'],
  I: ['I-a Pa', 'Ít lời mà ý sâu xa,', 'Siêng năng rèn luyện ắt là thành công.'],
  K: ['Khánh Hòa', 'Kiến tha lâu cũng đầy tổ,', 'Có công mài sắt, có ngày nên kim.'],
  L: ['Lâm Đồng', 'Lá lành đùm lá rách,', 'Thương người như thể thương thân.'],
  M: ['Mộc Châu', 'Một cây làm chẳng nên non,', 'Ba cây chụm lại nên hòn núi cao.'],
  N: ['Nghệ An', 'Nhiễu điều phủ lấy giá gương,', 'Người trong một nước phải thương nhau cùng.'],
  O: ['Oanh Liệt', 'Ong chăm chỉ tìm hoa gây mật,', 'Người siêng năng gặt hái thành công.'],
  Ô: ['Ô Môn', 'Ôn cố tri tân,', 'Chăm đọc sách hay, mở mang trí tuệ.'],
  Ơ: ['Ơn Nghĩa', 'Ơn thầy soi lối mở đường,', 'Cho em vững bước trên trường tương lai.'],
  P: ['Phú Thọ', 'Phú Thọ đất Tổ Hùng Vương,', 'Ngàn năm lịch sử quê hương tự hào.'],
  Q: ['Quảng Ninh', 'Quê hương là chùm khế ngọt,', 'Cho con trèo hái mỗi ngày.'],
  R: ['Rạch Giá', 'Rừng vàng biển bạc quê ta,', 'Chung tay gìn giữ muôn hoa đẹp giàu.'],
  S: ['Sóc Trăng', 'Sông sâu tĩnh lặng,', 'Lúa chín cúi đầu.'],
  T: ['Thái Bình', 'Tiên học lễ, hậu học văn,', 'Chăm ngoan học tập, siêng năng mỗi ngày.'],
  U: ['U Minh', 'Uống nước nhớ nguồn,', 'Ăn quả nhớ kẻ trồng cây.'],
  Ư: ['Ứng Hòa', 'Ước mơ chắp cánh bay cao,', 'Chăm học từng ngày vươn tới vì sao.'],
  V: ['Vĩnh Long', 'Việt Nam đất nước ta ơi,', 'Mênh mông biển lúa đâu trời đẹp hơn.'],
  X: ['Xuân Trường', 'Xuân về trăm hoa đua nở,', 'Chim hót líu lo rộn rã sân trường.'],
  Y: ['Yên Bái', 'Yêu Tổ quốc, yêu đồng bào,', 'Học tập tốt, lao động tốt.'],
}

/* ==================== HÀM DỰNG TỪNG KHỐI THEO BÀI HỌC ==================== */
function getReadingForLesson(lesson, rng) {
  const bucket = TOPIC_READINGS[lesson.topic] || TOPIC_READINGS[1]
  const pick = lesson.genre === 'poem' && bucket.poem ? bucket.poem : (bucket.prose || TOPIC_READINGS[1].prose)
  return {
    ...pick,
    format: lesson.genre === 'poem' && bucket.poem ? 'poem' : 'prose',
    title: `${lesson.title} (${pick.title})`,
  }
}

function buildReadingBlock(lesson, rng) {
  const rd = getReadingForLesson(lesson, rng)
  return blk('tv_reading', `Đọc đoạn văn / bài thơ gắn với bài "${lesson.title}" và trả lời câu hỏi:`, {
    format: rd.format,
    title: rd.title,
    author: rd.author,
    content: rd.content,
    glossary: rd.glossary,
  })
}

function buildMcqForLesson(lesson, rng) {
  const rd = getReadingForLesson(lesson, rng)
  const opts = rd.mcq.options.map((o, idx) => ({ ...o, ok: idx === rd.mcq.correct }))
  const shuffled = rng.shuffle(opts)
  const keys = ['A', 'B', 'C', 'D']
  return blk('mcq', 'Khoanh tròn vào chữ cái đặt trước câu trả lời đúng:', {
    shape: rng.pick(['cloud', 'leaf', 'star']),
    question: rd.mcq.question,
    options: shuffled.map((o, i) => ({ key: keys[i], text: o.text })),
    correct: shuffled.findIndex((o) => o.ok),
  })
}

function buildMatchForLesson(lesson, rng) {
  const sets = [
    {
      prompt: 'Nối ý ở cột A với ý thích hợp ở cột B để tạo thành câu hoàn chỉnh:',
      pairs: [
        ['Ánh nắng ban mai', 'chiếu rực rỡ xuống sân trường.'],
        ['Các bạn học sinh lớp 3', 'chăm chú lắng nghe cô giảng bài.'],
        ['Những chú chim sơn ca', 'hót líu lo trên vòm cây xanh mát.'],
      ],
    },
    {
      prompt: 'Nối từ ngữ ở cột A với nghĩa tương ứng ở cột B:',
      pairs: [
        ['Trải nghiệm', 'những điều đã trực tiếp trải qua, giúp ta thêm khôn lớn.'],
        ['Gắn bó', 'thân thiết, gần gũi không thể tách rời.'],
        ['Thiên nhiên', 'mọi vật tự nhiên xung quanh ta như cây cối, sông núi, mây trời.'],
      ],
    },
  ]
  const chosen = rng.pick(sets)
  const order = rng.shuffle([0, 1, 2])
  const left = chosen.pairs.map((p) => p[0])
  const right = order.map((idx) => chosen.pairs[idx][1])
  const map = left.map((_, i) => order.indexOf(i))
  return blk('tv_match', chosen.prompt, { left, right, map })
}

function buildClozeForLesson(lesson, rng) {
  const bank = SPELL_BANKS[lesson.spell] || SPELL_BANKS['ch/tr']
  const picked = rng.pick(bank)
  const isPunct = lesson.spell === 'dau_cau'
  return blk(
    'tv_cloze',
    isPunct
      ? 'Điền dấu câu thích hợp vào mỗi ô trống trong đoạn văn sau:'
      : `Chính tả (${lesson.spell}): Điền chữ hoặc vần thích hợp vào ô trống:`,
    {
      hint: picked.hint,
      passage: picked.passage || '',
      items: picked.items ? JSON.parse(JSON.stringify(picked.items)) : [],
      singleCol: false,
    },
  )
}

function buildDictationForLesson(lesson) {
  return blk('tv_dictation', `Chính tả – Nghe viết đoạn văn trong bài "${lesson.title}":`, {
    dictationMode: lesson.genre === 'poem' ? 'Nhớ – viết' : 'Nghe – viết',
    title: lesson.title,
    author: 'SGK Tiếng Việt 3 KNTT',
    lines: 6,
    lineStyle: 'oly4',
    sampleText: `Bài học "${lesson.title}" thật hay và ý nghĩa.\nEm nắn nót viết từng dòng chữ sạch đẹp, đúng chính tả.`,
  })
}

function buildHandwritingForLesson(lesson) {
  const letter = lesson.handwriting || 'A'
  const info = HANDWRITING_PLACES[letter] || HANDWRITING_PLACES.A
  return blk('tv_handwriting', `Tập viết – Ôn chữ viết hoa "${letter}" và câu ứng dụng:`, {
    letter,
    place: info[0],
    proverb1: info[1],
    proverb2: info[2],
  })
}

function buildLtvcForLesson(lesson, rng) {
  if (lesson.ltvc === 'so_sanh') {
    const sim = rng.pick(SIMILE_BANKS)
    return blk('tv_simile', 'Tìm các hình ảnh so sánh trong những câu sau rồi điền vào bảng:', {
      sentences: sim.sentences,
      rows: JSON.parse(JSON.stringify(sim.rows)),
    })
  }
  if (lesson.ltvc === 'dau_cau') {
    const bank = SPELL_BANKS.dau_cau
    const picked = rng.pick(bank)
    return blk('tv_cloze', 'Luyện từ và câu – Điền dấu câu thích hợp vào mỗi ô trống:', {
      hint: picked.hint,
      passage: picked.passage,
      items: [],
    })
  }
  const pool = LTVC_CLASSIFY_BANKS[lesson.ltvc] || LTVC_CLASSIFY_BANKS.sv_hd_dd
  const picked = rng.pick(pool)
  return blk('tv_classify', picked.prompt, {
    wordBank: picked.wordBank,
    columns: JSON.parse(JSON.stringify(picked.columns)),
    lines: 3,
    lineStyle: 'dotted',
  })
}

function buildWritingForLesson(lesson) {
  if (lesson.write === 'don_doi') {
    return blk('tv_form', 'Luyện viết – Em hãy hoàn thành Đơn xin vào Đội theo mẫu dưới đây:', {
      formKind: 'don',
      lines: 4,
      lineStyle: 'dotted',
    })
  }
  if (lesson.write === 'thong_bao') {
    return blk('tv_form', `Luyện viết – Viết Bản thông báo gắn với nội dung bài "${lesson.title}":`, {
      formKind: 'thongbao',
      noticeSub: 'Về việc: Tổ chức ngày hội đọc sách khối lớp 3',
      lines: 4,
      lineStyle: 'dotted',
    })
  }
  if (lesson.write === 'email') {
    return blk('tv_email', `Luyện viết – Viết một bức thư điện tử (Email) chia sẻ về bài "${lesson.title}":`, {
      mailKind: 'email',
      to: 'banthan@email.vn',
      subject: `Chia sẻ cùng cậu về bài "${lesson.title}"`,
      lines: 4,
      lineStyle: 'dotted',
    })
  }
  const guideMap = {
    doan_ke: `Kể lại một kỉ niệm hoặc sự việc đáng nhớ gắn với chủ điểm "${lesson.topicTitle}" (Em tham gia cùng ai? Có điều gì thú vị? Cảm xúc của em thế nào?).`,
    doan_ta: `Viết đoạn văn ngắn (4–5 câu) tả một cảnh đẹp thiên nhiên hoặc đồ vật/con vật em yêu thích (Hình dáng, màu sắc, hoạt động nổi bật và tình cảm của em).`,
    doan_cam_nghi: `Viết đoạn văn ngắn (4–5 câu) nêu tình cảm, cảm xúc của em về người thân, thầy cô hoặc quê hương đất nước sau khi học bài "${lesson.title}".`,
  }
  return blk('tv_writing', `Luyện viết đoạn – Viết đoạn văn ngắn (4–5 câu) theo chủ đề bài "${lesson.title}":`, {
    guide: guideMap[lesson.write] || guideMap.doan_ke,
    lines: 5,
    lineStyle: 'dotted',
    sample: `Sau khi học bài "${lesson.title}", em thấy bài học thật gần gũi và ý nghĩa.\nEm rất ấn tượng với những hình ảnh sinh động và câu chuyện ấm áp trong bài.\nEm sẽ luôn chăm ngoan, học giỏi và chia sẻ những điều tốt đẹp đến mọi người xung quanh.`,
  })
}

function buildMindmapForLesson(lesson) {
  return blk('tv_mindmap', `Lập dàn ý viết đoạn văn cho bài "${lesson.title}" theo sơ đồ sau:`, {
    topic: `Đề bài: Viết đoạn văn về "${lesson.title}"`,
    lines: 2,
    lineStyle: 'dotted',
    branches: [
      { label: 'a. Giới thiệu', hint: 'Nêu tên sự việc / nhân vật / cảnh vật', answer: `Giới thiệu về ${lesson.title.toLowerCase()}.` },
      { label: 'b. Diễn biến / Đặc điểm', hint: 'Kể 2–3 chi tiết nổi bật nhất', answer: 'Nêu đặc điểm nổi bật hoặc hoạt động thú vị.' },
      { label: 'c. Cảm nghĩ', hint: 'Tình cảm, mong muốn của em', answer: 'Em rất yêu thích và nhớ mãi kỉ niệm ấy.' },
    ],
  })
}

function buildBookCardForLesson(lesson) {
  return blk('tv_bookcard', `Đọc mở rộng – Hoàn thành Phiếu đọc sách theo chủ điểm "${lesson.topicTitle}":`, {
    cardTitle: 'PHIẾU ĐỌC SÁCH TIẾNG VIỆT 3',
    sampleBook: lesson.title,
    sampleAuthor: 'SGK Tiếng Việt 3 KNTT',
    lines: 3,
    lineStyle: 'dotted',
  })
}

function buildCrosswordForLesson(rng) {
  const cw = rng.pick(CROSSWORD_BANKS)
  return blk('tv_crossword', 'Trò chơi Giải ô chữ Tiếng Việt – Tìm từ khóa hàng dọc:', {
    keyword: cw.keyword,
    keywordCol: cw.keywordCol,
    rows: JSON.parse(JSON.stringify(cw.rows)),
  })
}

/* ==================== HÀM SINH PHIẾU CHÍNH THEO BÀI HỌC & PHÂN MÔN ==================== */
export function generateTv3Blocks(lessonNo, goal = 'tonghop', seed = 7) {
  const lesson = lessonByNo(lessonNo)
  const rng = makeRng(seed * 977 + lesson.no * 43 + goal.charCodeAt(0) * 17)

  switch (goal) {
    case 'dochieu':
      return [
        buildReadingBlock(lesson, rng),
        buildMcqForLesson(lesson, rng),
        buildMatchForLesson(lesson, rng),
      ]
    case 'chinhta':
      return [
        buildDictationForLesson(lesson),
        buildClozeForLesson(lesson, rng),
        buildHandwritingForLesson(lesson),
      ]
    case 'ltvc':
      return [
        buildLtvcForLesson(lesson, rng),
        buildMatchForLesson(lesson, rng),
        buildClozeForLesson({ ...lesson, spell: 'dau_cau' }, rng),
      ]
    case 'vietdoan':
      return [
        buildMindmapForLesson(lesson),
        buildWritingForLesson(lesson),
      ]
    case 'docmr':
      return [
        buildBookCardForLesson(lesson),
        buildCrosswordForLesson(rng),
      ]
    case 'tonghop':
    default:
      // Phiếu chuẩn 4 bài đặc trưng: Đọc hiểu (MCQ/Nối) + Chính tả (Cloze) + Luyện từ và câu + Luyện viết đoạn
      return [
        buildMcqForLesson(lesson, rng),
        buildClozeForLesson(lesson, rng),
        buildLtvcForLesson(lesson, rng),
        buildWritingForLesson(lesson),
      ]
  }
}

/* ==================== TẠO MỚI 12 KHỐI SƯ PHẠM TIẾNG VIỆT 3 (TAB THÀNH PHẦN) ==================== */
export function newTv3BlockOfType(type, meta) {
  const lesson = lessonByNo(meta?.lessonNo || 1)
  const rng = makeRng(Date.now() % 100000)
  switch (type) {
    case 'tv_reading': return buildReadingBlock(lesson, rng)
    case 'tv_dictation': return buildDictationForLesson(lesson)
    case 'tv_handwriting': return buildHandwritingForLesson(lesson)
    case 'tv_cloze': return buildClozeForLesson(lesson, rng)
    case 'tv_classify': return buildLtvcForLesson({ ...lesson, ltvc: 'sv_hd_dd' }, rng)
    case 'tv_simile': return buildLtvcForLesson({ ...lesson, ltvc: 'so_sanh' }, rng)
    case 'tv_match': return buildMatchForLesson(lesson, rng)
    case 'tv_mindmap': return buildMindmapForLesson(lesson)
    case 'tv_bookcard': return buildBookCardForLesson(lesson)
    case 'tv_form': return blk('tv_form', 'Hoàn thành Đơn xin vào Đội / Bản Thông báo:', { formKind: 'don', lines: 4, lineStyle: 'dotted' })
    case 'tv_email': return blk('tv_email', 'Viết Thư điện tử (Email) hoặc điền Phong bì thư:', { mailKind: 'email', lines: 4, lineStyle: 'dotted' })
    case 'tv_crossword': return buildCrosswordForLesson(rng)
    case 'tv_writing': return buildWritingForLesson(lesson)
    default: return null
  }
}
