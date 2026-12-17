import { createPage, uid } from './generate'
import { generateTv3Blocks, newTv3BlockOfType } from './tv3Generator'
import { makeRng } from './rng'
import { lessonByNo } from '../data/curriculum'

// Trộn thứ tự phương án trắc nghiệm / cột nối cho 1 khối bài Tiếng Việt 3 (tự đồng bộ 100% đáp án)
export function createVariantBlock(block, seed) {
  const rng = makeRng(seed)
  const b = JSON.parse(JSON.stringify(block))
  b.id = uid()

  if (b.type === 'mcq' && Array.isArray(b.options) && b.options.length > 1) {
    const tagged = b.options.map((o, i) => ({ text: o.text, ok: i === b.correct }))
    const shuffled = rng.shuffle(tagged)
    const keys = ['A', 'B', 'C', 'D', 'E']
    b.options = shuffled.map((o, i) => ({ key: keys[i] || String(i + 1), text: o.text }))
    b.correct = shuffled.findIndex((o) => o.ok)
  } else if (b.type === 'tv_match' && Array.isArray(b.left) && Array.isArray(b.right)) {
    const pairs = b.left.map((l, i) => [l, b.right[b.map?.[i] ?? i] || ''])
    const order = rng.shuffle(pairs.map((_, i) => i))
    b.left = pairs.map((p) => p[0])
    b.right = order.map((idx) => pairs[idx][1])
    b.map = pairs.map((_, i) => order.indexOf(i))
  } else if (b.type === 'tv_cloze' && Array.isArray(b.items) && b.items.length > 1) {
    const labels = ['a)', 'b)', 'c)', 'd)', 'e)']
    b.items = rng.shuffle(b.items).map((it, i) => ({ ...it, label: labels[i] || `${i + 1})` }))
  }
  return b
}

// 1. Tạo Phiếu Mã đề A & Mã đề B (2 trang liên tiếp chống chép bài)
export function buildABVariants(sheet, activePage) {
  const lesson = lessonByNo(sheet.meta.lessonNo)
  const srcBlocks = activePage?.blocks || sheet.pages[0]?.blocks || []
  const evals = srcBlocks.filter((b) => ['selfeval', 'praise', 'footer'].includes(b.type))
  const pageA = createPage(
    'Trang 1 – Mã đề A',
    JSON.parse(JSON.stringify(srcBlocks)).map((b) => ({ ...b, id: uid() })),
    {
      showHeader: true,
      canvasItems: JSON.parse(JSON.stringify(activePage?.canvasItems || [])).map((c) => ({ ...c, id: uid() })),
    },
  )

  const seedB = ((Number(sheet.meta.seed) || 7) + 53) % 9973
  const freshB = generateTv3Blocks(lesson.no, sheet.meta.goal || 'tonghop', seedB)
  const blocksB = [
    ...freshB.map((b, i) => createVariantBlock(b, seedB + i * 31)),
    ...evals.map((e) => ({ ...JSON.parse(JSON.stringify(e)), id: uid() })),
  ]
  const pageB = createPage('Trang 2 – Mã đề B (Trộn câu hỏi chống chép bài)', blocksB, {
    showHeader: true,
    canvasItems: JSON.parse(JSON.stringify(activePage?.canvasItems || [])).map((c) => ({ ...c, id: uid() })),
  })
  return [pageA, pageB]
}

// 2. Xuất bộ 3 mức độ phân hóa 1-Click (Hỗ trợ / Chuẩn SGK / Mở rộng – Nâng cao)
export function buildThreeLevelDifferentiation(sheet, activePage) {
  const srcBlocks = activePage?.blocks || sheet.pages[0]?.blocks || []
  const evals = srcBlocks.filter((b) => ['selfeval', 'praise', 'footer'].includes(b.type))
  const exercises = srcBlocks.filter((b) => !['selfeval', 'praise', 'footer'].includes(b.type))

  // Mức 1: Hỗ trợ — giảm bớt 1 bài, giữ gợi ý chi tiết
  const basicBlocks = [
    ...exercises.slice(0, Math.max(2, exercises.length - 1)).map((b) => ({ ...JSON.parse(JSON.stringify(b)), id: uid() })),
    ...evals.map((e) => ({ ...JSON.parse(JSON.stringify(e)), id: uid() })),
  ]

  // Mức 2: Chuẩn SGK
  const stdBlocks = srcBlocks.map((b) => ({ ...JSON.parse(JSON.stringify(b)), id: uid() }))

  // Mức 3: Mở rộng / Nâng cao — thêm Trò chơi Giải ô chữ Tiếng Việt
  const challenge = newTv3BlockOfType('tv_crossword', sheet.meta)
  const advBlocks = [
    ...exercises.map((b, i) => createVariantBlock(b, 411 + i * 29)),
    ...(challenge ? [challenge] : []),
    ...evals.map((e) => ({ ...JSON.parse(JSON.stringify(e)), id: uid() })),
  ]

  return [
    createPage('Trang 1 – Mức 1: Hỗ trợ (Cơ bản)', basicBlocks, { showHeader: true }),
    createPage('Trang 2 – Mức 2: Chuẩn SGK Tiếng Việt 3', stdBlocks, { showHeader: true }),
    createPage('Trang 3 – Mức 3: Mở rộng & Phát triển năng lực', advBlocks, { showHeader: true }),
  ]
}
