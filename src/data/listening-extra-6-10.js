export const LISTENING_EXTRA_6_10 = {
  6: [
    {
      title: 'Changing Eating Habits After College',
      duration: '~2.2 phút',
      script: `Minh: Wow, Lan, you look super energetic lately! Did you start exercising more, or did you change your diet?

Lan: Actually both! I used to skip breakfast almost every morning and survive on iced milk coffee until lunch. By three o'clock every afternoon, I felt completely exhausted and cranky.

Minh: Haha, that sounds just like me right now! What do you eat in the morning instead?

Lan: Now I prep overnight oats with banana slices and chia seeds the night before. It takes five minutes and keeps me full all morning. I also cut way back on sugary soda—I used to drink two cans a day!

Minh: Seriously? Didn't you miss the sweet taste at first?

Lan: Oh, totally! The first two weeks were tricky, so I switched to sparkling water with fresh lime and mint. Now regular soda actually tastes way too sweet for me.

Minh: That is impressive! Are you cooking dinner at home too?

Lan: Almost every weeknight! Roasting salmon or tofu with lots of colorful vegetables is cheaper, faster than delivery, and much healthier. I still enjoy street food with friends on Saturday nights—balance is everything!`,
      blanks: [
        { before: 'Lan used to skip', after: 'almost every morning.', answer: 'breakfast', accept: ['breakfast'], clue: 'bữa sáng (b...)' },
        { before: 'Now she prepares overnight', after: 'with banana slices.', answer: 'oats', accept: ['oats'], clue: 'yến mạch (o...)' },
        { before: 'She used to drink', after: 'cans of sugary soda a day.', answer: 'two', accept: ['two', '2'], clue: 'số lon (t...)' },
        { before: 'She switched to sparkling water with fresh', after: 'and mint.', answer: 'lime', accept: ['lime'], clue: 'chanh xanh (l...)' },
        { before: 'She roasts salmon or', after: 'with colorful vegetables.', answer: 'tofu', accept: ['tofu'], clue: 'đậu phụ (t...)' },
        { before: 'She still enjoys street food on', after: 'nights.', answer: 'Saturday', accept: ['saturday', 'Saturday'], clue: 'tối thứ Bảy (S...)' },
      ],
    },
    {
      title: 'Politely Declining Food at a Dinner Party',
      duration: '~2.2 phút',
      script: `Host: Please have a second helping of the spicy grilled squid, Daniel! My mother spent all afternoon marinating it.

Daniel: Oh, it looks absolutely delicious, and I really loved the first piece! To tell you the truth, I am watching my spice level because spicy food upsets my stomach at night.

Host: Oh, no problem at all! Aren't you hungry for something milder? We also made a fresh vegetable stir-fry and crispy spring rolls right next to you.

Daniel: Yes, those spring rolls smell incredible! I will gladly take two of those. Wait—do they contain any shellfish? My sister used to be allergic, so I always ask out of habit.

Host: These are completely vegetarian—just mushrooms, glass noodles, carrots, and herbs. Oh, what about dessert? Would you like a slice of mango cheesecake?

Daniel: Thank you so much, maybe just a tiny slice! Everything you cooked tonight tastes wonderful.

Host: I am thrilled you are enjoying it! Remember to help yourself to some cold jasmine tea whenever you want a refill.`,
      blanks: [
        { before: 'The host offers a second helping of spicy grilled', after: '.', answer: 'squid', accept: ['squid'], clue: 'mực nướng (s...)' },
        { before: 'Spicy food upsets Daniel’s', after: 'at night.', answer: 'stomach', accept: ['stomach'], clue: 'dạ dày / bụng (s...)' },
        { before: 'Daniel gladly takes two crispy spring', after: '.', answer: 'rolls', accept: ['rolls'], clue: 'chả giò / nem rán (r...)' },
        { before: 'The vegetarian rolls use mushrooms, carrots, and glass', after: '.', answer: 'noodles', accept: ['noodles'], clue: 'miến (n...)' },
        { before: 'For dessert, the host offers mango', after: '.', answer: 'cheesecake', accept: ['cheesecake'], clue: 'bánh phô mai (c...)' },
        { before: 'Guests can refill cold', after: 'tea anytime.', answer: 'jasmine', accept: ['jasmine'], clue: 'trà hoa nhài (j...)' },
      ],
    },
    {
      title: 'Reading Food Labels at the Supermarket',
      duration: '~2.2 phút',
      script: `Ben: Hold on, Maya—why are you putting that box of granola back on the shelf? The front says "100% Natural" and "Healthy Energy"!

Maya: Flip it around and read the nutrition label, Ben! That tiny box actually contains twenty-two grams of added sugar per serving—that is almost as much as a candy bar.

Ben: Whoa, I never noticed that before! I used to just grab whatever box looked green and healthy on the front. What else should I check?

Maya: Look at the first three ingredients listed at the top, because companies list ingredients from heaviest to lightest. If sugar, palm oil, or white flour is right at the top, skip it.

Ben: Makes total sense! And what about sodium in canned soups and instant noodles?

Maya: Try to keep sodium low, especially if you eat packaged food often. Oh, and don't forget to check the serving size! Sometimes a snack bag looks low in calories, only to reveal there are four servings inside one bag.

Ben: That is sneaky! Look at this plain oat cereal right beside it—only three grams of sugar and lots of fiber.

Maya: Winner! Let's toss two bags into the cart and pick up some fresh blueberries to sweeten it naturally.`,
      blanks: [
        { before: 'The granola contains', after: 'grams of added sugar per serving.', answer: 'twenty-two', accept: ['twenty-two', '22'], clue: 'lượng đường (t...)' },
        { before: 'Companies list ingredients from heaviest to', after: '.', answer: 'lightest', accept: ['lightest'], clue: 'nhẹ nhất (l...)' },
        { before: 'Watch out for high', after: 'in canned soups and instant noodles.', answer: 'sodium', accept: ['sodium'], clue: 'muối / natri (s...)' },
        { before: 'Always check the', after: 'size on snack bags.', answer: 'serving', accept: ['serving'], clue: 'khẩu phần (s...)' },
        { before: 'The plain oat cereal has lots of', after: 'and little sugar.', answer: 'fiber', accept: ['fiber', 'fibre'], clue: 'chất xơ (f...)' },
        { before: 'They buy fresh', after: 'to sweeten the cereal naturally.', answer: 'blueberries', accept: ['blueberries'], clue: 'việt quất (b...)' },
      ],
    },
    {
      title: 'Street Food Traditions in Night Markets',
      duration: '~2.2 phút',
      script: `Guide: Welcome to our Evening Food Walk! Tonight we will taste five iconic dishes while exploring how local street food has evolved over the past thirty years.

Tourist: This market smells amazing! Didn't these stalls used to close before nine o'clock?

Guide: Yes, they did! Decades ago, most family kitchens shut down early. Today, night markets stay lively until midnight because young workers and travelers love gathering outdoors after sunset.

Tourist: I noticed almost every vendor specializes in just one single dish. Why is that?

Guide: Because mastery takes focus! Many vendors use broth recipes passed down through three generations. Right here is our first stop—fresh rice paper rolls filled with herbs, crunchy bean sprouts, and grilled pork.

Tourist: Oh, the peanut dipping sauce tastes incredible! It is savory, sweet, and slightly tangy all at once.

Guide: Wait until you try our next stop—steaming egg coffee whipped until it feels like silky cream on top of bold roasted espresso. Follow me past the lantern alley!`,
      blanks: [
        { before: 'The food walk tastes', after: 'iconic dishes tonight.', answer: 'five', accept: ['five', '5'], clue: 'số món (f...)' },
        { before: 'Decades ago, most stalls used to close before', after: 'o’clock.', answer: 'nine', accept: ['nine', '9'], clue: 'giờ đóng cửa cũ (n...)' },
        { before: 'Many vendors pass down broth recipes through three', after: '.', answer: 'generations', accept: ['generations'], clue: 'thế hệ (g...)' },
        { before: 'The rice paper rolls include herbs, crunchy bean', after: ', and pork.', answer: 'sprouts', accept: ['sprouts'], clue: 'giá đỗ (s...)' },
        { before: 'The peanut dipping', after: 'is savory, sweet, and tangy.', answer: 'sauce', accept: ['sauce'], clue: 'nước chấm (s...)' },
        { before: 'The next stop serves silky', after: 'coffee whipped on espresso.', answer: 'egg', accept: ['egg'], clue: 'cà phê trứng (e...)' },
      ],
    },
  ],

  7: [
    {
      title: 'How Color Affects Mood and Personality',
      duration: '~2.2 phút',
      script: `Host: Today on Psychology Weekly, designer Nora Lin explains how favorite colors often reflect our mood and daily habits. Nora, let's start with blue!

Nora: Blue is easily the most popular color around the world. People who enjoy surrounding themselves with soft blue shades tend to feel calmer, more focused, and thoughtful. That is why so many bedrooms and study spaces use blue accents.

Host: Fascinating! What about energetic colors like yellow or orange?

Nora: Bright yellow brings cheerfulness and optimism—it reminds our brains of sunlight! People drawn to warm yellow often avoid sitting alone quietly and love socializing in creative groups. Just be careful not to paint an entire room neon yellow, because it can actually feel overwhelming after a while.

Host: And what about green, which we see everywhere in modern cafes?

Nora: Green represents balance, growth, and fresh energy. People who decorate with plants and deep green walls are usually tired of noisy routines and want a peaceful corner to recharge.

Host: Before we finish, does a person's favorite color ever change?

Nora: Definitely! When our careers and priorities shift, our color choices often shift right alongside them. Keep noticing what colors help you feel most comfortable and inspired.`,
      blanks: [
        { before: 'Soft blue shades help people feel calmer, focused, and', after: '.', answer: 'thoughtful', accept: ['thoughtful'], clue: 'trầm lắng / chu đáo (t...)' },
        { before: 'Bright yellow reminds our brains of', after: '.', answer: 'sunlight', accept: ['sunlight'], clue: 'ánh nắng (s...)' },
        { before: 'Painting an entire room', after: 'yellow can feel overwhelming.', answer: 'neon', accept: ['neon'], clue: 'màu dạ quang (n...)' },
        { before: 'Green represents balance, growth, and fresh', after: '.', answer: 'energy', accept: ['energy'], clue: 'năng lượng (e...)' },
        { before: 'Many modern cafes decorate with', after: 'and deep green walls.', answer: 'plants', accept: ['plants'], clue: 'cây xanh (p...)' },
        { before: 'Our color choices shift when our careers and', after: 'change.', answer: 'priorities', accept: ['priorities'], clue: 'ưu tiên (p...)' },
      ],
    },
    {
      title: 'Introverts vs. Extroverts Working Together',
      duration: '~2.2 phút',
      script: `Alex: Thanks for pairing up on this presentation, Grace! I noticed we have pretty different working styles, and honestly it has helped us a lot.

Grace: Totally! I am definitely an extrovert—I enjoy brainstorming out loud, bouncing wild ideas around, and jumping straight into a rough draft.

Alex: Whereas I am much more introverted. I prefer reading the instructions quietly first, taking neat notes, and thinking through every detail before speaking up.

Grace: At first I worried about slowing you down with my nonstop talking!

Alex: Not at all! Actually, working with you encouraged me to stop overthinking small slides and feel excited about presenting in front of the class.

Grace: And your clear structure saved us from going off-topic! We decided to split the Q&A part wisely: I will open the discussion energetically, and you can handle the detailed statistics questions.

Alex: That plays to both of our strengths perfectly. Teams work best when different personalities complement each other instead of competing.`,
      blanks: [
        { before: 'Grace enjoys', after: 'out loud and sharing wild ideas.', answer: 'brainstorming', accept: ['brainstorming'], clue: 'động não / lên ý tưởng (b...)' },
        { before: 'Alex prefers reading instructions quietly and taking neat', after: '.', answer: 'notes', accept: ['notes'], clue: 'ghi chú (n...)' },
        { before: 'Working together helped Alex stop', after: 'small slides.', answer: 'overthinking', accept: ['overthinking'], clue: 'nghĩ quá nhiều (o...)' },
        { before: 'Alex’s clear', after: 'saved them from going off-topic.', answer: 'structure', accept: ['structure'], clue: 'cấu trúc (s...)' },
        { before: 'Alex will handle the detailed', after: 'questions during Q&A.', answer: 'statistics', accept: ['statistics'], clue: 'số liệu thống kê (s...)' },
        { before: 'Teams succeed when personalities', after: 'each other.', answer: 'complement', accept: ['complement'], clue: 'bổ trợ nhau (c...)' },
      ],
    },
    {
      title: 'Describing a Best Friend in a Job Reference',
      duration: '~2.2 phút',
      script: `Interviewer: Thanks for taking my call regarding Marco Diaz's application for our Customer Success role. How long have you worked with him?

Linh: Hi! Marco and I worked together on the same project team for nearly three years. I would gladly recommend him for any position involving people.

Interviewer: What personality traits make him stand out most?

Linh: First, he is remarkably reliable. When he promises to finish a report before noon, he never misses a deadline. Second, he is very patient and listens carefully instead of interrupting upset callers.

Interviewer: Does he enjoy collaborating with others, or does he prefer working alone?

Linh: He definitely enjoys collaborating! Marco suggests practical solutions whenever teammates feel stuck, and he avoids blaming anyone when problems appear. That calm attitude keeps the entire office motivated during busy launches.

Interviewer: Is there any area where he is still growing?

Linh: Sometimes he takes on too much work because he hates saying no to colleagues. He has been learning to delegate small tasks better since last year, and he is making great progress.`,
      blanks: [
        { before: 'Linh and Marco worked together for nearly', after: 'years.', answer: 'three', accept: ['three', '3'], clue: 'số năm (t...)' },
        { before: 'Marco is remarkably', after: 'and never misses a deadline.', answer: 'reliable', accept: ['reliable'], clue: 'đáng tin cậy (r...)' },
        { before: 'He listens carefully instead of', after: 'upset callers.', answer: 'interrupting', accept: ['interrupting'], clue: 'ngắt lời (i...)' },
        { before: 'He avoids', after: 'anyone when problems appear.', answer: 'blaming', accept: ['blaming'], clue: 'đổ lỗi (b...)' },
        { before: 'Sometimes Marco takes on too much because he hates saying', after: '.', answer: 'no', accept: ['no'], clue: 'từ chối (n...)' },
        { before: 'Since last year he has learned to', after: 'small tasks.', answer: 'delegate', accept: ['delegate'], clue: 'phân chia / giao việc (d...)' },
      ],
    },
    {
      title: 'Overcoming Shyness Before Public Speaking',
      duration: '~2.2 phút',
      script: `Coach: Welcome to Speak With Confidence! Many learners tell me they feel terrified about standing in front of an audience. Today I will share three habits that helped me overcome shyness.

Student: I really need this! My hands start shaking the second everyone looks at me.

Coach: Totally normal! Tip one: stop aiming for perfection. Audiences are not judging every tiny grammar slip—they care about your genuine message and energy.

Student: That makes me feel a little relieved. What is tip two?

Coach: Practice breathing slowly before you begin, and memorize only your opening twenty seconds. Once you nail those first few sentences, your nerves naturally settle down and your voice becomes steadier.

Student: And the final tip?

Coach: Pick two friendly faces in the room—one on the left and one on the right—and pretend you are simply chatting with them over coffee. I promise, once you finish your first talk, you will feel proud and excited about doing another one!`,
      blanks: [
        { before: 'The student’s hands start', after: 'when everyone looks at her.', answer: 'shaking', accept: ['shaking'], clue: 'run rẩy (s...)' },
        { before: 'Tip one is to stop aiming for', after: '.', answer: 'perfection', accept: ['perfection'], clue: 'sự hoàn hảo (p...)' },
        { before: 'Audiences care about your genuine', after: 'and energy.', answer: 'message', accept: ['message'], clue: 'thông điệp (m...)' },
        { before: 'Practice breathing slowly and memorize your opening', after: 'seconds.', answer: 'twenty', accept: ['twenty', '20'], clue: 'số giây (t...)' },
        { before: 'Pick two friendly', after: 'in the room to look at.', answer: 'faces', accept: ['faces'], clue: 'gương mặt (f...)' },
        { before: 'Pretend you are chatting with them over', after: '.', answer: 'coffee', accept: ['coffee'], clue: 'cà phê (c...)' },
      ],
    },
  ],

  8: [
    {
      title: 'Audio Guide Inside a Modern Art Museum',
      duration: '~2.2 phút',
      script: `Guide: Welcome to Gallery Four, our wing dedicated to twentieth-century sculpture and textiles. Notice the tall curved wall directly ahead of you—that giant wooden sculpture was carved by local artist Tran Minh in 1998.

Visitor: It is breathtaking! It looks like ocean waves frozen in mid-air.

Guide: Exactly! Every wave was shaped by hand using reclaimed cedar wood taken from old fishing boats. To your left, you will see three bright silk tapestries. They are woven naturally using dyes made from turmeric, indigo leaves, and tea.

Visitor: Oh, so no synthetic paint was used at all?

Guide: None! That is why the colors look so soft and earthy under the skylights. Notice also how no flash photography is permitted inside this gallery because bright light gradually fades delicate natural fibers.

Visitor: Thanks for reminding me—I will keep my flash switched off! Where was the bronze fountain outside created?

Guide: It was cast in Florence, Italy, and shipped here in 2012 as a friendship gift between the two cities. Feel free to walk around quietly and take in every angle.`,
      blanks: [
        { before: 'The giant wooden sculpture was carved in', after: '.', answer: '1998', accept: ['1998'], clue: 'năm sáng tác' },
        { before: 'It was shaped using reclaimed', after: 'wood from fishing boats.', answer: 'cedar', accept: ['cedar'], clue: 'gỗ tuyết tùng (c...)' },
        { before: 'The three silk tapestries are dyed with turmeric, tea, and', after: 'leaves.', answer: 'indigo', accept: ['indigo'], clue: 'lá chàm (i...)' },
        { before: 'No', after: 'photography is permitted inside the gallery.', answer: 'flash', accept: ['flash'], clue: 'đèn flash (f...)' },
        { before: 'Bright light gradually fades delicate natural', after: '.', answer: 'fibers', accept: ['fibers', 'fibres'], clue: 'sợi vải (f...)' },
        { before: 'The bronze fountain was cast in', after: ', Italy.', answer: 'Florence', accept: ['florence', 'Florence'], clue: 'thành phố Ý (F...)' },
      ],
    },
    {
      title: 'Visiting a Traditional Pottery Village',
      duration: '~2.2 phút',
      script: `Host: Today we are visiting a five-hundred-year-old pottery village just outside the city. With me is Mr. Duc, a master ceramic maker. Mr. Duc, how are these teapots created?

Duc: Everything starts with fine local clay dug near the river. First, the clay is soaked and kneaded until all tiny air bubbles are removed. Then it is shaped smoothly on a spinning wheel.

Host: How long does it take to dry before entering the oven?

Duc: Usually two or three sunny days! After drying, floral patterns are painted carefully onto each cup by hand using thin bamboo brushes. Finally, the pieces are baked inside a super-hot kiln at over twelve hundred degrees.

Host: Incredible! Can visitors try making their own mug today?

Duc: Yes, of course! Our weekend workshop is open to beginners and families. Even if your first bowl looks slightly crooked, it is glazed and fired properly so you can actually drink from it at home.

Host: I am definitely signing up—having a handmade cup made by yourself feels so special!`,
      blanks: [
        { before: 'The pottery village is', after: 'hundred years old.', answer: 'five', accept: ['five', '5'], clue: 'số trăm năm (f...)' },
        { before: 'Fine clay is dug near the', after: '.', answer: 'river', accept: ['river'], clue: 'dòng sông (r...)' },
        { before: 'Air', after: 'are removed while kneading the clay.', answer: 'bubbles', accept: ['bubbles'], clue: 'bọt khí (b...)' },
        { before: 'Floral patterns are painted with thin', after: 'brushes.', answer: 'bamboo', accept: ['bamboo'], clue: 'cọ tre (b...)' },
        { before: 'Pieces are baked inside a hot', after: '.', answer: 'kiln', accept: ['kiln'], clue: 'lò nung (k...)' },
        { before: 'Beginners can take home a cup after it is glazed and', after: '.', answer: 'fired', accept: ['fired'], clue: 'đem nung (f...)' },
      ],
    },
    {
      title: 'Interviewing a Young Street Muralist',
      duration: '~2.2 phút',
      script: `Reporter: This once-empty brick wall beside the library is now covered in a dazzling rainbow mural! Maya, how were you chosen for this city art project?

Maya: Last spring, a public contest was announced by the neighborhood council. Over sixty local artists submitted sketches, and my design celebrating community gardens was selected by public vote.

Reporter: How many volunteers helped bring the wall to life?

Maya: Around twenty-five teenagers and retired neighbors! Every Saturday morning, paint cans and rollers were lined up along the sidewalk, and everyone painted one tiny section together.

Reporter: What was the hardest part of painting outdoors?

Maya: Definitely the unpredictable weather! Halfway through the project, a sudden summer storm soaked the wall, so two panels had to be repainted from scratch. Still, the laughter and teamwork made every extra hour worthwhile.

Reporter: What do you hope people feel when they walk past this mural every morning?

Maya: I hope they pause for two seconds, smile, and feel proud that this artwork was created by their own community.`,
      blanks: [
        { before: 'The mural covers a brick wall beside the', after: '.', answer: 'library', accept: ['library'], clue: 'thư viện (l...)' },
        { before: 'Over', after: 'local artists submitted sketches.', answer: 'sixty', accept: ['sixty', '60'], clue: 'số họa sĩ (s...)' },
        { before: 'Maya’s design celebrates community', after: '.', answer: 'gardens', accept: ['gardens'], clue: 'khu vườn (g...)' },
        { before: 'Around', after: 'volunteers helped paint the wall.', answer: 'twenty-five', accept: ['twenty-five', '25'], clue: 'số tình nguyện viên (t...)' },
        { before: 'Two panels had to be repainted after a summer', after: '.', answer: 'storm', accept: ['storm'], clue: 'cơn bão (s...)' },
        { before: 'Maya wants locals to feel proud of their own', after: '.', answer: 'community', accept: ['community'], clue: 'cộng đồng (c...)' },
      ],
    },
    {
      title: 'Why Live Music Feels Different From Streaming',
      duration: '~2.2 phút',
      script: `Sam: I still cannot believe we got balcony seats for last night's orchestra concert! Have you stopped humming that violin melody yet?

Linh: Not at all! Honestly, streaming that symphony through earbuds feels flat compared to hearing sixty musicians breathe and play together in real time.

Sam: Right? That old concert hall was built in 1924 specifically so music could echo warmly without heavy microphones. Every quiet piano note sounded crystal clear even up in the top row.

Linh: My favorite moment was the surprise encore at the end, when traditional bamboo flutes were blended with classical strings. The whole audience stood up and clapped for almost five minutes!

Sam: I also loved reading the printed program before the show began. Knowing the story behind each piece helped me picture the rainy mountains the composer described.

Linh: Next month there is an outdoor jazz festival in the botanical garden. Shall we grab early-bird tickets before they sell out?

Sam: Count me in—I will book them right after lunch!`,
      blanks: [
        { before: 'They sat in the', after: 'seats at the orchestra concert.', answer: 'balcony', accept: ['balcony'], clue: 'khu ban công (b...)' },
        { before: 'Streaming cannot match hearing', after: 'musicians play live.', answer: 'sixty', accept: ['sixty', '60'], clue: 'số nhạc công (s...)' },
        { before: 'The concert hall was built in', after: '.', answer: '1924', accept: ['1924'], clue: 'năm xây dựng' },
        { before: 'Traditional bamboo', after: 'were blended with strings.', answer: 'flutes', accept: ['flutes'], clue: 'sáo trúc (f...)' },
        { before: 'The audience clapped for almost', after: 'minutes.', answer: 'five', accept: ['five', '5'], clue: 'số phút (f...)' },
        { before: 'Next month is an outdoor', after: 'festival in the garden.', answer: 'jazz', accept: ['jazz'], clue: 'nhạc jazz (j...)' },
      ],
    },
  ],

  9: [
    {
      title: 'Setting Up Two-Factor Security on a New Phone',
      duration: '~2.2 phút',
      script: `Support: Hello, TechHelp Desk! How can I assist you today?

Caller: Hi! I just bought a new smartphone to replace my old one, and I want to make sure my email and banking apps stay safe from hackers.

Support: That is a smart priority! First, let's check your passwords. Avoid reusing one simple password across websites; use a password manager to generate strong, unique codes for every account.

Caller: Good idea! What else should I switch on?

Support: Definitely enable two-factor authentication. That way, even if someone guesses your password, they still need a temporary code sent straight to your trusted device to log in.

Caller: Is the new authenticator app just as easy as receiving text messages?

Support: Even better—it is almost as fast and much safer against SIM card scams! Also, make sure your automatic cloud backup runs every night so you never lose photos or contacts if your phone gets stolen.

Caller: One last thing: I received a weird email asking me to click a link to verify my bank card.

Support: Never click suspicious links! Real banks will never ask for your PIN by email. Simply delete that message and report it as spam.`,
      blanks: [
        { before: 'Use a password', after: 'to generate strong, unique codes.', answer: 'manager', accept: ['manager'], clue: 'trình quản lý (m...)' },
        { before: 'Enable two-', after: 'authentication for extra security.', answer: 'factor', accept: ['factor'], clue: 'hai lớp / yếu tố (f...)' },
        { before: 'The app is safer against', after: 'card scams.', answer: 'SIM', accept: ['sim', 'SIM'], clue: 'thẻ SIM (S...)' },
        { before: 'Turn on automatic cloud', after: 'every night.', answer: 'backup', accept: ['backup', 'back up'], clue: 'sao lưu (b...)' },
        { before: 'Real banks never ask for your', after: 'by email.', answer: 'PIN', accept: ['pin', 'PIN'], clue: 'mã PIN (P...)' },
        { before: 'Delete suspicious emails and report them as', after: '.', answer: 'spam', accept: ['spam'], clue: 'thư rác (s...)' },
      ],
    },
    {
      title: 'Comparing Two Laptops for University',
      duration: '~2.2 phút',
      script: `Minh: Hey Khoa, I am shopping for a laptop to carry to class every day, and I am stuck between Model A and Model B. You know hardware way better than I do!

Khoa: Let's compare them! What will you mainly use it for?

Minh: Writing essays, watching lectures, video calls, and occasionally editing short club videos.

Khoa: Okay, look at weight first. Model A weighs only one point two kilograms—it is not nearly as heavy as Model B, which feels like carrying a brick inside your backpack all day!

Minh: Huge plus for Model A! How about battery life?

Khoa: Model A runs up to fourteen hours on a single charge, while Model B barely reaches seven. And in terms of screen brightness and keyboard comfort, Model A is just as good as laptops that cost twice as much.

Minh: Is there any downside to Model A?

Khoa: It only has two USB-C ports, so you may want a tiny adapter to plug in older flash drives or classroom projectors. Still, for university life, Model A is easily the smarter pick.`,
      blanks: [
        { before: 'Minh wants a laptop to edit short club', after: '.', answer: 'videos', accept: ['videos'], clue: 'video (v...)' },
        { before: 'Model A weighs only 1.2', after: '.', answer: 'kilograms', accept: ['kilograms', 'kg'], clue: 'ki-lô-gam (k...)' },
        { before: 'Model B feels like carrying a', after: 'in a backpack.', answer: 'brick', accept: ['brick'], clue: 'viên gạch (b...)' },
        { before: 'Model A runs up to', after: 'hours on a single charge.', answer: 'fourteen', accept: ['fourteen', '14'], clue: 'số giờ pin (f...)' },
        { before: 'Model A only has two', after: '-C ports.', answer: 'USB', accept: ['usb', 'USB'], clue: 'cổng kết nối (U...)' },
        { before: 'He may buy a tiny', after: 'for classroom projectors.', answer: 'adapter', accept: ['adapter'], clue: 'đầu chuyển đổi (a...)' },
      ],
    },
    {
      title: 'Digital Detox Challenge for One Weekend',
      duration: '~2.2 phút',
      script: `Host: Welcome to Balanced Life! Last weekend, college student Linh tried a forty-eight-hour digital detox—no social media, no news feeds, and no late-night scrolling. Linh, how did it feel?

Linh: Honestly, Saturday morning felt super strange! I reached for my phone ten times out of pure habit just to check notifications.

Host: How did you distract yourself?

Linh: I left my phone charging inside a desk drawer and walked outside to read a paperback novel in the park. By Saturday afternoon, my mind felt just as calm and clear as it did during summer vacation!

Host: Did your friends panic when you stopped replying instantly?

Linh: Nope! I sent everyone a quick message on Friday explaining I would only answer emergency phone calls. It felt amazing not to worry about likes or comments for two whole days.

Host: What habit will you keep going forward?

Linh: I now put my phone outside my bedroom at ten p.m. every night to sleep better. Mornings feel way more peaceful without grabbing a glowing screen first thing!`,
      blanks: [
        { before: 'Linh tried a', after: '-hour digital detox.', answer: 'forty-eight', accept: ['forty-eight', '48'], clue: 'số giờ (f...)' },
        { before: 'She reached for her phone', after: 'times out of habit.', answer: 'ten', accept: ['ten', '10'], clue: 'số lần (t...)' },
        { before: 'She left the phone inside a desk', after: '.', answer: 'drawer', accept: ['drawer'], clue: 'ngăn kéo (d...)' },
        { before: 'She read a paperback', after: 'in the park.', answer: 'novel', accept: ['novel'], clue: 'tiểu thuyết (n...)' },
        { before: 'She would only answer emergency phone', after: '.', answer: 'calls', accept: ['calls'], clue: 'cuộc gọi (c...)' },
        { before: 'She leaves her phone outside the bedroom at', after: 'p.m.', answer: 'ten', accept: ['ten', '10'], clue: 'giờ tối (t...)' },
      ],
    },
    {
      title: 'How Online Collaboration Helps Remote Teams',
      duration: '~2.2 phút',
      script: `Manager: Good morning team! Since half of us now work from different cities, let's agree on three simple rules to make online collaboration smoother.

Employee: Great idea! Right now we receive way too many long emails, and important files keep getting buried.

Manager: Exactly! First, let's use shared cloud folders to organize every draft clearly with the date in the filename. That way, anyone can find the latest version in five seconds.

Employee: Second, could we replace unnecessary status meetings with quick written updates?

Manager: Yes! Morning stand-up notes save hours every week—short video calls are only for solving tricky problems together. Third, remember to respect time zones! Use scheduled send to deliver non-urgent messages during normal work hours instead of midnight.

Employee: That keeps everyone fresh and focused! Clear digital habits make remote work just as connected as sitting around one conference table.`,
      blanks: [
        { before: 'Use shared', after: 'folders to organize every draft.', answer: 'cloud', accept: ['cloud'], clue: 'đám mây (c...)' },
        { before: 'Include the', after: 'in each filename.', answer: 'date', accept: ['date'], clue: 'ngày tháng (d...)' },
        { before: 'Anyone can find the latest version in', after: 'seconds.', answer: 'five', accept: ['five', '5'], clue: 'số giây (f...)' },
        { before: 'Replace unnecessary meetings with quick written', after: '.', answer: 'updates', accept: ['updates'], clue: 'cập nhật (u...)' },
        { before: 'Use scheduled send to respect teammates’ time', after: '.', answer: 'zones', accept: ['zones'], clue: 'múi giờ (z...)' },
        { before: 'Good habits make remote work feel connected like one', after: 'table.', answer: 'conference', accept: ['conference'], clue: 'bàn họp (c...)' },
      ],
    },
  ],

  10: [
    {
      title: 'Returning a Lost Wallet at a Café',
      duration: '~2.2 phút',
      script: `Barista: Excuse me, miss! Did you just pick up that brown leather wallet sitting near the window booth?

Customer: Yes, I noticed it right after two businessmen left. I looked inside only to see if there was a phone number so I could return it—there is a driver's license and quite a bit of cash inside.

Barista: That is very kind of you! What would you do if it were yours? Probably panic immediately!

Customer: Oh, definitely! If I lost my wallet, I would hope a stranger handed it straight to the staff. Let's check the name on the license—it says Mr. Thomas Nguyen.

Barista: Wait, I recognize him! He comes here every Tuesday morning for an iced latte. I think he actually left his loyalty phone number registered in our computer system!

Customer: Fantastic! Could you call him right away while I wait? Oh, wait—is this umbrella on the chair his too?

Barista: No, I think that black umbrella is yours, mine is hanging behind the counter. Let me dial Mr. Nguyen—oh, he just answered and is already running back around the corner!`,
      blanks: [
        { before: 'The brown leather', after: 'was left near the window booth.', answer: 'wallet', accept: ['wallet'], clue: 'chiếc ví (w...)' },
        { before: 'Inside was a driver’s', after: 'and quite a bit of cash.', answer: 'license', accept: ['license', 'licence'], clue: 'bằng lái (l...)' },
        { before: 'The owner’s name is Thomas', after: '.', answer: 'Nguyen', accept: ['nguyen', 'Nguyen'], clue: 'họ người Việt (N...)' },
        { before: 'He buys an iced', after: 'every Tuesday morning.', answer: 'latte', accept: ['latte'], clue: 'cà phê latte (l...)' },
        { before: 'His phone number is stored in the loyalty', after: 'system.', answer: 'computer', accept: ['computer'], clue: 'máy tính (c...)' },
        { before: 'The barista says the black', after: 'belongs to the customer.', answer: 'umbrella', accept: ['umbrella'], clue: 'cái ô / dù (u...)' },
      ],
    },
    {
      title: 'Too Much Change at the Bookstore',
      duration: '~2.2 phút',
      script: `Ben: Wait a second, Trang! Count the bills the cashier just handed you—I think she gave you ten dollars too much!

Trang: Let me check... oh my goodness, you are right! I paid with a fifty-dollar bill for a twenty-dollar book, and she handed me forty dollars back instead of thirty!

Ben: What are you going to do? If you kept quiet, nobody would probably notice until closing time.

Trang: Honestly, I could never feel good about keeping it. If I were that cashier, I would have to pay the missing ten dollars out of my own pocket at the end of my shift!

Ben: Very fair point! Let's walk straight back to the counter right now.

Trang: Excuse me! You accidentally gave me forty dollars back instead of thirty—here is the extra ten-dollar bill.

Cashier: Oh, thank you so much! It has been a nonstop rush all afternoon, and my brain is exhausted. You honestly just saved my day!`,
      blanks: [
        { before: 'The cashier gave Trang', after: 'dollars too much.', answer: 'ten', accept: ['ten', '10'], clue: 'số tiền dư (t...)' },
        { before: 'Trang paid with a', after: '-dollar bill.', answer: 'fifty', accept: ['fifty', '50'], clue: 'tờ tiền đưa (f...)' },
        { before: 'The book cost', after: 'dollars.', answer: 'twenty', accept: ['twenty', '20'], clue: 'giá sách (t...)' },
        { before: 'If short, the cashier would pay from her own', after: '.', answer: 'pocket', accept: ['pocket'], clue: 'tiền túi (p...)' },
        { before: 'They walk back to the', after: 'right away.', answer: 'counter', accept: ['counter'], clue: 'quầy thu ngân (c...)' },
        { before: 'It had been a nonstop', after: 'all afternoon.', answer: 'rush', accept: ['rush'], clue: 'giờ cao điểm / đông khách (r...)' },
      ],
    },
    {
      title: 'Whose Idea Was It? Workplace Credit Ethics',
      duration: '~2.2 phút',
      script: `Linh: Hey Chris, can I ask your advice about an awkward situation at work?

Chris: Of course! What happened?

Linh: Yesterday during a big presentation, my teammate showed a chart I spent all weekend designing. When our director praised it, my teammate smiled and said "Thanks, I worked hard on it"—without mentioning my name once!

Chris: Ugh, that hurts! If I were in your shoes, I would feel frustrated too. Still, before jumping to anger, speak to your teammate privately first.

Linh: Really? What should I say?

Chris: Stay calm and factual: "Hey, I noticed my chart came up in yesterday's meeting. Next time, let's make sure both of our names are on the slide so everyone knows who built what."

Linh: That sounds polite yet firm! And if it happens again?

Chris: Simply keep a clear shared folder showing who edits each section. That way, honesty and fairness are easy to see for the whole team.`,
      blanks: [
        { before: 'Linh spent all weekend designing a', after: '.', answer: 'chart', accept: ['chart'], clue: 'biểu đồ (c...)' },
        { before: 'Her teammate never mentioned her', after: 'once.', answer: 'name', accept: ['name'], clue: 'tên (n...)' },
        { before: 'Chris suggests speaking to the teammate', after: 'first.', answer: 'privately', accept: ['privately'], clue: 'nói riêng (p...)' },
        { before: 'Put both teammates’ names on the', after: '.', answer: 'slide', accept: ['slide'], clue: 'trang trình chiếu (s...)' },
        { before: 'Keep a clear shared', after: 'showing who edited each part.', answer: 'folder', accept: ['folder'], clue: 'thư mục (f...)' },
        { before: 'Honesty and', after: 'should be easy for the team to see.', answer: 'fairness', accept: ['fairness'], clue: 'sự công bằng (f...)' },
      ],
    },
    {
      title: 'Debating Honesty vs. Kindness With Friends',
      duration: '~2.2 phút',
      script: `Host: Welcome to Everyday Ethics! Today's listener dilemma: your best friend spends hours cooking a fancy new recipe, and honestly it tastes terribly salty. When she smiles and asks "How is it?", would you lie politely or tell the whole truth?

Guest: Oh, that is the classic white-lie question! If it were a small personal effort like dinner, I would choose kindness first. I might say, "Thank you for cooking—I love the herbs, though next time maybe try slightly less salt!"

Host: Nice balance! Honest feedback wrapped inside appreciation. What if the situation involved something serious, like buying an overpriced car or presenting an inaccurate report?

Guest: Completely different! In serious decisions with real money or safety at stake, telling the truth kindly is always the right duty. Silence helps no one.

Host: So your simple rule is: protect feelings in small moments, protect people in big moments?

Guest: Exactly! Real respect combines honesty with genuine care for the person standing in front of you.`,
      blanks: [
        { before: 'The friend’s new recipe tastes terribly', after: '.', answer: 'salty', accept: ['salty'], clue: 'bị mặn (s...)' },
        { before: 'This is the classic white-', after: 'question.', answer: 'lie', accept: ['lie'], clue: 'lời nói dối vô hại (l...)' },
        { before: 'The guest suggests adding slightly less', after: 'next time.', answer: 'salt', accept: ['salt'], clue: 'muối (s...)' },
        { before: 'In serious decisions involving money or', after: ', tell the truth.', answer: 'safety', accept: ['safety'], clue: 'an toàn (s...)' },
        { before: 'Protect feelings in small moments, protect people in', after: 'moments.', answer: 'big', accept: ['big'], clue: 'chuyện lớn (b...)' },
        { before: 'Real respect combines honesty with genuine', after: '.', answer: 'care', accept: ['care'], clue: 'sự quan tâm (c...)' },
      ],
    },
  ],
};
