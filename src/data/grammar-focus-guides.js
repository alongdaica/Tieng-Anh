/* ==========================================================================
 * Grammar Focus Cheat-Sheets — Units 1–10 (Plain Everyday Vietnamese Edition)
 * Written like a friend explaining in 5 seconds — NO intimidating jargon:
 * - situation: mini real-life scene you can picture instantly
 * - hook: 1-line "tưởng tượng / dịch trong đầu" memory trick
 * - decide: "Thấy X → chọn Y" quick decision rules for quizzes
 * - formulas: tiny ready-to-copy sentence frames (==kw== highlighted)
 * - keywords: everyday signal chips
 * - trap: 1 common mistake (bad vs good)
 * - examples: English sentence (==kw==) + natural Vietnamese meaning
 * ========================================================================== */

export const GRAMMAR_FOCUS_GUIDES = {
  1: {
    hook: 'Chỉ cần hỏi 1 câu: <strong>Câu này có nói rõ NGÀY/NĂM không?</strong><br>Không nói rõ → dùng <code>have/has + V3</code>. Có nói rõ (hôm qua, năm ngoái...) → dùng <code>quá khứ (V2)</code>.',
    situation: '💬 Bạn rủ bạn mới đi ăn vịt quay Bắc Kinh: <em>“Mày ăn thử món này chưa?”</em> — Bạn không hỏi nó ăn hôm nào, chỉ hỏi <strong>đã từng ăn hay chưa thôi!</strong>',
    formulas: [
      { label: 'Chuyện chưa rõ ngày giờ', pattern: '==have / has== + hành động đã làm (V3)', note: 'Ví dụ: eat → eaten · go → been/gone · try → tried' },
      { label: 'Chuyện có ngày giờ rõ ràng', pattern: 'hành động quá khứ (==V2==)', note: 'Ví dụ: go → went · see → saw · buy → bought' },
    ],
    keywords: [
      { group: 'Thấy mấy từ này → dùng have / has', tone: 'green', items: [{ kw: 'ever', hint: 'đã từng?' }, { kw: 'yet', hint: 'chưa? (cuối câu)' }, { kw: 'already', hint: 'làm rồi' }, { kw: 'never', hint: 'chưa bao giờ' }] },
      { group: 'Thấy mấy từ này → dùng quá khứ V2', tone: 'amber', items: [{ kw: 'yesterday', hint: 'hôm qua' }, { kw: 'last year', hint: 'năm ngoái' }, { kw: 'in 2022', hint: 'có năm rõ' }, { kw: 'ago', hint: 'cách đây' }] },
    ],
    trap: {
      bad: 'I ==have visited== Tokyo ==last year==.',
      good: 'I ==visited== Tokyo ==last year==.',
      why: 'Đã nói rõ "năm ngoái" (last year) thì bỏ chữ "have", dùng V2 cho gọn!',
    },
    examples: [
      { en: 'Have you ==ever== tried Beijing duck? — No, I haven’t tried it ==yet==.', vi: 'Bạn từng ăn vịt quay Bắc Kinh chưa? — Chưa, mình chưa ăn.' },
      { en: 'I have ==already== climbed Mt. Fuji, and I ==went== to Tokyo ==last year==.', vi: 'Mình leo núi Phú Sĩ rồi (không nói ngày). Còn đi Tokyo thì hồi năm ngoái (có ngày rõ).' },
      { en: 'She has ==never== been to Paris ==before==.', vi: 'Trước giờ cô ấy chưa từng tới Paris.' },
    ],
  },

  2: {
    hook: '<strong>for</strong> = đếm xem <em>ĐƯỢC BAO LÂU rồi</em> (2 tiếng, 3 năm).<br><strong>since</strong> = chỉ vào <em>MỐC BẮT ĐẦU</em> (từ 6:30, từ năm 2020).<br><strong>would rather</strong> = <em>“thà / thích ... hơn”</em> (nói thẳng động từ, đừng thêm <code>to</code>).',
    situation: '💬 Bạn đứng chờ phim ở rạp: nhìn đồng hồ thấy <strong>đợi 20 phút rồi</strong> → <code>for 20 minutes</code>; nhớ lại <strong>đứng từ 6:30</strong> → <code>since 6:30</code>.',
    formulas: [
      { label: 'Trả lời "Được bao lâu?"', pattern: '==for== + con số / khoảng thời gian', note: 'for 20 minutes · for 3 days · for 5 years' },
      { label: 'Trả lời "Từ khi nào?"', pattern: '==since== + giờ / thứ / năm bắt đầu', note: 'since 6:30 · since Monday · since 2020' },
      { label: 'Nói "Mình thích làm X hơn"', pattern: 'I’d ==rather== + ==hành động gốc==', note: 'Ví dụ: I’d rather stay home (KHÔNG nói "to stay")' },
    ],
    keywords: [
      { group: 'Có con số đếm (2, 5, 20...)', tone: 'blue', items: [{ kw: 'for', hint: '2 hours / 3 weeks / a long time' }] },
      { group: 'Là mốc trên lịch / đồng hồ', tone: 'green', items: [{ kw: 'since', hint: '2020 / 6:30 / yesterday' }] },
      { group: 'Nói sở thích', tone: 'amber', items: [{ kw: 'would rather + V', hint: 'không có "to"' }, { kw: 'would like + to V', hint: 'muốn (lịch sự)' }] },
    ],
    trap: {
      bad: 'I’d rather ==to watch== a comedy.',
      good: 'I’d rather ==watch== a comedy.',
      why: 'Thấy "rather" thì bỏ thẳng chữ "to" đi!',
    },
    examples: [
      { en: 'I have waited here ==for== twenty minutes / ==since== 6:30.', vi: 'Mình đợi ở đây được 20 phút rồi / từ lúc 6:30 rồi.' },
      { en: '==Would you rather== stream a movie at home or go to the theater?', vi: 'Bạn thích coi phim ở nhà hay ra rạp hơn?' },
      { en: 'I’d ==rather not== watch a violent action film.', vi: 'Mình không thích xem phim hành động bạo lực đâu.' },
    ],
  },

  3: {
    hook: '<strong>will</strong> = <em>“ok để mình làm liền cho!”</em> (quyết định ngay lúc nói).<br><strong>If ..., will ...</strong> = <em>“Nếu chuyện này xảy ra, thì mình sẽ...”</em>',
    situation: '💬 Khách gọi xuống quầy lễ tân: <em>“Phòng hết khăn!”</em> → Lễ tân nói ngay: <em>“Tôi sẽ mang lên liền!”</em> (<code>I’ll bring it right away</code>).',
    formulas: [
      { label: 'Hứa / Giúp liền tại chỗ', pattern: 'I==’ll== (will) + ==hành động gốc==', note: 'Từ chối / Không làm: won’t (= will not)' },
      { label: 'Câu "Nếu ... thì ..."', pattern: '==If== + (hiện tại thường), ... ==will== + hành động', note: 'Đặt câu: vế có If đừng nhét chữ "will" vào!' },
    ],
    keywords: [
      { group: 'Thấy dấu hiệu hứa / giúp liền', tone: 'blue', items: [{ kw: 'I’ll', hint: 'để tôi làm cho' }, { kw: 'right away', hint: 'ngay bây giờ' }, { kw: 'won’t', hint: 'sẽ không' }] },
      { group: 'Công thức "Nếu... thì..."', tone: 'green', items: [{ kw: 'Vế If', hint: 'KHÔNG có will' }, { kw: 'Vế còn lại', hint: 'DÙNG will' }] },
    ],
    trap: {
      bad: 'If the room ==will not== have Wi-Fi, we won’t stay.',
      good: 'If the room ==doesn’t== have Wi-Fi, we ==won’t== stay.',
      why: 'Mẹo nhớ cực dễ: 1 câu If loại 1 chỉ có ĐÚNG 1 chữ "will" — và nó nằm ở vế KHÔNG có If!',
    },
    examples: [
      { en: 'I==’ll== check your reservation ==right away==, sir.', vi: 'Để tôi kiểm tra đặt phòng của anh ngay lập tức ạ.' },
      { en: '==If== you ==book== early, you ==will get== free breakfast.', vi: 'Nếu bạn đặt sớm, bạn sẽ được ăn sáng miễn phí.' },
      { en: '==If== the room ==doesn’t have== Wi-Fi, we ==won’t stay== there.', vi: 'Nếu phòng không có Wi-Fi, tụi mình sẽ không ở đâu.' },
    ],
  },

  4: {
    hook: 'Cảnh phim quá khứ: việc <strong>ĐANG làm dở</strong> (<code>was/were + V-ing</code>) thì bỗng có việc khác <strong>ĐỤNG VÔ ngang</strong> (<code>V2</code>).<br>Còn <code>turn it on / fill it up</code>: cứ thấy <code>it / them</code> thì <strong>nhét nó vào GIỮA</strong>!',
    situation: '💬 Kể lại vụ va quẹt xe: <em>“Tui đang lái xe ngon lành (việc dài) thì tự nhiên xe kia quẹt cái rầm (việc chen ngang)!”</em>',
    formulas: [
      { label: 'Việc đang làm dở + việc chen ngang', pattern: '==was/were + V-ing== ... ==when== ... ==V2==', note: 'Đang diễn ra = was/were + ing · Bỗng nhiên = V2' },
      { label: 'Bật / đổ đầy thứ gì đó', pattern: 'turn ==it== on ✓ · fill ==it== up ✓', note: 'Nếu nói tên thật (the lights) thì để giữa hay cuối đều được!' },
    ],
    keywords: [
      { group: 'Việc đang diễn ra dài', tone: 'blue', items: [{ kw: 'was / were + V-ing', hint: 'đang làm...' }, { kw: 'while', hint: 'trong lúc đang' }] },
      { group: 'Việc xen ngang nhanh', tone: 'amber', items: [{ kw: 'when + V2', hint: 'thì bỗng nhiên...' }] },
      { group: 'Bắt buộc kẹp vào giữa', tone: 'rose', items: [{ kw: 'turn it on', hint: 'bật nó lên' }, { kw: 'fill it up', hint: 'đổ đầy nó' }] },
    ],
    trap: {
      bad: 'Please turn ==on it==.',
      good: 'Please turn ==it on==.',
      why: 'Chữ "it" (nó) hoặc "them" (chúng) luôn phải đứng GIỮA 2 từ, không được bỏ ra cuối!',
    },
    examples: [
      { en: 'I ==was driving== to work ==when== another car ==hit== my bumper.', vi: 'Mình đang lái xe đi làm thì xe khác đụng vào cản xe.' },
      { en: 'Please fill ==it== up.', vi: 'Làm ơn đổ đầy bình (nó) giúp nhé.' },
      { en: 'Don’t forget to ==turn your headlights on== at dusk.', vi: 'Đừng quên bật đèn pha lúc trời tối nhé.' },
    ],
  },

  5: {
    hook: 'Hỏi bản thân: <strong>“Cái này đếm 1 cái, 2 cái được không?”</strong><br>Đếm được (lược, dao cạo) → <code>many</code>. Không đếm được (dầu gội, nước) → <code>much</code>. Bí quá → <code>a lot of</code> dùng được cho tất cả!',
    situation: '💬 Mở tủ phòng tắm kiểm đồ: thấy bàn chải thì đếm được (<em>1, 2, 3 cái</em> → <code>many</code>), còn dầu gội trong chai lỏng lẻo không đếm được (→ <code>much</code>).',
    formulas: [
      { label: 'Chọn much / many / a lot of', pattern: '==many== (đếm được) · ==much== (không đếm) · ==a lot of== (cả 2)', note: 'many / much thường dùng trong câu "không có" hoặc câu hỏi' },
      { label: 'Nói "ai đó / cái gì đó / không ai"', pattern: '==some-== (có) · ==any-== (không / hỏi) · ==no-== (chẳng có ai)', note: 'Nhớ: đi sau luôn là "is / has" (coi như 1 người thôi)' },
    ],
    keywords: [
      { group: 'Đếm 1, 2, 3 được', tone: 'blue', items: [{ kw: 'many', hint: 'toothbrushes, combs' }] },
      { group: 'Chất lỏng / không đếm', tone: 'amber', items: [{ kw: 'much', hint: 'shampoo, water, soap' }] },
      { group: 'Dùng cho mọi câu', tone: 'green', items: [{ kw: 'a lot of', hint: 'rất nhiều (an toàn nhất!)' }] },
      { group: 'Ai đó / không ai', tone: 'rose', items: [{ kw: 'no one is', hint: 'tự có nghĩa KHÔNG rồi' }] },
    ],
    trap: {
      bad: 'No one ==aren’t== waiting. / There aren’t ==much== combs.',
      good: 'No one ==is== waiting. / There aren’t ==many== combs.',
      why: '"No one" đi với "is" (đừng thêm "not" lần nữa). Lược đếm được → dùng "many"!',
    },
    examples: [
      { en: 'We don’t have ==much== shampoo, and there aren’t ==many== toothbrushes.', vi: 'Tụi mình không còn nhiều dầu gội, cũng không còn nhiều bàn chải.' },
      { en: 'Is there ==anyone== free for a haircut at 3:00?', vi: 'Lúc 3 giờ có ai rảnh để cắt tóc không?' },
      { en: '==No one is== waiting right now.', vi: 'Bây giờ không có ai đang chờ cả.' },
    ],
  },

  6: {
    hook: '<strong>used to</strong> = dịch thẳng là <em>“Hồi xưa từng...”</em> (còn giờ hết rồi!).<br><strong>Isn’t / Don’t ...?</strong> = câu hỏi kiểu <em>“Ủa, ngon quá phải không?”</em> (nói cho tự nhiên, muốn người kia gật đầu).',
    situation: '💬 Cầm ly trà xanh kể chuyện: <em>“Hồi xưa ngày nào tui cũng nốc nước ngọt, giờ bỏ rồi!”</em> → <code>I used to drink soda</code>.',
    formulas: [
      { label: 'Kể thói quen hồi xưa', pattern: '==used to== + hành động gốc', note: 'Nghĩa là: trước đây hay làm, bây giờ không còn' },
      { label: 'Hồi xưa KHÔNG / Hỏi có từng?', pattern: '==didn’t use to== + V · ==Did== you ==use to== + V?', note: 'Thấy có "did / didn’t" thì bỏ chữ "d" ở cuối "used"!' },
      { label: 'Hỏi xác nhận / ngạc nhiên', pattern: '==Isn’t== this pho good? / ==Don’t== you like it?', note: 'Nghĩa là: "Chẳng phải... sao?"' },
    ],
    keywords: [
      { group: 'Có chữ "d"', tone: 'blue', items: [{ kw: 'used to', hint: 'chỉ dùng khi kể bình thường' }] },
      { group: 'Bỏ chữ "d"', tone: 'amber', items: [{ kw: 'didn’t use to', hint: 'vì đã có didn’t' }, { kw: 'Did ... use to', hint: 'vì đã có Did' }] },
      { group: 'Hỏi ngạc nhiên', tone: 'green', items: [{ kw: 'Isn’t / Don’t...?', hint: 'Phải không? / Ủa không à?' }] },
    ],
    trap: {
      bad: 'She didn’t ==used to== eat vegetables.',
      good: 'She didn’t ==use to== eat vegetables.',
      why: 'Trong câu đã có "didn’t" thì chữ "used" phải cởi bỏ chữ "d" → "use to".',
    },
    examples: [
      { en: 'I ==used to== drink soda every day, but now I drink green tea.', vi: 'Hồi xưa ngày nào mình cũng uống nước ngọt, nhưng giờ chuyển qua trà xanh rồi.' },
      { en: 'She ==didn’t use to== eat vegetables when she was a child.', vi: 'Hồi nhỏ cô ấy từng không chịu ăn rau.' },
      { en: '==Isn’t== this pho delicious? — Yes, it is!', vi: 'Tô phở này ngon quá đúng không? — Đúng rồi!' },
    ],
  },

  7: {
    hook: 'Cần nhớ 2 kiểu ghép động từ:<br>• <strong>Thích / Né / Sau giới từ (in, of, about)</strong> → thêm <code>-ing</code>.<br>• <strong>Quyết định / Hy vọng / Tính làm</strong> (hướng tới tương lai) → thêm <code>to</code>.',
    situation: '💬 Nhìn chữ đứng ngay trước chỗ trống: thấy <code>enjoy</code> hay <code>about / in / of</code> → tự động điền <code>V-ing</code> liền tay!',
    formulas: [
      { label: 'Đi với đuôi -ing', pattern: 'enjoy / avoid / suggest / feel like + ==V-ing==', note: 'Thích · né · gợi ý · đang thèm làm' },
      { label: 'Đi với "to"', pattern: 'decide / hope / plan / expect + ==to V==', note: 'Những việc sắp tính làm sắp tới' },
      { label: 'Mẹo ăn điểm tuyệt đối', pattern: 'in / on / of / about / at + ==V-ing==', note: '100% cứ sau mấy từ ngắn này là dùng V-ing!' },
    ],
    keywords: [
      { group: 'Cứ thấy là + V-ing', tone: 'green', items: [{ kw: 'enjoy', hint: 'thích' }, { kw: 'avoid', hint: 'tránh' }, { kw: 'suggest', hint: 'gợi ý' }, { kw: 'feel like', hint: 'muốn' }] },
      { group: 'Cứ thấy là + to V', tone: 'blue', items: [{ kw: 'decide', hint: 'quyết định' }, { kw: 'hope', hint: 'hy vọng' }, { kw: 'plan', hint: 'dự định' }, { kw: 'expect', hint: 'mong chờ' }] },
      { group: 'Sau giới từ → V-ing', tone: 'amber', items: [{ kw: 'interested in', hint: 'thích' }, { kw: 'tired of', hint: 'chán' }, { kw: 'excited about', hint: 'hào hứng' }] },
    ],
    trap: {
      bad: 'I am excited about ==to start== / She avoids ==to argue==.',
      good: 'I am excited about ==starting== / She avoids ==arguing==.',
      why: 'Có "about" (giới từ) hoặc "avoid" → bắt buộc thêm đuôi "-ing"!',
    },
    examples: [
      { en: 'She ==enjoys meeting== new people and ==avoids arguing==.', vi: 'Cô ấy thích gặp người mới và tránh cãi vã.' },
      { en: 'He ==decided to join== a speaking club.', vi: 'Anh ấy quyết định tham gia câu lạc bộ nói tiếng Anh.' },
      { en: 'I am ==excited about starting== my new course.', vi: 'Mình hào hứng lắm khi sắp bắt đầu khóa học mới.' },
    ],
  },

  8: {
    hook: 'Thay vì nói “Ông A vẽ bức tranh”, ta đổi ngược lại: <strong>“Bức tranh ĐƯỢC vẽ bởi ông A”</strong>.<br>Muốn có chữ <em>“được / bị”</em> → chỉ cần nhớ: <code>be + V3</code>.',
    situation: '💬 Đi bảo tàng xem tranh Mona Lisa: chẳng ai quan tâm Leonardo trước, mắt mình nhìn <strong>bức tranh trước</strong> → <em>“Bức tranh này ĐƯỢC vẽ năm nào?”</em>',
    formulas: [
      { label: 'Chuyện bây giờ ("được làm bằng...")', pattern: 'Vật + ==is / are== + ==V3/ed==', note: '1 cái → is · nhiều cái → are' },
      { label: 'Chuyện hồi xưa ("được vẽ / được xây")', pattern: 'Vật + ==was / were== + ==V3/ed== (+ ==by== ai)', note: '1 cái → was · nhiều cái → were' },
    ],
    keywords: [
      { group: 'Hiện tại (sự thật)', tone: 'blue', items: [{ kw: 'is / are', hint: 'được (hiện tại)' }, { kw: 'made of', hint: 'làm bằng gì' }] },
      { group: 'Quá khứ (lịch sử)', tone: 'green', items: [{ kw: 'was / were', hint: 'được (hồi xưa)' }, { kw: 'by ...', hint: 'bởi ai' }] },
    ],
    trap: {
      bad: 'The Mona Lisa ==painted== by Leonardo da Vinci.',
      good: 'The Mona Lisa ==was painted== by Leonardo da Vinci.',
      why: 'Bức tranh đâu có tay để tự vẽ! Thiếu chữ "was" là sai nghĩa hoàn toàn.',
    },
    examples: [
      { en: 'The Mona Lisa ==was painted by== Leonardo da Vinci.', vi: 'Bức Mona Lisa được vẽ bởi Leonardo da Vinci.' },
      { en: 'These bowls ==are made of== ceramic.', vi: 'Mấy cái chén này được làm bằng gốm.' },
      { en: 'When ==was== this museum ==built==?', vi: 'Bảo tàng này được xây khi nào vậy?' },
    ],
  },

  9: {
    hook: 'Thấy chữ tiếng Việt <strong>“ĐỂ làm gì”</strong> → dùng <code>to + V</code> (đừng dùng <code>for</code>!).<br>Còn muốn nói <strong>“ngang bằng / không bằng”</strong> → kẹp tính từ vào giữa <code>as ... as</code>.',
    situation: '💬 Bạn chỉ bạn dùng app: <em>“Tui dùng app này <strong>ĐỂ luyện</strong> tiếng Anh”</em> → <code>to practice English</code>. Khoe laptop: <em>“Nó nhanh <strong>NGANG HỆT</strong> máy bàn!”</em> → <code>just as fast as</code>.',
    formulas: [
      { label: 'Nói "Để làm gì"', pattern: 'hành động + ==to + V gốc==', note: 'Ví dụ: to learn, to save money, to back up files' },
      { label: 'So sánh "Bằng / Không bằng"', pattern: '(độ lệch) ==as== + từ miêu tả + ==as==', note: 'Từ miêu tả giữ nguyên (fast, good — không thêm -er!)' },
    ],
    keywords: [
      { group: 'Nói mục đích', tone: 'green', items: [{ kw: 'to + V', hint: 'để làm gì' }, { kw: 'in order to', hint: 'cũng nghĩa là để' }] },
      { group: 'Đo độ giống nhau', tone: 'blue', items: [{ kw: 'just as ... as', hint: 'bằng hệt 100%' }, { kw: 'almost as ... as', hint: 'suýt bằng ~90%' }, { kw: 'not nearly as ... as', hint: 'kém xa!' }] },
    ],
    trap: {
      bad: 'I use apps ==for practice== English.',
      good: 'I use apps ==to practice== English.',
      why: 'Người Việt hay dịch "for" = "để" — nhưng đứng trước hành động (practice) phải là "to"!',
    },
    examples: [
      { en: 'Click the cloud icon ==to back up== your files.', vi: 'Bấm biểu tượng đám mây để sao lưu tệp.' },
      { en: 'This laptop is ==just as fast as== my desktop.', vi: 'Laptop này chạy nhanh ngang hệt máy tính bàn.' },
      { en: 'My old phone is ==not nearly as good as== the new one.', vi: 'Điện thoại cũ không hề tốt bằng cái mới.' },
    ],
  },

  10: {
    hook: '<strong>If loại 2</strong> = ngồi <em>“giả sử / mơ mộng”</em> chuyện <strong>chưa có thật lúc này</strong> (<em>“Nếu tui nhặt được cục tiền...”</em>) → vế If dùng <code>V2 / were</code>, vế sau dùng <code>would + V</code>.<br>Còn <strong>mine / yours / hers</strong> = tự đứng 1 mình, KHÔNG kèm đồ vật phía sau!',
    situation: '💬 Nhìn thấy người rơi ví trên đường: <em>“Nếu là bạn, tui sẽ trả lại ngay!”</em> → <code>If I were you, I would return it!</code>',
    formulas: [
      { label: 'Câu giả sử không có thật', pattern: '==If== + S + ==V2 / were==, S + ==would== + V gốc', note: 'Thói quen người bản xứ: nói "If I were you" (không dùng was)' },
      { label: 'Từ chỉ "Của mình / Của cô ấy"', pattern: '==mine / yours / his / hers / ours / theirs==', note: 'Bằng nghĩa "my + đồ vật", nên ĐỪNG viết thêm tên đồ vật nữa!' },
    ],
    keywords: [
      { group: 'Giả sử / Tưởng tượng', tone: 'blue', items: [{ kw: 'If I were you', hint: 'Nếu mình là bạn' }, { kw: 'would + V', hint: 'sẽ (tưởng tượng)' }, { kw: 'could + V', hint: 'có thể sẽ' }] },
      { group: 'Sở hữu đứng một mình', tone: 'green', items: [{ kw: 'mine', hint: 'của mình' }, { kw: 'hers / his', hint: 'của cô/anh ấy' }, { kw: 'theirs', hint: 'của họ' }] },
    ],
    trap: {
      bad: 'This is ==hers phone==. / If I ==will find== a wallet...',
      good: 'This phone is ==hers==. / If I ==found== a wallet...',
      why: 'Đừng gắn tên đồ vật sau "hers"! Và câu tưởng tượng dùng V2 (found), không dùng will.',
    },
    examples: [
      { en: 'What ==would== you do ==if== a cashier ==gave== you too much change?', vi: 'Bạn sẽ làm gì nếu thu ngân thối dư quá nhiều tiền?' },
      { en: '==If I were== you, I ==would tell== the manager.', vi: 'Nếu mình là bạn, mình sẽ nói với quản lý.' },
      { en: 'Whose phone is this? — It is ==hers==, not ==mine==.', vi: 'Điện thoại này của ai? — Của cô ấy đó, không phải của mình đâu.' },
    ],
  },
};
