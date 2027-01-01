export const LISTENING_6_10 = {
  6: {
    title: 'How One Family Transformed Their Eating Habits',
    duration: '~2.5 phút',
    script: `Host: Welcome to Healthy Living Radio. Tonight's guest is Huy, a software engineer who completely changed his diet over the past year. Huy, what did your meals look like before you made this change?

Huy: Honestly, my habits were pretty terrible. I used to drink sweet milk tea every afternoon while coding, and I ate fried fast food at least four times a week. Because I worked long hours, I didn't use to cook at home at all. Late at night, I would constantly crave salty chips and instant noodles.

Host: Did you notice any impact on your health?

Huy: Yes! I felt tired all the time and started gaining weight quickly. At a family dinner, my aunt noticed I declined the cake, and she asked, "Aren't you going to try dessert?" I laughed and politely said I would pass on it because I was trying to cut back on sugar. That moment actually motivated my whole family to rethink how we eat.

Host: What changes did you make first?

Huy: We started small. Instead of soda, we kept fresh fruit and green tea in the kitchen. On Sundays, we cook simple nutritious meals together for the week—things like grilled fish, steamed vegetables, and brown rice. My sister used to hate tofu, but now she prepares delicious vegetarian stir-fries every Tuesday!

Host: Any advice for listeners who want to eat better?

Huy: Don't try to change everything overnight. Start by drinking more water and reading food labels. Even small steps will give you more energy, and you can still enjoy your favorite savory local dishes like pho or bun cha in moderation.`,
    blanks: [
      { before: 'Huy used to drink sweet milk', after: 'every afternoon while coding.', answer: 'tea', accept: ['tea'], clue: 'trà sữa (t...)' },
      { before: 'Late at night, he often craved salty chips and', after: 'noodles.', answer: 'instant', accept: ['instant'], clue: 'mì ăn liền (i...)' },
      { before: 'At a family dinner, Huy politely passed on the cake to cut back on', after: '.', answer: 'sugar', accept: ['sugar'], clue: 'đường (s...)' },
      { before: 'Instead of soda, his family kept fresh fruit and green tea in the', after: '.', answer: 'kitchen', accept: ['kitchen'], clue: 'nhà bếp (k...)' },
      { before: 'His sister now prepares delicious', after: 'stir-fries every Tuesday.', answer: 'vegetarian', accept: ['vegetarian'], clue: 'món chay (v...)' },
      { before: 'He says you can still enjoy savory local dishes in', after: '.', answer: 'moderation', accept: ['moderation'], clue: 'vừa phải, điều độ (m...)' },
    ],
  },
  7: {
    title: 'Podcast: Does Birth Order Really Shape Personality?',
    duration: '~2.5 phút',
    script: `Host: Welcome back to Mind Matters. Today we are talking with Professor An about one of the most popular topics in psychology: birth order and personality. Professor, are oldest children really more responsible than their younger siblings?

Professor An: That is a classic theory! Many researchers observe that first-born children often grow up helping parents care for younger brothers and sisters. Because of that, they may become organized, reliable, and comfortable taking charge.

Host: What about middle children and the youngest in the family?

Professor An: Middle children are frequently described as easygoing peacemakers who enjoy cooperating with different groups of people. Meanwhile, the youngest child sometimes becomes more adventurous, creative, or outgoing—like a classic extrovert who loves cheering everyone up.

Host: Hold on, does every family fit this exact pattern?

Professor An: Definitely not! Personality is shaped by a fascinating combination of nature and nurture. On the one hand, heredity plays a real role—studies of identical twins raised apart show surprising similarities in temperament. On the other hand, school environment, supportive friendships, and personal life choices are just as powerful.

Host: So an introvert can still learn to enjoy public speaking?

Professor An: Absolutely! People often think they are stuck being shy forever, but I always remind students not to be afraid of making mistakes. By practicing regularly and staying optimistic, anyone can grow into a confident communicator regardless of their birth order.`,
    blanks: [
      { before: 'First-born children often grow up helping care for younger', after: '.', answer: 'siblings', accept: ['siblings'], clue: 'anh chị em (s...)' },
      { before: 'Middle children are frequently described as easygoing', after: '.', answer: 'peacemakers', accept: ['peacemakers'], clue: 'người hòa giải (p...)' },
      { before: 'A classic', after: 'loves socializing and cheering everyone up.', answer: 'extrovert', accept: ['extrovert'], clue: 'người hướng ngoại (e...)' },
      { before: 'Personality is shaped by both nature and', after: '.', answer: 'nurture', accept: ['nurture'], clue: 'môi trường nuôi dưỡng (n...)' },
      { before: 'Studies of identical', after: 'raised apart show similar temperaments.', answer: 'twins', accept: ['twins'], clue: 'cặp song sinh (t...)' },
      { before: 'By practicing and staying', after: ', anyone can become a confident speaker.', answer: 'optimistic', accept: ['optimistic'], clue: 'lạc quan (o...)' },
    ],
  },
  8: {
    title: 'A Guided Audio Tour of the Traditional Arts Museum',
    duration: '~2.5 phút',
    script: `Guide: Good afternoon, everyone, and welcome to the National Fine Arts Museum. Before we walk into the main gallery, I would like to highlight three remarkable collections you should be sure not to miss today.

First, on our left is the Traditional Ceramics Room. Nearly every vase and teapot displayed here was made by hand in Bat Trang village, just outside Hanoi. These ceramic pieces are shaped on spinning wheels, painted with delicate lotus patterns, and fired in traditional kilns. Notice how the soft blue glaze reflects centuries of local craftsmanship.

Next, directly ahead is our Vietnamese Lacquerware Hall. Unlike ordinary oil paintings, lacquer masterpieces are created on polished wood panels coated with layers of natural tree resin. Many of the artworks you see were produced in the 1930s and inspired by peaceful countryside scenes. In several pieces, tiny fragments of crushed eggshell were carefully inlaid to capture sunlight sparkling across rivers.

Finally, upstairs on the second floor, we have a special exhibition of modern abstract sculptures. One striking figure in the center is made of recycled bronze and carved stone. It was created by a young Vietnamese sculptor who wanted to show the harmony between ancient heritage and modern city life.

Feel free to take photographs without a flash, and remember that our museum shop downstairs carries authentic handicrafts if you would like a souvenir. Our tour will regroup near the courtyard fountain in forty-five minutes. Enjoy your visit!`,
    blanks: [
      { before: 'Nearly every vase and teapot was made by hand in Bat Trang', after: '.', answer: 'village', accept: ['village'], clue: 'ngôi làng (v...)' },
      { before: 'Many ceramic pieces are painted with delicate', after: 'patterns.', answer: 'lotus', accept: ['lotus'], clue: 'hoa sen (l...)' },
      { before: 'Lacquer masterpieces are created on polished', after: 'panels.', answer: 'wood', accept: ['wood', 'wooden'], clue: 'gỗ (w...)' },
      { before: 'Tiny fragments of crushed', after: 'were inlaid to show sunlight on water.', answer: 'eggshell', accept: ['eggshell', 'eggshells'], clue: 'vỏ trứng (e...)' },
      { before: 'The central modern sculpture is made of recycled', after: 'and carved stone.', answer: 'bronze', accept: ['bronze'], clue: 'đồng thiếc (b...)' },
      { before: 'Visitors may take photographs inside the museum without a', after: '.', answer: 'flash', accept: ['flash'], clue: 'đèn flash (f...)' },
    ],
  },
  9: {
    title: 'Smart Study Habits in Cyberspace',
    duration: '~2.5 phút',
    script: `Speaker: Hello students! Today I want to talk about how we can use the Internet to learn faster without getting overwhelmed by distractions. We all know that modern devices make studying easier than ever. With a single click, you can join an online class, look up pronunciation guides, or watch science lectures from top universities.

However, constant connectivity has a hidden downside. Have you ever picked up your smartphone just to check one vocabulary word, and suddenly realized forty minutes disappeared while scrolling through short videos? Distracting notifications pull our attention away, and reading fake news or falling for online scams can waste both time and money.

So how do we stay in control? First, try matching the right device to the right task. Smartphones are great for reviewing flashcards on the bus, but a small screen is not nearly as comfortable as a laptop when you need to write a long essay or compare research sources.

Second, protect your digital safety. Always back up important assignments to cloud storage so you never lose your work if your browser crashes. Use strong, unique passwords and turn on two-factor authentication to keep hackers out of your personal accounts.

Finally, turn off non-essential notifications during study blocks. Using the Internet wisely helps you stay just as focused as studying in a quiet library—while giving you the whole world of knowledge at your fingertips.`,
    blanks: [
      { before: 'Constant connectivity can lead to wasting time on distracting', after: '.', answer: 'notifications', accept: ['notifications'], clue: 'thông báo (n...)' },
      { before: 'A smartphone screen is not nearly as comfortable as a', after: 'for writing essays.', answer: 'laptop', accept: ['laptop'], clue: 'máy tính xách tay (l...)' },
      { before: 'Always back up important assignments to', after: 'storage.', answer: 'cloud', accept: ['cloud'], clue: 'đám mây (c...)' },
      { before: 'Backing up helps protect your work if your browser', after: '.', answer: 'crashes', accept: ['crashes'], clue: 'bị treo/sập (c...)' },
      { before: 'Turn on two-factor', after: 'to keep hackers out of your accounts.', answer: 'authentication', accept: ['authentication'], clue: 'xác thực 2 bước (a...)' },
      { before: 'Using the Internet wisely helps you stay as focused as in a quiet', after: '.', answer: 'library', accept: ['library'], clue: 'thư viện (l...)' },
    ],
  },
  10: {
    title: 'Everyday Ethics: What Would You Do?',
    duration: '~2.5 phút',
    script: `Host: Welcome to Real Life Choices, the show where we explore everyday ethical dilemmas. Earlier this week, we asked listeners a simple question: What would you do if you found a sealed envelope full of cash on a quiet park bench?

Most callers agreed it is easier to talk about honesty than to practice it when nobody is watching. On the one hand, someone struggling to pay tuition or rent might feel strongly tempted to keep the money. On the other hand, that cash could belong to a family facing a sudden medical emergency.

To inspire us today, we are speaking with Phong, a university student in Da Nang who actually faced this exact situation last month. Phong, what happened?

Phong: I was walking home from my part-time job when I spotted a thick white envelope beside a bench. Inside, there were hospital receipts and a large amount of cash. Honestly, I didn't hesitate for a second. I took it straight to the nearest police station so they could locate the owner safely.

Host: And the father arrived a few hours later, right?

Phong: Yes! The money was meant for his young child's surgery. He was overwhelmed with relief and offered me a generous cash reward. I politely declined and told him, "If I were in your shoes, I would hope someone did the same for me." Knowing I protected another person's property and kept my conscience clear is worth far more than any reward.`,
    blanks: [
      { before: 'The show explores everyday ethical', after: '.', answer: 'dilemmas', accept: ['dilemmas'], clue: 'tình huống khó xử (d...)' },
      { before: 'On the one hand, someone needing rent money might feel', after: 'to keep it.', answer: 'tempted', accept: ['tempted'], clue: 'bị cám dỗ (t...)' },
      { before: 'Phong found a thick white', after: 'beside a park bench.', answer: 'envelope', accept: ['envelope'], clue: 'phong bì (e...)' },
      { before: 'He brought it straight to the nearest', after: 'station.', answer: 'police', accept: ['police'], clue: 'đồn cảnh sát (p...)' },
      { before: 'The money was meant for his child’s hospital', after: '.', answer: 'surgery', accept: ['surgery'], clue: 'ca phẫu thuật (s...)' },
      { before: 'Phong said keeping his', after: 'clear was worth more than any reward.', answer: 'conscience', accept: ['conscience'], clue: 'lương tâm (c...)' },
    ],
  },
};
