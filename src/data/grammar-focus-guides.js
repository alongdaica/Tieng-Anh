/* ==========================================================================
 * Grammar Focus Cheat-Sheets — Units 1–10
 * Designed to be understood in 1 glance:
 * - hook: mental picture / 1-line memory trick
 * - formulas: compact pattern cards (==kw== renders as highlighted keyword)
 * - keywords: color-coded signal chips
 * - trap: most common mistake (bad vs good)
 * - examples: English sentences with ==kw== highlight + Vietnamese meaning
 * ========================================================================== */

export const GRAMMAR_FOCUS_GUIDES = {
  1: {
    hook: 'Nghĩ ngay tới chiếc <strong>check-list trải nghiệm đời mình</strong> — chỉ cần biết <em>đã từng hay chưa</em>, không cần nói rõ ngày giờ.',
    formulas: [
      { label: 'Công thức gốc', pattern: 'S + ==have / has== + ==V3/ed==', note: 'I/You/We/They → have · He/She/It → has' },
      { label: 'Có ngày cụ thể', pattern: 'Simple Past (==V2/ed==)', note: 'Gặp yesterday, last year, in 2022 → chia quá khứ đơn!' },
    ],
    keywords: [
      { group: 'Trải nghiệm', tone: 'blue', items: [{ kw: 'ever', hint: 'đã từng (?)' }, { kw: 'never', hint: 'chưa bao giờ (-)' }, { kw: 'before', hint: 'trước đây (cuối câu)' }] },
      { group: 'Tiến độ', tone: 'green', items: [{ kw: 'already', hint: 'rồi (+)' }, { kw: 'yet', hint: 'chưa (- / ? cuối câu)' }] },
      { group: 'Quá khứ đơn', tone: 'amber', items: [{ kw: 'yesterday', hint: 'hôm qua' }, { kw: 'last year', hint: 'năm ngoái' }, { kw: 'in 2022', hint: 'mốc rõ' }] },
    ],
    trap: {
      bad: 'I ==have gone== to Tokyo ==last year==.',
      good: 'I ==went== to Tokyo ==last year==.',
      why: 'Có mốc thời gian rõ → bỏ have, dùng V2!',
    },
    examples: [
      { en: 'Have you ==ever== tried Beijing duck? — No, I haven’t tried it ==yet==.', vi: 'Bạn đã từng thử vịt quay Bắc Kinh chưa? — Chưa, mình vẫn chưa thử.' },
      { en: 'I have ==already== climbed Mt. Fuji, and I ==went== to Tokyo ==last year==.', vi: 'Mình đã leo núi Phú Sĩ rồi, và mình đi Tokyo hồi năm ngoái.' },
      { en: 'She has ==never== been to Paris ==before==.', vi: 'Trước đây cô ấy chưa bao giờ tới Paris.' },
    ],
  },

  2: {
    hook: 'Nhớ nhanh bằng hình ảnh: <strong>for</strong> = chiếc <em>đồng hồ bấm giờ</em> (đếm bao lâu) · <strong>since</strong> = <em>ghim trên lịch</em> (bắt đầu khi nào).',
    formulas: [
      { label: 'Khoảng thời gian', pattern: '==for== + số lượng / độ dài', note: 'for 2 hours, for 5 years, for a long time' },
      { label: 'Mốc bắt đầu', pattern: '==since== + điểm thời gian', note: 'since 2020, since 6:30, since Monday' },
      { label: 'Chọn sở thích', pattern: '==would rather== + ==V nguyên mẫu== (... ==than== ...)', note: 'Thà làm A hơn làm B · Viết tắt: I’d rather' },
    ],
    keywords: [
      { group: 'Độ dài (bao lâu?)', tone: 'blue', items: [{ kw: 'for', hint: '2 hours / 3 days / years' }] },
      { group: 'Mốc (từ khi nào?)', tone: 'green', items: [{ kw: 'since', hint: '2020 / 6:30 / yesterday' }] },
      { group: 'So thích', tone: 'amber', items: [{ kw: 'would rather', hint: '+ V (không "to"!)' }, { kw: 'would like', hint: '+ to-V (muốn lịch sự)' }] },
    ],
    trap: {
      bad: 'I’d rather ==to watch== a comedy.',
      good: 'I’d rather ==watch== a comedy.',
      why: 'Sau "would rather" là V nguyên mẫu — KHÔNG có "to"!',
    },
    examples: [
      { en: 'I have waited here ==for== twenty minutes / ==since== 6:30.', vi: 'Mình đã đợi ở đây được 20 phút / từ lúc 6:30.' },
      { en: '==Would you rather== stream a movie at home or go to the theater?', vi: 'Bạn thích xem phim ở nhà hay ra rạp hơn?' },
      { en: 'To tell you the truth, I’d ==rather not== watch a violent action film.', vi: 'Nói thật là mình không thích xem phim hành động bạo lực.' },
    ],
  },

  3: {
    hook: '<strong>will</strong> = <em>phản xạ hứa ngay tại chỗ</em> (như lễ tân khách sạn gật đầu liền). <strong>If loại 1</strong> = <em>nếu A xảy ra thật thì B sẽ xảy ra</em>.',
    formulas: [
      { label: 'Quyết định / Lời hứa', pattern: 'S + ==will / ’ll== + ==V nguyên mẫu==', note: 'Phủ định: will not = won’t' },
      { label: 'Điều kiện loại 1 (có thật)', pattern: '==If== + S + ==V (hiện tại)==, S + ==will== + V', note: 'Đảo vế cũng được: S will V if S V(s/es)' },
    ],
    keywords: [
      { group: 'Khi dùng will', tone: 'blue', items: [{ kw: 'right away', hint: 'ngay lập tức' }, { kw: 'promise', hint: 'hứa' }, { kw: 'won’t', hint: 'phủ định' }] },
      { group: 'Mẹo nhớ If 1', tone: 'green', items: [{ kw: 'If + hiện tại', hint: 'cấm có will!' }, { kw: 'vế sau: will', hint: 'kết quả tương lai' }] },
    ],
    trap: {
      bad: 'If the room ==will not== have Wi-Fi, we won’t stay.',
      good: 'If the room ==doesn’t== have Wi-Fi, we ==won’t== stay.',
      why: 'Ngay sau "If" luôn chia Hiện tại đơn — tuyệt đối không nhét "will"!',
    },
    examples: [
      { en: 'I==’ll== check your reservation ==right away==, sir.', vi: 'Tôi sẽ kiểm tra đặt phòng của ông ngay lập tức ạ.' },
      { en: '==If== you ==book== early, you ==will get== a free breakfast buffet.', vi: 'Nếu bạn đặt sớm, bạn sẽ được buffet sáng miễn phí.' },
      { en: '==If== the room ==doesn’t have== Wi-Fi, we ==won’t stay== there.', vi: 'Nếu phòng không có Wi-Fi, tụi mình sẽ không ở đó.' },
    ],
  },

  4: {
    hook: 'Quá khứ đang chạy như <strong>cuộn phim</strong> (<code>was/were + V-ing</code>) thì có sự cố <strong>cắt ngang đột ngột</strong> (<code>V2/ed</code>). Cụm động từ gặp <code>it/them</code> → <strong>kẹp vào giữa</strong>!',
    formulas: [
      { label: 'Cắt ngang trong quá khứ', pattern: '==was / were + V-ing==  +  ==when==  +  ==V2/ed==', note: 'Đang diễn ra (dài) bị chen ngang (ngắn)' },
      { label: 'Cụm động từ tách được', pattern: 'turn ==it== on  ✓  |  turn ==the lights== on  ✓  |  turn on ==the lights==  ✓', note: 'Đại từ (it / them) bắt buộc đứng GIỮA!' },
    ],
    keywords: [
      { group: 'Hành động dài', tone: 'blue', items: [{ kw: 'was / were + V-ing', hint: 'đang xảy ra' }, { kw: 'while', hint: 'trong khi' }] },
      { group: 'Hành động xen vào', tone: 'amber', items: [{ kw: 'when + V2/ed', hint: 'bỗng nhiên' }] },
      { group: 'Luôn kẹp giữa', tone: 'rose', items: [{ kw: 'it / them', hint: 'turn it on, fill it up' }] },
    ],
    trap: {
      bad: 'Don’t forget to turn ==on it==.',
      good: 'Don’t forget to turn ==it on==.',
      why: 'it / them không bao giờ được đứng cuối cụm động từ tách được!',
    },
    examples: [
      { en: 'I ==was driving== to work ==when== another car ==hit== my bumper.', vi: 'Tôi đang lái xe đi làm thì một xe khác đụng trúng cản xe.' },
      { en: 'Please fill ==the tank== up / fill up ==the tank== / fill ==it== up.', vi: 'Làm ơn đổ đầy bình xăng nhé.' },
      { en: 'Don’t forget to ==turn your headlights on== at dusk.', vi: 'Đừng quên bật đèn pha lúc chập tối.' },
    ],
  },

  5: {
    hook: '<strong>Đếm được 1–2–3 cái</strong> → <code>many</code>. <strong>Chất lỏng / không đếm được</strong> → <code>much</code>. Phân vân? Chọn <code>a lot of</code> là đúng cả hai!',
    formulas: [
      { label: 'Số lượng', pattern: '==many== + N(s/es)  |  ==much== + N không đếm  |  ==a lot of== + cả 2', note: 'many/much hay gặp ở câu (-) và (?)' },
      { label: 'Đại từ bất định', pattern: '==some-== (+)  |  ==any-== (- / ?)  |  ==no-== (nghĩa KHÔNG)', note: 'Động từ đi sau luôn chia SỐ ÍT (is / has / V-s)' },
    ],
    keywords: [
      { group: 'Đếm được', tone: 'blue', items: [{ kw: 'many', hint: 'razors, combs, bottles' }] },
      { group: 'Không đếm', tone: 'amber', items: [{ kw: 'much', hint: 'shampoo, water, money' }] },
      { group: 'Cả hai', tone: 'green', items: [{ kw: 'a lot of', hint: 'dễ dùng nhất!' }, { kw: 'some / any', hint: '(+) / (-, ?)' }] },
      { group: 'Bất định', tone: 'rose', items: [{ kw: 'no one / nothing', hint: 'đi với V khẳng định' }] },
    ],
    trap: {
      bad: 'No one ==aren’t== waiting. / There are ==much== razors.',
      good: 'No one ==is== waiting. / There are ==many== razors.',
      why: '"No one" tự mang nghĩa phủ định & chia số ít; razors đếm được → many!',
    },
    examples: [
      { en: 'We don’t have ==much== shampoo left, and there aren’t ==many== toothbrushes.', vi: 'Chúng ta không còn nhiều dầu gội, và cũng không còn nhiều bàn chải.' },
      { en: 'Is there ==anyone== available for a haircut at 3:00?', vi: 'Lúc 3 giờ có ai rảnh để cắt tóc không?' },
      { en: '==No one is== waiting right now, so I can see you immediately.', vi: 'Hiện không có ai chờ nên mình làm cho bạn ngay được.' },
    ],
  },

  6: {
    hook: '<strong>used to</strong> = <em>"phiên bản ngày xưa của bạn"</em> (giờ hết rồi). Câu hỏi phủ định = <em>giật mình / muốn người kia gật đầu đồng ý</em>.',
    formulas: [
      { label: 'Thói quen cũ (+)', pattern: 'S + ==used to== + ==V nguyên mẫu==', note: 'Ngày xưa từng làm, nay đã bỏ' },
      { label: 'Phủ định / Hỏi', pattern: '==didn’t use to== + V  |  ==Did== S ==use to== + V?', note: 'Đã có "did" rồi → bỏ chữ "d"!' },
      { label: 'Câu hỏi Yes/No phủ định', pattern: '==Isn’t / Aren’t / Don’t== + S ...?', note: 'Diễn tả ngạc nhiên hoặc rủ đồng tình' },
    ],
    keywords: [
      { group: 'Quá khứ từng', tone: 'blue', items: [{ kw: 'used to', hint: 'câu khẳng định (+)' }, { kw: 'use to', hint: 'sau did / didn’t' }] },
      { group: 'Ngạc nhiên / Xác nhận', tone: 'green', items: [{ kw: 'Isn’t...?', hint: 'Chẳng phải... sao?' }, { kw: 'Don’t you...?', hint: 'Bạn không... à?' }] },
    ],
    trap: {
      bad: 'She didn’t ==used to== eat vegetables.',
      good: 'She didn’t ==use to== eat vegetables.',
      why: 'Có trợ động từ "didn’t" rồi thì "used" trả về nguyên mẫu "use"!',
    },
    examples: [
      { en: 'I ==used to== drink soda every day, but now I drink green tea.', vi: 'Ngày xưa mình hay uống nước ngọt mỗi ngày, nhưng giờ mình uống trà xanh.' },
      { en: 'She ==didn’t use to== eat vegetables when she was a child.', vi: 'Hồi nhỏ cô ấy chẳng bao giờ ăn rau.' },
      { en: '==Isn’t== this pho delicious? — Yes, it is!', vi: 'Món phở này ngon quá phải không? — Đúng rồi!' },
    ],
  },

  7: {
    hook: '<strong>Cảm xúc & thói quen</strong> (<code>enjoy, avoid</code>) + <strong>ngay sau giới từ</strong> (<code>in, of, about</code>) → chọn <code>V-ing</code>. <strong>Dự định tương lai</strong> (<code>decide, hope, plan</code>) → chọn <code>to-V</code>.',
    formulas: [
      { label: 'Nhóm + V-ing', pattern: 'enjoy / avoid / suggest / feel like + ==V-ing==', note: 'Thưởng thức · né tránh · gợi ý' },
      { label: 'Nhóm + to-V', pattern: 'decide / hope / plan / expect + ==to-V==', note: 'Quyết định · hy vọng · lên kế hoạch' },
      { label: 'Luật vàng giới từ', pattern: 'in / on / of / about / at + ==V-ing==', note: 'Cứ thấy giới từ → chốt V-ing ngay!' },
    ],
    keywords: [
      { group: 'Luôn + V-ing', tone: 'green', items: [{ kw: 'enjoy', hint: 'thích' }, { kw: 'avoid', hint: 'tránh' }, { kw: 'suggest', hint: 'gợi ý' }, { kw: 'feel like', hint: 'muốn làm' }] },
      { group: 'Luôn + to-V', tone: 'blue', items: [{ kw: 'decide', hint: 'quyết định' }, { kw: 'hope', hint: 'hy vọng' }, { kw: 'plan', hint: 'dự định' }, { kw: 'expect', hint: 'mong đợi' }] },
      { group: 'Giới từ + V-ing', tone: 'amber', items: [{ kw: 'interested in', hint: '+ V-ing' }, { kw: 'tired of', hint: '+ V-ing' }, { kw: 'excited about', hint: '+ V-ing' }] },
    ],
    trap: {
      bad: 'I am excited about ==to start== / She avoids ==to argue==.',
      good: 'I am excited about ==starting== / She avoids ==arguing==.',
      why: 'Sau giới từ (about) và sau "avoid" luôn phải là V-ing!',
    },
    examples: [
      { en: 'She ==enjoys meeting== outgoing people and ==avoids arguing==.', vi: 'Cô ấy thích gặp người hướng ngoại và tránh tranh cãi.' },
      { en: 'He ==decided to join== a public speaking club.', vi: 'Anh ấy quyết định tham gia câu lạc bộ thuyết trình.' },
      { en: 'I am ==excited about starting== my new English course.', vi: 'Mình rất hào hứng khi bắt đầu khóa tiếng Anh mới.' },
    ],
  },

  8: {
    hook: 'Bị động là khi bạn <strong>kéo tác phẩm / đồ vật lên ghế chính</strong> — còn người làm ra thì lùi ra sau chữ <code>by</code> (hoặc lược bỏ luôn).',
    formulas: [
      { label: 'Bị động Hiện tại', pattern: 'S + ==is / are== + ==V3/ed==', note: 'Sự thật, sản phẩm, phong tục (hiện tại)' },
      { label: 'Bị động Quá khứ', pattern: 'S + ==was / were== + ==V3/ed== (+ ==by== người làm)', note: 'Tác phẩm đã được vẽ/xây trong quá khứ' },
    ],
    keywords: [
      { group: 'Trợ động từ be', tone: 'blue', items: [{ kw: 'is / are', hint: 'hiện tại' }, { kw: 'was / were', hint: 'quá khứ' }] },
      { group: 'Dấu hiệu bị động', tone: 'green', items: [{ kw: 'V3/ed', hint: 'bắt buộc!' }, { kw: 'by + tác nhân', hint: 'bởi ai' }, { kw: 'made of', hint: 'làm bằng' }] },
    ],
    trap: {
      bad: 'The Mona Lisa ==painted== by Leonardo da Vinci.',
      good: 'The Mona Lisa ==was painted== by Leonardo da Vinci.',
      why: 'Tranh không tự vẽ được! Phải có "be" (was) trước V3/ed.',
    },
    examples: [
      { en: 'The Mona Lisa ==was painted by== Leonardo da Vinci in the 16th century.', vi: 'Bức Mona Lisa được Leonardo da Vinci vẽ vào thế kỷ 16.' },
      { en: 'These traditional bowls ==are made of== ceramic in Bat Trang village.', vi: 'Những chiếc bát truyền thống này được làm bằng gốm ở làng Bát Tràng.' },
      { en: 'When ==was== this museum ==built==?', vi: 'Bảo tàng này được xây khi nào?' },
    ],
  },

  9: {
    hook: 'Tự hỏi <strong>"Để làm gì?"</strong> → ghép ngay <code>to + V</code>. Muốn đặt 2 món lên <strong>cái cân so sánh</strong> → kẹp tính từ vào giữa <code>as ... as</code>.',
    formulas: [
      { label: 'Chỉ mục đích ("để...")', pattern: 'Hành động + ==to + V== (in order to)', note: 'KHÔNG dùng "for + V"!' },
      { label: 'So sánh ngang bằng', pattern: '(==just / almost==) ==as== + adj/adv + ==as==', note: 'Bằng hệt / suýt bằng' },
      { label: 'So sánh không bằng', pattern: '==not (quite / nearly) as== + adj/adv + ==as==', note: 'Không bằng / kém xa' },
    ],
    keywords: [
      { group: 'Mục đích', tone: 'green', items: [{ kw: 'to + V', hint: 'để làm gì' }, { kw: 'in order to', hint: 'trang trọng hơn' }] },
      { group: 'Độ lệch so sánh', tone: 'blue', items: [{ kw: 'just as ... as', hint: 'ngang hệt 100%' }, { kw: 'almost as ... as', hint: 'gần bằng ~90%' }, { kw: 'not nearly as ... as', hint: 'kém xa!' }] },
    ],
    trap: {
      bad: 'I use apps ==for practice== English.',
      good: 'I use apps ==to practice== English.',
      why: 'Chỉ mục đích bằng động từ dùng "to + V", không dùng "for + V"!',
    },
    examples: [
      { en: 'Click the cloud icon ==to back up== your files.', vi: 'Nhấn biểu tượng đám mây để sao lưu tệp của bạn.' },
      { en: 'This lightweight laptop is ==just as fast as== my desktop computer.', vi: 'Chiếc laptop nhẹ này nhanh ngang hệt máy tính để bàn của mình.' },
      { en: 'My old phone is ==not nearly as reliable as== the new model.', vi: 'Điện thoại cũ của mình không hề bền bằng mẫu mới.' },
    ],
  },

  10: {
    hook: '<strong>Mơ mộng / giả sử chuyện không có thật lúc này</strong> ("Nếu mình nhặt được ví...") → lùi thì thành <code>V2 / were</code> + <code>would + V</code>.',
    formulas: [
      { label: 'Điều kiện loại 2 (giả định)', pattern: '==If== + S + ==V2 / were==, S + ==would / could== + V', note: 'Dùng "were" cho cả I / he / she khi giả định!' },
      { label: 'Đại từ sở hữu (đứng 1 mình)', pattern: '==mine / yours / his / hers / ours / theirs==', note: 'Thay thế cho "my phone", KHÔNG thêm danh từ phía sau!' },
    ],
    keywords: [
      { group: 'Câu giả định', tone: 'blue', items: [{ kw: 'If I were you', hint: 'Nếu tôi là bạn' }, { kw: 'would + V', hint: 'sẽ (giả tưởng)' }, { kw: 'could + V', hint: 'có thể' }] },
      { group: 'Sở hữu độc lập', tone: 'green', items: [{ kw: 'Whose...?', hint: 'Của ai?' }, { kw: 'mine / hers / theirs', hint: 'không + danh từ' }] },
    ],
    trap: {
      bad: 'This is ==hers phone==. / If I ==will find== a wallet...',
      good: 'This phone is ==hers==. / If I ==found== a wallet...',
      why: 'Đại từ sở hữu đứng một mình; vế If loại 2 luôn lùi về V2/were!',
    },
    examples: [
      { en: 'What ==would== you do ==if== a cashier ==gave== you too much change?', vi: 'Bạn sẽ làm gì nếu thu ngân thối dư quá nhiều tiền?' },
      { en: '==If I were== you, I ==would tell== the manager immediately.', vi: 'Nếu mình là bạn, mình sẽ báo ngay cho quản lý.' },
      { en: '==Whose== phone is this? — I think it is ==hers==, not ==mine==.', vi: 'Điện thoại này của ai? — Mình nghĩ là của cô ấy, không phải của mình.' },
    ],
  },
};
