export const UNITS_1_5 = [
  {
    id: 1,
    code: 'Unit 1',
    title: 'Getting Acquainted',
    viTitle: 'Làm quen & Văn hóa giao tiếp',
    level: 'B1',
    goals: [
      'Get reacquainted with someone',
      'Greet a visitor to your country',
      'Discuss gestures and customs',
      'Describe an interesting experience',
    ],
    grammar: {
      title: 'The Present Perfect (already, yet, ever, before, never)',
      summary:
        'Dùng thì Hiện tại hoàn thành (have/has + V3/ed) cho trải nghiệm hoặc sự việc xảy ra tại thời điểm không xác định trong quá khứ. Dùng Simple Past khi có mốc thời gian cụ thể (yesterday, in 2022).',
      examples: [
        'Have you ever tried Beijing duck? — No, I haven’t tried it yet.',
        'I have already climbed Mt. Fuji, and I went to Tokyo last year.',
        'She has never been to Paris before.',
      ],
      questions: [
        {
          q: 'We ______ the 2:00 express train many times.',
          options: ['take', 'took', 'have taken', 'taking'],
          answer: 2,
          explain: '"many times" diễn tả trải nghiệm lặp lại tới hiện tại → dùng Present Perfect (have taken).',
        },
        {
          q: 'I had breakfast at 9:00, but I haven’t ______ lunch yet.',
          options: ['have', 'had', 'having', 'has'],
          answer: 1,
          explain: 'Sau "haven’t" cần quá khứ phân từ V3: have → had.',
        },
        {
          q: 'Have you ______ visited the Forbidden Palace?',
          options: ['yet', 'ever', 'yesterday', 'ago'],
          answer: 1,
          explain: 'Trong câu hỏi trải nghiệm, đặt "ever" trước động từ chính V3.',
        },
      ],
    },
    vocabulary: [
      { word: 'bow', phonetic: '/baʊ/', pos: 'verb', meaning: 'cúi chào', example: 'In Japan, people often bow when they meet.' },
      { word: 'shake hands', phonetic: '/ʃeɪk hændz/', pos: 'verb phrase', meaning: 'bắt tay', example: 'Business partners usually shake hands firmly.' },
      { word: 'small talk', phonetic: '/smɔːl tɔːk/', pos: 'noun', meaning: 'chuyện xã giao', example: 'The weather is a safe topic for small talk.' },
      { word: 'keep in touch', phonetic: '/kiːp ɪn tʌtʃ/', pos: 'phrase', meaning: 'giữ liên lạc', example: 'Here is my card. Let’s keep in touch!' },
      { word: 'go sightseeing', phonetic: '/ɡoʊ ˈsaɪt.siː.ɪŋ/', pos: 'verb phrase', meaning: 'đi tham quan ngắm cảnh', example: 'Have you gone sightseeing in Hanoi yet?' },
      { word: 'fascinating', phonetic: '/ˈfæs.ə.neɪ.tɪŋ/', pos: 'adj', meaning: 'hấp dẫn, cuốn hút', example: 'Learning about world customs is fascinating.' },
      { word: 'thrilled', phonetic: '/θrɪld/', pos: 'adj', meaning: 'vô cùng phấn khích', example: 'She was thrilled to climb Mt. Fuji.' },
      { word: 'gesture', phonetic: '/ˈdʒes.tʃər/', pos: 'noun', meaning: 'cử chỉ, điệu bộ', example: 'A polite gesture in one country can be rude in another.' },
    ],
    listening: {
      title: 'Greeting a Visitor in Beijing',
      script:
        'A: Welcome to Beijing, Leon! Have you ever been here before? B: No, it is my first time. Yesterday I went to the Forbidden Palace. It was fascinating! A: That is great. Have you tried Beijing duck yet? B: No, I have not. What is that? A: It is a famous Chinese dish. I think you will love it. We should go for dinner tonight and I can show you around the city.',
      dictation: [
        'Have you ever been to this city before?',
        'Yesterday I went sightseeing and took many pictures.',
        'We should keep in touch after the conference.',
      ],
      questions: [
        {
          q: 'Has Leon visited Beijing before?',
          options: ['Yes, many times', 'No, it is his first time', 'Yes, last year', 'Not mentioned'],
          answer: 1,
          explain: 'Leon nói: "No, it is my first time."',
        },
        {
          q: 'What did Leon do yesterday?',
          options: ['He ate Beijing duck', 'He attended a conference', 'He visited the Forbidden Palace', 'He went shopping'],
          answer: 2,
          explain: 'Leon kể: "Yesterday I went to the Forbidden Palace."',
        },
        {
          q: 'Has Leon tried Beijing duck yet?',
          options: ['Yes, he loved it', 'No, he has not tried it yet', 'He does not like duck', 'He ate it yesterday'],
          answer: 1,
          explain: 'Leon trả lời: "No, I have not."',
        },
      ],
    },
    speaking: [
      {
        title: 'Greet a Visitor to Vietnam',
        prompt: 'Chào đón một người bạn nước ngoài mới đến Việt Nam lần đầu. Hỏi họ đã thử món ăn hay đi tham quan nơi nào chưa (dùng Present Perfect với ever / yet / already).',
        phrases: ['Welcome to Vietnam!', 'Have you ever been here before?', 'Have you tried pho yet?', 'I could show you around.'],
        sample:
          'Welcome to Vietnam! Have you ever been here before? That is great! Have you tried pho or banh mi yet? Yesterday I heard you visited the Old Quarter. If you have free time tomorrow, I could show you around and we can try Vietnamese egg coffee.',
      },
      {
        title: 'Discuss Gestures & Customs',
        prompt: 'Giải thích cho du khách biết 2 quy tắc ứng xử hoặc cử chỉ lịch sự cần lưu ý tại Việt Nam.',
        phrases: ['In my country, it is polite to...', 'You should avoid...', 'People usually greet each other by...'],
        sample:
          'In Vietnam, it is polite to use both hands when giving or receiving something from older people. When greeting someone for the first time, people usually smile and shake hands. Also, you should take off your shoes before entering someone’s home.',
      },
    ],
    reading: {
      title: 'Get Off on the Right Foot: Non-Verbal Communication',
      passage:
        'Gestures and body language can have very different meanings around the world. Something polite in one culture may seem rude in another. For example, a firm handshake that North Americans expect can feel aggressive in some cultures, while a light handshake may seem unfriendly to a North American.\n\nHand gestures also cause confusion. While North Americans usually count starting with the index finger for "one," many Europeans begin with the thumb. In North America, people gesture "come here" with the palm facing up, but in many Asian countries that gesture is considered rude—people gesture with the palm facing down instead. Even the thumbs-up sign for "great" is offensive in parts of the Middle East and Australia. Being aware of cultural differences helps travelers avoid misunderstandings.',
      questions: [
        {
          q: 'In most of Europe, which finger do people usually use first when counting "one"?',
          options: ['The index finger', 'The thumb', 'The pinkie', 'The middle finger'],
          answer: 1,
          explain: 'Đoạn 2 nêu: "many Europeans begin with the thumb."',
        },
        {
          q: 'In many Asian countries, gesturing "come here" with the palm up is considered polite.',
          options: ['True', 'False'],
          answer: 1,
          explain: 'Sai — bài viết nêu rõ: "in many Asian countries that gesture is considered rude."',
        },
        {
          q: 'Does the thumbs-up sign mean "great" everywhere in the world?',
          options: ['Yes, universally', 'No, it can be offensive in some regions', 'Only in Asia', 'Only in Europe'],
          answer: 1,
          explain: 'Bài đọc chỉ rõ: "the thumbs-up sign for great is offensive in parts of the Middle East and Australia."',
        },
      ],
    },
    writing: {
      task: 'Write a paragraph (100–140 words) describing an interesting cultural or travel experience you have had.',
      booster: 'Writing Booster — Avoiding run-on sentences: Không nối hai mệnh đề độc lập chỉ bằng dấu phẩy. Hãy tách thành 2 câu bằng dấu chấm, hoặc dùng liên từ (and, but, so, because).',
      targetWords: 100,
      keywords: ['have', 'went', 'because', 'experience', 'interesting'],
      model:
        'Last summer, I had a fascinating experience when I visited Hoi An for the first time. I have traveled to several cities in Vietnam, but Hoi An is the most memorable place I have ever seen. During the trip, I walked through the ancient streets and tried famous local dishes like cao lau. The people were very warm and friendly. One evening, I joined a lantern-making workshop, and I learned how traditional lanterns are crafted by hand. Because I love culture and photography, I took hundreds of pictures by the river at night. I have never forgotten that peaceful feeling, and I hope to go back again soon.',
    },
  },
  {
    id: 2,
    code: 'Unit 2',
    title: 'Going to the Movies',
    viTitle: 'Đi xem phim & Thể loại điện ảnh',
    level: 'B1',
    goals: [
      'Apologize for being late',
      'Discuss preferences for movie genres',
      'Describe and recommend movies',
      'Discuss effects of movie violence on viewers',
    ],
    grammar: {
      title: 'Present Perfect with for / since; would like & would rather',
      summary:
        'Dùng "for" + khoảng thời gian (for two hours, for five years) và "since" + mốc thời gian (since 2020, since 7:00). Dùng "would rather + V nguyên mẫu" để nói sở thích chọn lựa hơn ("I’d rather see a comedy than a horror film").',
      examples: [
        'I have waited here for twenty minutes / since 6:30.',
        'Would you rather stream a movie at home or go to the theater?',
        'To tell you the truth, I’d rather not watch a violent action film.',
      ],
      questions: [
        {
          q: 'We have known the film director ______ 2019.',
          options: ['for', 'since', 'in', 'ago'],
          answer: 1,
          explain: '2019 là mốc thời gian cụ thể → dùng "since".',
        },
        {
          q: 'I’d rather ______ a documentary tonight.',
          options: ['watch', 'to watch', 'watching', 'watched'],
          answer: 0,
          explain: 'Cấu trúc: would rather + động từ nguyên mẫu không "to".',
        },
        {
          q: 'They have been in line at the ticket booth ______ thirty minutes.',
          options: ['since', 'for', 'from', 'during'],
          answer: 1,
          explain: '"thirty minutes" là khoảng thời gian → dùng "for".',
        },
      ],
    },
    vocabulary: [
      { word: 'genre', phonetic: '/ˈʒɑːn.rə/', pos: 'noun', meaning: 'thể loại (phim, nhạc)', example: 'Science fiction is my favorite movie genre.' },
      { word: 'thought-provoking', phonetic: '/ˈθɔːt prəˌvoʊ.kɪŋ/', pos: 'adj', meaning: 'đáng suy ngẫm', example: 'That documentary was truly thought-provoking.' },
      { word: 'hilarious', phonetic: '/hɪˈler.i.əs/', pos: 'adj', meaning: 'rất hài hước', example: 'Everyone laughed because the comedy was hilarious.' },
      { word: 'unforgettable', phonetic: '/ˌʌn.fərˈɡet.ə.bəl/', pos: 'adj', meaning: 'khó quên', example: 'The ending of the drama was unforgettable.' },
      { word: 'violent', phonetic: '/ˈvaɪə.lənt/', pos: 'adj', meaning: 'bạo lực', example: 'Some parents worry about violent action movies.' },
      { word: 'oversleep', phonetic: '/ˌoʊ.vərˈsliːp/', pos: 'verb', meaning: 'ngủ quên', example: 'I am so sorry I am late—I overslept!' },
      { word: 'miss the bus', phonetic: '/mɪs ðə bʌs/', pos: 'verb phrase', meaning: 'lỡ xe buýt', example: 'She missed the bus and arrived ten minutes late.' },
      { word: 'stuck in traffic', phonetic: '/stʌk ɪn ˈtræf.ɪk/', pos: 'phrase', meaning: 'bị kẹt xe', example: 'Sorry! I was stuck in traffic for half an hour.' },
    ],
    listening: {
      title: 'Choosing a Movie Tonight',
      script:
        'A: Sorry I am late! I got stuck in traffic on the way here. How long have you been waiting? B: That is fine. I have only been here for ten minutes. So, what would you like to see? There is a new action movie at seven thirty. A: To tell you the truth, I would rather not see anything too violent tonight. How about the animated comedy at eight? B: Good idea! I heard it is hilarious and heartwarming. Let us buy tickets now.',
      dictation: [
        'Sorry I am late, I got stuck in traffic.',
        'I would rather see a hilarious comedy than a horror film.',
        'I have waited at the theater for fifteen minutes.',
      ],
      questions: [
        {
          q: 'Why was Speaker A late?',
          options: ['He overslept', 'He missed the bus', 'He got stuck in traffic', 'He lost his ticket'],
          answer: 2,
          explain: 'Người nói A giải thích: "I got stuck in traffic on the way here."',
        },
        {
          q: 'How long has Speaker B been waiting?',
          options: ['Since 7:30', 'For ten minutes', 'For an hour', 'For thirty minutes'],
          answer: 1,
          explain: 'Người nói B nói: "I have only been here for ten minutes."',
        },
        {
          q: 'Which movie do they decide to watch?',
          options: ['The action movie', 'The horror movie', 'The animated comedy', 'A documentary'],
          answer: 2,
          explain: 'Họ đồng ý xem bộ phim hài hoạt hình lúc 8 giờ.',
        },
      ],
    },
    speaking: [
      {
        title: 'Recommend a Movie',
        prompt: 'Giới thiệu một bộ phim bạn thích gần đây (thể loại, nội dung ngắn gọn, tính từ miêu tả như hilarious / thought-provoking / unforgettable).',
        phrases: ['My favorite genre is...', 'I highly recommend...', 'To tell you the truth...', 'I would rather watch...'],
        sample:
          'I really enjoy animated and science-fiction films. Recently, I watched a movie called Inside Out. It is both hilarious and thought-provoking because it shows how our emotions work together. To tell you the truth, I would rather watch meaningful stories like that than violent action films.',
      },
      {
        title: 'Apologize for Being Late',
        prompt: 'Đóng vai xin lỗi bạn vì đến rạp trễ 15 phút và đề xuất suất chiếu tiếp theo.',
        phrases: ['I am really sorry I am late.', 'I got stuck in traffic.', 'How much do I owe you?', 'That is fine.'],
        sample:
          'I am really sorry I am late! I left home early, but I got stuck in traffic near the bridge. Have you already bought the tickets? How much do I owe you? Let’s grab some popcorn and head inside.',
      },
    ],
    reading: {
      title: 'Does Violence in Movies Affect Viewers?',
      passage:
        'For decades, psychologists and parents have debated whether watching violent movies makes people more aggressive. Many action and thriller films contain hundreds of violent scenes, and young audiences can easily stream them online at any time.\n\nSome researchers argue that repeated exposure to media violence can make viewers less sensitive to real-life suffering. In contrast, other experts believe that most viewers clearly understand the difference between fiction and reality. They point out that movie ratings and open family discussions are far more effective than banning films altogether. Ultimately, choosing age-appropriate content helps audiences enjoy cinema responsibly.',
      questions: [
        {
          q: 'What is one concern mentioned by some researchers about violent movies?',
          options: [
            'They are too expensive to produce',
            'Viewers may become less sensitive to real suffering',
            'Theaters lose money',
            'Actors dislike action roles',
          ],
          answer: 1,
          explain: 'Đoạn 2 nêu: "repeated exposure to media violence can make viewers less sensitive to real-life suffering."',
        },
        {
          q: 'What do other experts suggest instead of banning violent films completely?',
          options: ['Closing movie theaters', 'Movie ratings and family discussions', 'Only making comedies', 'Removing online streaming'],
          answer: 1,
          explain: 'Bài đọc nói: "movie ratings and open family discussions are far more effective than banning films altogether."',
        },
      ],
    },
    writing: {
      task: 'Write a paragraph (100–140 words) giving your opinion on violence in movies and TV shows.',
      booster: 'Writing Booster — Paragraphs & Topic Sentences: Bắt đầu bằng một Topic Sentence rõ quan điểm chính, theo sau là 2–3 ý hỗ trợ cụ thể và 1 câu kết.',
      targetWords: 100,
      keywords: ['movies', 'violence', 'however', 'believe', 'children'],
      model:
        'I believe that too much violence in movies and on TV can negatively affect young viewers. First, children often imitate what they see on screen without fully understanding the consequences. When heroes solve every problem by fighting, kids may think aggression is normal. Second, constant violent images can increase anxiety and make viewers less empathetic. However, movies do not need to be completely banned. Parents and filmmakers should work together by using clear age ratings and choosing thoughtful stories. In conclusion, responsible viewing habits are essential to protect audiences while still enjoying creative cinema.',
    },
  },
  {
    id: 3,
    code: 'Unit 3',
    title: 'Staying in Hotels',
    viTitle: 'Lưu trú khách sạn & Dịch vụ phòng',
    level: 'B1',
    goals: [
      'Leave and take a phone message',
      'Check into a hotel',
      'Request housekeeping services',
      'Choose a hotel based on amenities',
    ],
    grammar: {
      title: 'The Future with will; The Real Conditional (1st Conditional)',
      summary:
        'Dùng "will + V" cho quyết định tức thời, lời hứa hoặc đề nghị giúp đỡ ("I’ll send housekeeping right away"). Câu điều kiện loại 1 diễn tả kết quả có thật ở tương lai: If + Present Simple, will + V.',
      examples: [
        'I’ll check your reservation right away, sir.',
        'If you book early, you will get a free breakfast buffet.',
        'If the room doesn’t have Wi-Fi, we won’t stay there.',
      ],
      questions: [
        {
          q: 'If you need extra towels, housekeeping ______ them to your room.',
          options: ['brings', 'will bring', 'brought', 'bringing'],
          answer: 1,
          explain: 'Câu điều kiện có thật loại 1: mệnh đề If chia hiện tại đơn, mệnh đề chính dùng will + V.',
        },
        {
          q: '"The air conditioner isn’t working." — "I’m sorry! I ______ a technician right away."',
          options: ['will call', 'called', 'calling', 'call to'],
          answer: 0,
          explain: 'Dùng "will" cho hành động quyết định ngay lúc nói để hỗ trợ khách.',
        },
      ],
    },
    vocabulary: [
      { word: 'reservation', phonetic: '/ˌrez.əˈveɪ.ʃən/', pos: 'noun', meaning: 'đặt phòng trước', example: 'I have a reservation under the name Nguyen.' },
      { word: 'amenities', phonetic: '/əˈmen.ə.tiz/', pos: 'noun (pl.)', meaning: 'tiện nghi khách sạn', example: 'The hotel amenities include a pool and fitness center.' },
      { word: 'housekeeping', phonetic: '/ˈhaʊsˌkiː.pɪŋ/', pos: 'noun', meaning: 'bộ phận buồng phòng', example: 'Could you ask housekeeping to bring two extra pillows?' },
      { word: 'wake-up service', phonetic: '/ˈweɪk ʌp ˈsɜːr.vɪs/', pos: 'noun', meaning: 'dịch vụ gọi báo thức', example: 'I would like to request a wake-up service for 6:00 a.m.' },
      { word: 'suite', phonetic: '/swiːt/', pos: 'noun', meaning: 'phòng hạng sang nhiều gian', example: 'They booked a spacious suite with an ocean view.' },
      { word: 'bell service', phonetic: '/bel ˈsɜːr.vɪs/', pos: 'noun', meaning: 'dịch vụ mang hành lý', example: 'Bell service will bring your suitcases up to room 405.' },
      { word: 'check out', phonetic: '/tʃek aʊt/', pos: 'phrasal verb', meaning: 'trả phòng', example: 'Guests must check out before noon.' },
      { word: 'complimentary', phonetic: '/ˌkɒm.plɪˈmen.tər.i/', pos: 'adj', meaning: 'miễn phí (tặng kèm)', example: 'Wi-Fi and airport shuttle are complimentary.' },
    ],
    listening: {
      title: 'Checking Into the Harbor View Hotel',
      script:
        'Clerk: Good evening! Welcome to the Harbor View Hotel. How may I help you? Guest: Hi, I have a reservation for two nights under Mai Tran. Clerk: Let me check. Yes, a double room with a non-smoking preference. May I see your ID and credit card? Guest: Here you go. By the way, is breakfast included? Clerk: Yes, complimentary breakfast is served from six thirty to ten. If you need extra towels or a wake-up call, just dial zero and we will take care of it right away.',
      dictation: [
        'May I see your passport and credit card, please?',
        'If you need extra hangers, housekeeping will bring them right away.',
        'Would you like to leave a message for Mr. Park?',
      ],
      questions: [
        {
          q: 'How many nights is Mai Tran staying?',
          options: ['One night', 'Two nights', 'Three nights', 'Four nights'],
          answer: 1,
          explain: 'Khách nói: "I have a reservation for two nights."',
        },
        {
          q: 'When is complimentary breakfast served?',
          options: ['6:00 to 9:00', '6:30 to 10:00', '7:00 to 10:30', 'Breakfast is not included'],
          answer: 1,
          explain: 'Nhân viên lễ tân thông báo: "from six thirty to ten."',
        },
      ],
    },
    speaking: [
      {
        title: 'Check Into a Hotel & Request Service',
        prompt: 'Đóng vai khách làm thủ tục nhận phòng và hỏi thêm về Wi-Fi, bữa sáng hoặc nhờ buồng phòng mang thêm gối.',
        phrases: ['I have a reservation under...', 'By the way, is breakfast included?', 'Could someone bring up extra towels?', 'Here you go.'],
        sample:
          'Good afternoon. I have a reservation for three nights under Minh Le. Here is my passport. By the way, what time is check-out, and is Wi-Fi complimentary? Also, could housekeeping bring an extra pillow to my room later? Thank you very much!',
      },
    ],
    reading: {
      title: 'How to Choose the Right Hotel for Your Trip',
      passage:
        'Choosing the right hotel can make a huge difference in your travel experience. Before booking, travelers should think about their main purpose. Business travelers usually prioritize fast Wi-Fi, a quiet workspace, and a convenient location near downtown or the airport.\n\nVacationers, on the other hand, often look for relaxing amenities such as a swimming pool, complimentary breakfast, or ocean views. If you read recent guest reviews carefully, you will quickly spot whether the hotel is clean and whether the staff is helpful. Comparing location, price, and included services ensures you get the best value for your stay.',
      questions: [
        {
          q: 'What do business travelers typically prioritize?',
          options: ['Swimming pools and ocean views', 'Fast Wi-Fi, quiet workspace, and convenient location', 'Free guided city tours', 'Large family suites'],
          answer: 1,
          explain: 'Đoạn 1 nêu rõ 3 ưu tiên của khách công tác: fast Wi-Fi, quiet workspace, convenient location.',
        },
        {
          q: 'Why does the passage recommend reading recent guest reviews?',
          options: ['To find secret discount codes', 'To check cleanliness and staff helpfulness', 'To book flights', 'To cancel reservations'],
          answer: 1,
          explain: 'Đoạn 2 chỉ ra đọc đánh giá gần đây giúp biết khách sạn có sạch và nhân viên có nhiệt tình không.',
        },
      ],
    },
    writing: {
      task: 'Write a paragraph (100–130 words) explaining why you would choose a particular hotel for your next vacation.',
      booster: 'Writing Booster — Avoiding sentence fragments with because/since: Không để mệnh đề "Because..." đứng lẻ một mình thành câu hoàn chỉnh. Hãy gắn nó với mệnh đề chính.',
      targetWords: 100,
      keywords: ['because', 'amenities', 'location', 'will', 'hotel'],
      model:
        'For my next beach vacation, I would choose the Sunrise Bay Hotel because it offers the best balance of comfort and price. First, its location is ideal since it is only a five-minute walk from the beach and local restaurants. Second, the hotel provides excellent amenities, including a rooftop swimming pool, a modern gym, and complimentary breakfast every morning. If I stay there, I will not have to spend extra money on taxis or morning meals. Furthermore, recent online reviews praise the friendly housekeeping staff and spotless rooms. For these reasons, Sunrise Bay Hotel is my top choice.',
    },
  },
  {
    id: 4,
    code: 'Unit 4',
    title: 'Cars and Driving',
    viTitle: 'Xe cộ & Lái xe an toàn',
    level: 'B1',
    goals: [
      'Discuss a car accident',
      'Describe a car problem',
      'Rent a car',
      'Discuss good and bad driving habits',
    ],
    grammar: {
      title: 'Past Continuous vs. Simple Past; Phrasal Verbs with Direct Objects',
      summary:
        'Dùng Past Continuous (was/were + V-ing) cho hành động đang diễn ra trong quá khứ thì hành động khác (Simple Past) xen vào. Với cụm động từ tách được (turn on, drop off, fill up), tân ngữ đại từ (it/them) BẮT BUỘC đứng giữa: "turn it on" (KHÔNG viết "turn on it").',
      examples: [
        'I was driving to work when another car hit my bumper.',
        'Please fill the tank up / fill up the tank / fill it up.',
        'Don’t forget to turn your headlights on at dusk.',
      ],
      questions: [
        {
          q: 'He ______ on his phone when he ran a red light.',
          options: ['talked', 'was talking', 'is talking', 'talks'],
          answer: 1,
          explain: 'Hành động đang diễn ra ("was talking") bị cắt ngang bởi "ran a red light".',
        },
        {
          q: 'Your headlights are still on. Please ______.',
          options: ['turn off them', 'turn them off', 'turning off them', 'off turn them'],
          answer: 1,
          explain: 'Khi tân ngữ là đại từ ("them"), bắt buộc đặt giữa động từ và tiểu từ: turn them off.',
        },
      ],
    },
    vocabulary: [
      { word: 'tailgate', phonetic: '/ˈteɪl.ɡeɪt/', pos: 'verb', meaning: 'bám sát đuôi xe trước', example: 'Aggressive drivers often tailgate on the highway.' },
      { word: 'speed', phonetic: '/spiːd/', pos: 'verb', meaning: 'chạy quá tốc độ', example: 'He got a ticket for speeding in a school zone.' },
      { word: 'headlights', phonetic: '/ˈhed.laɪts/', pos: 'noun (pl.)', meaning: 'đèn pha ô tô', example: 'Turn on your headlights when it rains heavily.' },
      { word: 'windshield', phonetic: '/ˈwɪnd.ʃiːld/', pos: 'noun', meaning: 'kính chắn gió', example: 'A small rock cracked the windshield.' },
      { word: 'drop off', phonetic: '/drɒp ɒf/', pos: 'phrasal verb', meaning: 'trả xe / thả khách xuống', example: 'Where should I drop the rental car off?' },
      { word: 'fill up', phonetic: '/fɪl ʌp/', pos: 'phrasal verb', meaning: 'đổ đầy bình xăng', example: 'Remember to fill up the gas tank before returning the car.' },
      { word: 'defensive driving', phonetic: '/dɪˈfen.sɪv ˈdraɪ.vɪŋ/', pos: 'noun', meaning: 'lái xe phòng vệ an toàn', example: 'Defensive driving helps prevent serious accidents.' },
      { word: 'pay attention', phonetic: '/peɪ əˈten.ʃən/', pos: 'verb phrase', meaning: 'tập trung chú ý', example: 'Good drivers always pay attention to traffic signs.' },
    ],
    listening: {
      title: 'Reporting a Minor Car Accident',
      script:
        'A: Are you okay? What happened to your car? B: I am fine, thanks, just a little shaken. I was driving home in the rain when a red SUV suddenly cut in front of me. I slammed on the brakes, and the car behind me hit my rear bumper. A: I am sorry to hear that! Was anyone hurt? B: Thankfully, no one was injured. The other driver apologized because he was tailgating and could not stop in time.',
      dictation: [
        'I was driving home when another car hit my bumper.',
        'Please remember to fill it up before you drop it off.',
        'Good drivers never text while they are driving.',
      ],
      questions: [
        {
          q: 'What was Speaker B doing when the accident happened?',
          options: ['Parking at a mall', 'Driving home in the rain', 'Renting an SUV', 'Waiting at a gas station'],
          answer: 1,
          explain: 'Người nói B kể: "I was driving home in the rain."',
        },
        {
          q: 'Why couldn’t the driver behind Speaker B stop in time?',
          options: ['His brakes broke', 'He was tailgating', 'His headlights were off', 'He fell asleep'],
          answer: 1,
          explain: 'Người lái phía sau xin lỗi vì "he was tailgating."',
        },
      ],
    },
    speaking: [
      {
        title: 'Compare Good and Bad Drivers',
        prompt: 'Nêu ít nhất 2 thói quen của người lái xe an toàn và 2 thói quen nguy hiểm bạn thường thấy trên đường.',
        phrases: ['Good drivers always...', 'In addition...', 'Bad drivers tend to...', 'Therefore, we should...'],
        sample:
          'Good drivers always pay attention to the road and follow the speed limit. In addition, they keep a safe distance from other vehicles. On the other hand, bad drivers often text on their phones, tailgate, or weave through traffic. Therefore, practicing defensive driving is essential for everyone’s safety.',
      },
    ],
    reading: {
      title: 'Six Tips for Defensive Driving',
      passage:
        'Every year, thousands of road accidents happen because of distraction and impatience. Defensive driving means anticipating dangerous situations and reacting calmly before an accident occurs.\n\nFirst, slow down and obey speed limits, especially in heavy rain or fog. Second, never tailgate—keep at least a three-second gap behind the vehicle ahead so you have time to brake. Third, avoid texting or checking notifications while driving; even two seconds of distraction can be fatal. Finally, stay calm when encountering aggressive drivers. Letting an impatient driver pass is always safer than competing on the road.',
      questions: [
        {
          q: 'According to the article, what is the main idea of defensive driving?',
          options: [
            'Driving as fast as possible to avoid traffic',
            'Anticipating danger and reacting calmly to prevent accidents',
            'Buying the largest SUV available',
            'Honking at impatient drivers',
          ],
          answer: 1,
          explain: 'Đoạn 1 định nghĩa: "anticipating dangerous situations and reacting calmly before an accident occurs."',
        },
        {
          q: 'How much distance should you leave behind the vehicle in front of you?',
          options: ['One car length', 'At least a three-second gap', 'Ten seconds', 'No specific gap'],
          answer: 1,
          explain: 'Đoạn 2 khuyên: "keep at least a three-second gap behind the vehicle ahead."',
        },
      ],
    },
    writing: {
      task: 'Write a paragraph (100–140 words) comparing good and bad driving habits in your city.',
      booster: 'Writing Booster — Connecting words: Sử dụng các từ nối "in addition, furthermore, however, therefore" để liên kết ý mạch lạc.',
      targetWords: 100,
      keywords: ['in addition', 'furthermore', 'however', 'therefore', 'drivers'],
      model:
        'There is a clear difference between safe drivers and careless drivers on city roads. Good drivers always obey traffic signals and check their mirrors before changing lanes. In addition, they slow down near schools and give pedestrians the right of way. Furthermore, they stay patient even during rush hour. However, bad drivers create serious risks every day. Many people speed, tailgate, or look at their smartphones while riding motorbikes or driving cars. Therefore, traffic police should strictly enforce road laws, and every driver should commit to defensive driving to keep our streets safe.',
    },
  },
  {
    id: 5,
    code: 'Unit 5',
    title: 'Personal Care and Appearance',
    viTitle: 'Chăm sóc cá nhân & Ngoại hình',
    level: 'B1',
    goals: [
      'Ask for personal care products in a store',
      'Make a salon or spa appointment',
      'Discuss ways to improve appearance',
      'Define inner and outer beauty',
    ],
    grammar: {
      title: 'Indefinite Quantities (some/any, much/many, a lot of) & Indefinite Pronouns',
      summary:
        'Dùng "many" với danh từ đếm được số nhiều (razors, combs), "much" với danh từ không đếm được (shampoo, sunscreen) trong câu phủ định/nghi vấn, và "a lot of / lots of" cho cả hai. Đại từ bất định: someone/something (khẳng định), anyone/anything (phủ định & nghi vấn), no one/nothing (nghĩa phủ định với động từ khẳng định).',
      examples: [
        'We don’t have much shampoo left, and there aren’t many toothbrushes.',
        'Is there anyone available for a haircut at 3:00?',
        'No one is waiting right now, so I can see you immediately.',
      ],
      questions: [
        {
          q: 'There isn’t ______ sunscreen left in the bottle.',
          options: ['many', 'much', 'a few', 'several'],
          answer: 1,
          explain: '"sunscreen" là danh từ không đếm được, trong câu phủ định dùng "much".',
        },
        {
          q: 'I called the salon, but ______ answered the phone.',
          options: ['anyone', 'no one', 'anything', 'something'],
          answer: 1,
          explain: 'Động từ "answered" ở thể khẳng định nên dùng "no one" để mang nghĩa phủ định.',
        },
      ],
    },
    vocabulary: [
      { word: 'haircut', phonetic: '/ˈher.kʌt/', pos: 'noun', meaning: 'cắt tóc', example: 'I would like to book a haircut for Friday afternoon.' },
      { word: 'manicure', phonetic: '/ˈmæn.ɪ.kjʊr/', pos: 'noun', meaning: 'làm móng tay', example: 'The spa offers a relaxing manicure and massage.' },
      { word: 'sunscreen', phonetic: '/ˈsʌn.skriːn/', pos: 'noun', meaning: 'kem chống nắng', example: 'Apply sunscreen daily to protect your skin.' },
      { word: 'shampoo', phonetic: '/ʃæmˈpuː/', pos: 'noun', meaning: 'dầu gội đầu', example: 'Do you carry any gentle shampoo for dry hair?' },
      { word: 'deodorant', phonetic: '/diˈoʊ.dər.ənt/', pos: 'noun', meaning: 'lăn khử mùi', example: 'Where can I find deodorant in this pharmacy?' },
      { word: 'appointment', phonetic: '/əˈpɔɪnt.mənt/', pos: 'noun', meaning: 'cuộc hẹn', example: 'Let me check if we have an opening for an appointment.' },
      { word: 'inner beauty', phonetic: '/ˌɪn.ər ˈbjuː.ti/', pos: 'noun phrase', meaning: 'vẻ đẹp tâm hồn', example: 'Kindness and confidence reflect true inner beauty.' },
      { word: 'grooming', phonetic: '/ˈɡruː.mɪŋ/', pos: 'noun', meaning: 'việc chăm chút ngoại hình', example: 'Good personal grooming makes a strong first impression.' },
    ],
    listening: {
      title: 'Making a Salon Appointment',
      script:
        'Receptionist: Good morning, Lotus Salon. How can I help you? Customer: Hi, is anyone available for a haircut and shave this Saturday morning? Receptionist: Let me check the schedule. Our stylist Minh is booked until eleven, but someone just canceled at ten thirty. Would that work for you? Customer: Ten thirty is perfect! Also, do you sell any hair conditioner? Receptionist: Yes, we have a lot of natural products at the front desk.',
      dictation: [
        'Is anyone available for a haircut this afternoon?',
        'We do not have much sunscreen left in the store.',
        'True beauty comes from both confidence and kindness.',
      ],
      questions: [
        {
          q: 'What time does the customer book the appointment?',
          options: ['10:00', '10:30', '11:00', 'Saturday afternoon'],
          answer: 1,
          explain: 'Lễ tân nói có người vừa hủy lịch lúc 10:30 và khách đồng ý.',
        },
        {
          q: 'What product does the customer ask about?',
          options: ['Sunscreen', 'Toothpaste', 'Hair conditioner', 'Nail polish'],
          answer: 2,
          explain: 'Khách hỏi: "do you sell any hair conditioner?"',
        },
      ],
    },
    speaking: [
      {
        title: 'Define Inner vs. Outer Beauty',
        prompt: 'Theo bạn, vẻ đẹp bên ngoài hay vẻ đẹp tâm hồn quan trọng hơn? Giải thích quan điểm của bạn.',
        phrases: ['In my opinion...', 'Outer appearance matters because...', 'However, inner beauty is...', 'True attractiveness comes from...'],
        sample:
          'In my opinion, taking care of our appearance is helpful because good grooming shows respect for ourselves and others. However, inner beauty is much more lasting. Kindness, honesty, and a warm smile make someone truly attractive, even after physical trends change.',
      },
    ],
    reading: {
      title: 'Healthy Habits vs. Cosmetic Quick Fixes',
      passage:
        'Advertising often tells people that expensive creams or cosmetic procedures are the only way to look attractive. As a result, many consumers spend a lot of money on products that promise instant results.\n\nDermatologists and health advisors, however, emphasize simple everyday habits. Getting enough sleep, drinking plenty of water, wearing sunscreen outdoors, and exercising regularly improve both skin health and energy levels naturally. While salon treatments can be a nice way to relax, no product can replace a healthy lifestyle and genuine self-confidence.',
      questions: [
        {
          q: 'What do dermatologists recommend for better skin and appearance?',
          options: [
            'Expensive cosmetic procedures only',
            'Sleep, water, sunscreen, and regular exercise',
            'Avoiding all salons forever',
            'Buying advertised instant creams',
          ],
          answer: 1,
          explain: 'Đoạn 2 liệt kê: sleep, water, sunscreen, và regular exercise.',
        },
      ],
    },
    writing: {
      task: 'Write a short formal letter (100–140 words) to a local spa or fitness center asking about their services and prices.',
      booster: 'Writing Booster — Formal Letters: Dùng lời chào trang trọng ("Dear Sir or Madam,"), trình bày rõ mục đích, tránh viết tắt suồng sã, kết thư bằng "Sincerely,".',
      targetWords: 100,
      keywords: ['dear', 'sincerely', 'information', 'services', 'appointment'],
      model:
        'Dear Sir or Madam,\n\nI am writing to request information about the personal care and wellness services offered at your spa. I recently read your advertisement online and was impressed by your natural skincare treatments. Could you please let me know if you offer weekend packages that include a massage and facial care? In addition, I would appreciate it if you could send me your current price list and let me know whether any appointments are available next Saturday morning.\n\nThank you for your time and assistance. I look forward to hearing from you soon.\n\nSincerely,\nMinh Nguyen',
    },
  },
];
