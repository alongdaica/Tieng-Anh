export const UNITS_6_10 = [
  {
    id: 6,
    code: 'Unit 6',
    title: 'Eating Well',
    viTitle: 'Ăn uống lành mạnh & Dinh dưỡng',
    level: 'B1',
    goals: [
      'Talk about food passions',
      'Make an excuse to decline food politely',
      'Discuss lifestyle and diet changes',
      'Describe local dishes',
    ],
    grammar: {
      title: 'Used to / Use to; Negative Yes/No Questions',
      summary:
        'Dùng "used to + V" cho thói quen trong quá khứ nay không còn nữa (phủ định & câu hỏi: didn’t use to / Did you use to...?). Dùng câu hỏi Yes/No phủ định ("Aren’t you hungry?", "Don’t you like seafood?") để bày tỏ sự ngạc nhiên hoặc xác nhận lại thông tin.',
      examples: [
        'I used to drink soda every day, but now I drink green tea.',
        'She didn’t use to eat vegetables when she was a child.',
        'Isn’t this pho delicious? — Yes, it is!',
      ],
      questions: [
        {
          q: 'He ______ fast food three times a week, but now he cooks at home.',
          options: ['use to eat', 'used to eat', 'is used to eat', 'eating'],
          answer: 1,
          explain: 'Thói quen trong quá khứ nay đã thay đổi → used to + V nguyên mẫu.',
        },
        {
          q: 'Did you ______ allergic to shellfish?',
          options: ['used to be', 'use to be', 'be used to', 'using to be'],
          answer: 1,
          explain: 'Trong câu hỏi có trợ động từ "Did", dùng "use to" (không có -d).',
        },
      ],
    },
    vocabulary: [
      { word: 'allergic to', phonetic: '/əˈlɜːr.dʒɪk tuː/', pos: 'adj phrase', meaning: 'bị dị ứng với', example: 'I’ll pass on the shrimp—I am allergic to seafood.' },
      { word: 'on a diet', phonetic: '/ɒn ə ˈdaɪ.ət/', pos: 'phrase', meaning: 'đang ăn kiêng', example: 'Thanks, but I am trying to lose weight on a diet.' },
      { word: 'vegetarian', phonetic: '/ˌvedʒ.əˈter.i.ən/', pos: 'noun / adj', meaning: 'người ăn chay / đồ chay', example: 'Does this restaurant serve vegetarian dishes?' },
      { word: 'crave', phonetic: '/kreɪv/', pos: 'verb', meaning: 'thèm ăn mãnh liệt', example: 'I used to crave sweet snacks late at night.' },
      { word: 'pass on', phonetic: '/pæs ɒn/', pos: 'phrasal verb', meaning: 'từ chối khéo (món ăn)', example: 'I’ll pass on the dessert, thank you.' },
      { word: 'nutritious', phonetic: '/nuːˈtrɪʃ.əs/', pos: 'adj', meaning: 'giàu dinh dưỡng', example: 'Fresh fruit and whole grains are nutritious choices.' },
      { word: 'savory', phonetic: '/ˈseɪ.vər.i/', pos: 'adj', meaning: 'đậm đà, mặn mà (ngon miệng)', example: 'Banh xeo is a crispy, savory Vietnamese pancake.' },
      { word: 'cut back on', phonetic: '/kʌt bæk ɒn/', pos: 'phrasal verb', meaning: 'cắt giảm (đường, muối...)', example: 'My doctor advised me to cut back on sugar.' },
    ],
    listening: {
      title: 'Politely Declining Food at Dinner',
      script:
        'Host: Please help yourself to some fried chicken and creamy pasta! Guest: Everything looks wonderful, thank you. Actually, I will pass on the fried chicken. I am trying to cut back on fatty foods. Host: Oh, I am sorry! Don’t you eat chicken? Guest: I used to eat fried food all the time, but I started eating more vegetables and grilled fish this year. The salad looks delicious—I would love some of that!',
      dictation: [
        'Please help yourself to the salad and grilled fish.',
        'I will pass on the cake because I am cutting back on sugar.',
        'I used to drink sweet milk tea every afternoon.',
      ],
      questions: [
        {
          q: 'Why does the guest decline the fried chicken?',
          options: ['She is allergic to chicken', 'She is cutting back on fatty foods', 'She is already full', 'She dislikes chicken'],
          answer: 1,
          explain: 'Khách giải thích: "I am trying to cut back on fatty foods."',
        },
        {
          q: 'What does the guest choose to eat?',
          options: ['Creamy pasta', 'Fried chicken', 'Salad', 'Cake'],
          answer: 2,
          explain: 'Khách nói: "The salad looks delicious—I would love some of that!"',
        },
      ],
    },
    speaking: [
      {
        title: 'Describe a Local Vietnamese Dish',
        prompt: 'Miêu tả một món ăn Việt Nam bạn yêu thích (nguyên liệu, hương vị, cách ăn) cho người nước ngoài.',
        phrases: ['It is made with...', 'It tastes savory / spicy / sweet...', 'I am crazy about...', 'You definitely have to try...'],
        sample:
          'One Vietnamese dish you definitely have to try is bun cha. It is made with grilled pork, fresh rice noodles, herbs, and a light sweet-and-savory dipping sauce. I am crazy about it because it smells amazing and tastes balanced and fresh.',
      },
    ],
    reading: {
      title: 'How Modern Diets Have Changed',
      passage:
        'Fifty years ago, most families cooked meals from fresh local ingredients and rarely ate out. People used to walk more and eat smaller portions. Today, busy work schedules have led many people to rely on processed snacks, sugary drinks, and fast-food delivery.\n\nAlthough convenient, modern diets high in salt and sugar contribute to heart disease and fatigue. Fortunately, a growing number of young adults are returning to home cooking. Even small changes—such as drinking water instead of soda and adding vegetables to every meal—can make a major impact on long-term health.',
      questions: [
        {
          q: 'How did people’s eating habits fifty years ago differ from today?',
          options: [
            'They ordered more fast food',
            'They cooked fresh local meals and ate smaller portions',
            'They avoided vegetables',
            'They skipped breakfast',
          ],
          answer: 1,
          explain: 'Đoạn 1 nêu rõ 50 năm trước các gia đình nấu từ nguyên liệu tươi và ăn khẩu phần nhỏ hơn.',
        },
      ],
    },
    writing: {
      task: 'Write a persuasive paragraph (100–140 words) comparing past diets with modern eating habits and urging readers to eat healthier.',
      booster: 'Writing Booster — Subordinating conjunctions: Sử dụng "although, even though, because, while" để viết câu phức thuyết phục hơn.',
      targetWords: 100,
      keywords: ['although', 'used to', 'because', 'healthy', 'diet'],
      model:
        'Although fast food is quick and convenient, we should return to the healthier eating habits of the past. Years ago, people used to prepare fresh meals at home with plenty of vegetables and very little processed sugar. Today, because many people have hectic schedules, they often choose fried snacks and sugary beverages. Even though these foods save time, they slowly harm our energy and health. If we plan simple meals in advance and cut back on junk food, we will feel stronger and more focused every day. Making smart choices today is the best investment in our future.',
    },
  },
  {
    id: 7,
    code: 'Unit 7',
    title: 'About Personality',
    viTitle: 'Tính cách & Tâm lý học',
    level: 'B1',
    goals: [
      'Get to know a new friend',
      'Cheer someone up',
      'Discuss personality and its origin',
      'Examine the impact of birth order',
    ],
    grammar: {
      title: 'Gerunds & Infinitives; Gerunds as Objects of Prepositions',
      summary:
        'Một số động từ theo sau bởi V-ing (enjoy, avoid, suggest, feel like), một số theo sau bởi to-V (decide, hope, plan, expect). Sau giới từ (interested in, tired of, excited about, worried about) LUÔN dùng V-ing.',
      examples: [
        'She enjoys meeting outgoing people and avoids arguing.',
        'He decided to join a public speaking club.',
        'I am excited about starting my new English course.',
      ],
      questions: [
        {
          q: 'Are you interested in ______ psychology books?',
          options: ['read', 'to read', 'reading', 'reads'],
          answer: 2,
          explain: 'Sau giới từ "in" luôn dùng danh động từ V-ing (reading).',
        },
        {
          q: 'My sister avoids ______ in front of large crowds because she is shy.',
          options: ['to speak', 'speaking', 'speak', 'spoke'],
          answer: 1,
          explain: 'Động từ "avoid" theo sau bởi V-ing.',
        },
      ],
    },
    vocabulary: [
      { word: 'extrovert', phonetic: '/ˈek.strə.vɜːrt/', pos: 'noun', meaning: 'người hướng ngoại', example: 'As an extrovert, Nam gains energy from socializing.' },
      { word: 'introvert', phonetic: '/ˈɪn.trə.vɜːrt/', pos: 'noun', meaning: 'người hướng nội', example: 'Introverts often prefer quiet conversations with close friends.' },
      { word: 'easygoing', phonetic: '/ˌiː.ziˈɡoʊ.ɪŋ/', pos: 'adj', meaning: 'dễ tính, thoải mái', example: 'Everyone loves working with her because she is so easygoing.' },
      { word: 'optimistic', phonetic: '/ˌɒp.tɪˈmɪs.tɪk/', pos: 'adj', meaning: 'lạc quan', example: 'Try to stay optimistic even when a project gets tough.' },
      { word: 'cheer up', phonetic: '/tʃɪr ʌp/', pos: 'phrasal verb', meaning: 'vui lên, cổ vũ ai đó', example: 'Let’s get some ice cream to cheer you up!' },
      { word: 'birth order', phonetic: '/bɜːrθ ˈɔːr.dər/', pos: 'noun phrase', meaning: 'thứ tự sinh trong gia đình', example: 'Some psychologists study how birth order affects personality.' },
      { word: 'heredity', phonetic: '/həˈred.ə.ti/', pos: 'noun', meaning: 'yếu tố di truyền', example: 'Both heredity and environment shape who we become.' },
      { word: 'reliable', phonetic: '/rɪˈlaɪ.ə.bəl/', pos: 'adj', meaning: 'đáng tin cậy', example: 'A reliable friend always keeps their promises.' },
    ],
    listening: {
      title: 'Cheering Up a Stressed Friend',
      script:
        'A: Hey, you look a little down today. What is wrong? B: I am worried about giving my presentation tomorrow. I am kind of introverted, and I hate speaking in front of big groups. A: I know what you mean! I used to feel nervous too. Why don’t we practice together this evening? You are well prepared and super reliable. B: Thanks! Practicing with you really helps cheer me up.',
      dictation: [
        'I am worried about speaking in front of a large group.',
        'She is very easygoing, optimistic, and reliable.',
        'Both genetics and environment influence our personality.',
      ],
      questions: [
        {
          q: 'Why is Speaker B feeling down?',
          options: ['He failed an exam', 'He is nervous about a presentation tomorrow', 'He lost his phone', 'He argued with a friend'],
          answer: 1,
          explain: 'Người nói B lo lắng về bài thuyết trình ngày mai vì tính hướng nội.',
        },
        {
          q: 'How does Speaker A offer to help?',
          options: ['Give the presentation instead', 'Cancel the class', 'Practice together this evening', 'Write the slides'],
          answer: 2,
          explain: 'Người nói A đề nghị: "Why don’t we practice together this evening?"',
        },
      ],
    },
    speaking: [
      {
        title: 'Describe Your Own Personality',
        prompt: 'Mô tả tính cách của chính bạn (hướng nội hay hướng ngoại, ưu điểm, sở thích dùng Gerund/Infinitive) và xem thứ tự sinh có ảnh hưởng không.',
        phrases: ['I would describe myself as...', 'I enjoy ...ing...', 'I am interested in ...ing...', 'Well, for example...'],
        sample:
          'I would describe myself as an ambivert—I enjoy spending time with close friends, but I also need quiet time to recharge. As the oldest child in my family, I tend to be organized and responsible. I am interested in learning new languages and improving my communication skills.',
      },
    ],
    reading: {
      title: 'Nature vs. Nurture: What Shapes Our Personality?',
      passage:
        'Psychologists have long debated whether personality comes mainly from "nature" (heredity and genetics) or "nurture" (environment, family, and life experiences). Studies of identical twins raised apart show surprising similarities in temperament, suggesting that genes play a significant role.\n\nHowever, environment is equally powerful. Supportive teachers, close friendships, cultural values, and even birth order can influence whether a person becomes cautious, adventurous, or outgoing. Most modern scientists agree that personality is not fixed at birth; rather, it develops continuously through the interaction of our genes and our daily choices.',
      questions: [
        {
          q: 'What do studies of identical twins raised apart suggest?',
          options: [
            'Genes have zero effect on personality',
            'Heredity plays a significant role in temperament',
            'Environment does not matter at all',
            'Twins never share similar traits',
          ],
          answer: 1,
          explain: 'Đoạn 1 nêu: "surprising similarities in temperament, suggesting that genes play a significant role."',
        },
        {
          q: 'What do most modern scientists believe?',
          options: [
            'Personality is completely fixed at birth',
            'Only birth order determines personality',
            'Personality develops from both genes and environment/choices',
            'Only teachers shape personality',
          ],
          answer: 2,
          explain: 'Đoạn 2 kết luận tính cách hình thành qua sự tương tác giữa gen và môi trường/lựa chọn sống.',
        },
      ],
    },
    writing: {
      task: 'Write a paragraph (100–140 words) describing the personality of a friend or family member you admire.',
      booster: 'Writing Booster — Parallel structure: Dùng cấu trúc ngữ pháp đồng dạng khi liệt kê ("She is patient, creative, and optimistic" hoặc "He loves reading, traveling, and cooking").',
      targetWords: 100,
      keywords: ['personality', 'optimistic', 'enjoy', 'reliable', 'admire'],
      model:
        'The person whose personality I admire most is my older sister, Linh. She is warm, optimistic, and remarkably reliable. Whenever anyone in our family faces a difficult problem, Linh stays calm and encourages everyone to look for practical solutions. She enjoys listening to others, sharing thoughtful advice, and helping people feel confident. Even though she has a demanding job, she never complains about working hard. Instead, she stays excited about learning new skills and meeting new friends. Her positive attitude has inspired me to become more patient, organized, and open-minded in my own life.',
    },
  },
  {
    id: 8,
    code: 'Unit 8',
    title: 'The Arts',
    viTitle: 'Nghệ thuật, Bảo tàng & Thủ công mỹ nghệ',
    level: 'B1',
    goals: [
      'Recommend a museum',
      'Ask about and describe art objects',
      'Talk about artistic talent',
      'Discuss your favorite artists',
    ],
    grammar: {
      title: 'The Passive Voice (Present & Past Passive)',
      summary:
        'Dùng câu bị động (be + V3/ed) khi nhấn mạnh vào tác phẩm/đối tượng chịu tác động thay vì người làm. Thêm "by + tác nhân" khi cần nêu tên nghệ sĩ.',
      examples: [
        'The Mona Lisa was painted by Leonardo da Vinci in the 16th century.',
        'These traditional bowls are made of ceramic in Bat Trang village.',
        'When was this museum built?',
      ],
      questions: [
        {
          q: 'This silk painting ______ by a famous Vietnamese artist in 1938.',
          options: ['painted', 'was painted', 'is painting', 'paints'],
          answer: 1,
          explain: 'Tác phẩm chịu hành động vẽ trong quá khứ (1938) → bị động quá khứ đơn (was painted).',
        },
        {
          q: 'Traditional lacquerware trays ______ of wood and natural resin.',
          options: ['are made', 'made', 'is making', 'make'],
          answer: 0,
          explain: 'Sự thật mô tả chất liệu ở hiện tại (số nhiều) → are made.',
        },
      ],
    },
    vocabulary: [
      { word: 'sculpture', phonetic: '/ˈskʌlp.tʃər/', pos: 'noun', meaning: 'tác phẩm điêu khắc', example: 'The bronze sculpture stands in the center of the gallery.' },
      { word: 'ceramic', phonetic: '/səˈræm.ɪk/', pos: 'adj / noun', meaning: 'gốm sứ', example: 'Bat Trang is famous for handmade ceramic vases.' },
      { word: 'masterpiece', phonetic: '/ˈmæs.tər.piːs/', pos: 'noun', meaning: 'kiệt tác', example: 'Starry Night is considered Van Gogh’s masterpiece.' },
      { word: 'abstract', phonetic: '/ˈæb.strækt/', pos: 'adj', meaning: 'trừu tượng', example: 'Abstract paintings use shapes and colors instead of realistic scenes.' },
      { word: 'handicraft', phonetic: '/ˈhæn.di.kræft/', pos: 'noun', meaning: 'đồ thủ công mỹ nghệ', example: 'Tourists love buying local handicrafts as souvenirs.' },
      { word: 'inspired by', phonetic: '/ɪnˈspaɪərd baɪ/', pos: 'phrase', meaning: 'lấy cảm hứng từ', example: 'The artist was inspired by peaceful countryside scenery.' },
      { word: 'be made of', phonetic: '/bi meɪd ɒv/', pos: 'phrase', meaning: 'được làm bằng (chất liệu)', example: 'This decorative figure is made of carved wood.' },
      { word: 'fascinated by', phonetic: '/ˈfæs.ə.neɪ.tɪd baɪ/', pos: 'adj phrase', meaning: 'mê mẩn, bị cuốn hút bởi', example: 'Visitors were fascinated by the intricate gold jewelry.' },
    ],
    listening: {
      title: 'Recommending an Art Museum',
      script:
        'A: If you are visiting Hanoi this weekend, be sure not to miss the Vietnam Fine Arts Museum! B: Really? What is displayed there? A: For one thing, they have an incredible collection of silk and lacquer paintings. Many of the masterpieces were created in the twentieth century and inspired by traditional village life. B: That sounds amazing. What do you think of the sculpture gallery? A: It is breathtaking—some wooden statues are hundreds of years old!',
      dictation: [
        'Be sure not to miss the Fine Arts Museum when you visit.',
        'These traditional ceramic vases are made by hand.',
        'The painting was created by a famous artist in 1938.',
      ],
      questions: [
        {
          q: 'What kinds of paintings are highlighted at the museum?',
          options: ['Digital posters', 'Silk and lacquer paintings', 'Street graffiti', 'Oil portraits only'],
          answer: 1,
          explain: 'Người nói A nhắc tới "an incredible collection of silk and lacquer paintings."',
        },
      ],
    },
    speaking: [
      {
        title: 'Describe a Decorative Object or Artwork',
        prompt: 'Mô tả một món đồ thủ công hoặc bức tranh bạn thích (được làm từ chất liệu gì, ai làm/ở đâu, tại sao bạn thích — dùng câu bị động).',
        phrases: ['It is made of...', 'It was crafted in...', 'Be sure not to miss...', 'For one thing...'],
        sample:
          'I have a decorative ceramic vase on my desk that was made in Bat Trang village. It is painted with blue lotus flowers on a white background. For one thing, I love how delicate the brushwork is, and it reminds me of traditional Vietnamese craftsmanship.',
      },
    ],
    reading: {
      title: 'Are Great Artists Born or Made?',
      passage:
        'When we admire a stunning painting or hear a brilliant violinist, we often say the artist has a "natural gift." Indeed, some children show strong sensitivity to rhythm, color, or proportion at a very young age.\n\nYet art historians point out that talent alone rarely produces masterpieces. Almost every celebrated artist spent thousands of hours practicing techniques, studying earlier masters, and learning from failures. Vincent van Gogh, for instance, produced hundreds of sketches before painting his most famous works. Artistic excellence is usually a combination of curiosity, passion, and disciplined practice.',
      questions: [
        {
          q: 'According to art historians, what is essential in addition to natural talent?',
          options: [
            'Being born into a rich family',
            'Thousands of hours of disciplined practice and learning from failures',
            'Using expensive digital tools',
            'Avoiding other artists’ work',
          ],
          answer: 1,
          explain: 'Đoạn 2 chỉ rõ nghệ sĩ nổi tiếng dành hàng nghìn giờ luyện tập kỹ thuật và học từ thất bại.',
        },
      ],
    },
    writing: {
      task: 'Write a detailed paragraph (100–140 words) describing a piece of art, handicraft, or decorative object you like.',
      booster: 'Writing Booster — Providing supporting details: Thêm chi tiết cụ thể về màu sắc, chất liệu, kích thước, nguồn gốc và cảm xúc để bài mô tả sống động.',
      targetWords: 100,
      keywords: ['made of', 'painted', 'colors', 'traditional', 'art'],
      model:
        'One of my favorite decorative objects is a traditional Vietnamese lacquer painting hanging in my family’s living room. The rectangular panel is made of polished wood and coated with layers of glossy black and deep red lacquer. It was painted by an artisan from Hanoi and depicts a peaceful golden sunset over Ha Long Bay. Tiny pieces of crushed eggshell were carefully inlaid to create the sparkling light on the water. Whenever guests visit our house, they are immediately fascinated by its rich colors and smooth texture. For me, this artwork is not only beautiful decoration but also a proud symbol of our culture.',
    },
  },
  {
    id: 9,
    code: 'Unit 9',
    title: 'Living in Cyberspace',
    viTitle: 'Công nghệ số & Cuộc sống trực tuyến',
    level: 'B1',
    goals: [
      'Troubleshoot a computer problem',
      'Compare product features',
      'Describe how you use the Internet',
      'Discuss the impact of the Internet',
    ],
    grammar: {
      title: 'The Infinitive of Purpose; Comparisons with as ... as',
      summary:
        'Dùng "to + V" (in order to) để chỉ mục đích ("I use apps to practice English"). Dùng "(just / almost / not quite / not nearly) as + adj/adv + as" để so sánh ngang bằng hoặc không bằng.',
      examples: [
        'Click the cloud icon to back up your files.',
        'This lightweight laptop is just as fast as my desktop computer.',
        'My old phone is not nearly as reliable as the new model.',
      ],
      questions: [
        {
          q: 'She downloaded a flashcard app ______ new vocabulary every morning.',
          options: ['review', 'to review', 'reviewing', 'reviewed'],
          answer: 1,
          explain: 'Dùng động từ nguyên mẫu có "to" (to review) để diễn tả mục đích.',
        },
        {
          q: 'The budget tablet is good, but it is not quite ______ the flagship model.',
          options: ['as fast as', 'faster as', 'as faster than', 'so fast than'],
          answer: 0,
          explain: 'Cấu trúc so sánh: not quite as + tính từ + as.',
        },
      ],
    },
    vocabulary: [
      { word: 'troubleshoot', phonetic: '/ˈtrʌb.əl.ʃuːt/', pos: 'verb', meaning: 'khắc phục sự cố kỹ thuật', example: 'Could you help me troubleshoot my Wi-Fi connection?' },
      { word: 'crash', phonetic: '/kræʃ/', pos: 'verb', meaning: 'bị treo, sập (máy tính/ứng dụng)', example: 'My browser crashed before I saved the document.' },
      { word: 'back up', phonetic: '/bæk ʌp/', pos: 'phrasal verb', meaning: 'sao lưu dữ liệu', example: 'Always back up your important files to the cloud.' },
      { word: 'scroll down', phonetic: '/skroʊl daʊn/', pos: 'phrasal verb', meaning: 'cuộn trang xuống', example: 'Scroll down to read the user reviews.' },
      { word: 'click on', phonetic: '/klɪk ɒn/', pos: 'phrasal verb', meaning: 'nhấp chuột vào', example: 'Click on the link to download the worksheet.' },
      { word: 'cybersecurity', phonetic: '/ˌsaɪ.bər.sɪˈkjʊr.ə.ti/', pos: 'noun', meaning: 'an ninh mạng', example: 'Strong passwords are essential for cybersecurity.' },
      { word: 'reliable', phonetic: '/rɪˈlaɪ.ə.bəl/', pos: 'adj', meaning: 'ổn định, đáng tin cậy', example: 'We need a reliable internet connection for online classes.' },
      { word: 'addicted to', phonetic: '/əˈdɪk.tɪd tuː/', pos: 'adj phrase', meaning: 'nghiện (mạng xã hội, game...)', example: 'Some teenagers feel addicted to scrolling short videos.' },
    ],
    listening: {
      title: 'Troubleshooting a Frozen Laptop',
      script:
        'A: Hey, could you take a look at my laptop? The screen just froze while I was editing my report, and I am worried I will lose everything! B: Don’t worry—it happens sometimes. Why don’t you wait a few seconds first? If it still doesn’t respond, press Control, Alt, and Delete to close the frozen app. A: Okay, it closed! Luckily, I use cloud storage to back up my documents automatically. B: Smart move! Cloud backup is just as important as antivirus software.',
      dictation: [
        'Could you take a look at my computer for a minute?',
        'Why do you not try restarting the browser first?',
        'This new tablet is not nearly as heavy as my old laptop.',
      ],
      questions: [
        {
          q: 'What problem did Speaker A have?',
          options: ['Forgot her password', 'Her laptop screen froze', 'Lost her charger', 'Deleted her email'],
          answer: 1,
          explain: 'Người nói A báo: "The screen just froze while I was editing my report."',
        },
        {
          q: 'Why didn’t Speaker A lose her report?',
          options: ['She printed it', 'She uses cloud storage to back up files', 'She emailed it yesterday', 'It was already submitted'],
          answer: 1,
          explain: 'Cô ấy dùng cloud storage để tự động sao lưu tài liệu.',
        },
      ],
    },
    speaking: [
      {
        title: 'Compare Two Tech Devices',
        prompt: 'So sánh điện thoại thông minh và máy tính xách tay trong việc học tiếng Anh (dùng "as ... as" và "to + V").',
        phrases: ['I use my smartphone to...', 'However, a phone is not quite as comfortable as...', 'A laptop is just as useful for...'],
        sample:
          'I use my smartphone to listen to English podcasts and review flashcards on the bus. However, a phone screen is not nearly as comfortable as a laptop for writing essays or reading long articles. Using both devices together helps me study much more effectively.',
      },
    ],
    reading: {
      title: 'Benefits and Challenges of Living Online',
      passage:
        'The Internet has transformed how we learn, work, and stay connected. With a single click, students can access online libraries, practice English with native speakers worldwide, and collaborate on group projects from home. Online banking and shopping also save hours every week.\n\nAt the same time, constant connectivity brings real challenges. Distracting notifications reduce our focus, fake news spreads rapidly, and online scams threaten personal privacy. To enjoy the benefits of cyberspace safely, users must verify information sources, protect their passwords, and schedule regular screen-free breaks.',
      questions: [
        {
          q: 'Which challenge of the Internet is NOT mentioned in the passage?',
          options: ['Distracting notifications', 'Fake news', 'Online scams', 'High electricity bills'],
          answer: 3,
          explain: 'Đoạn 2 nhắc tới distracting notifications, fake news, online scams — không nhắc hóa đơn tiền điện.',
        },
      ],
    },
    writing: {
      task: 'Write a short essay or well-structured paragraph (120–160 words) evaluating the benefits and problems of the Internet for students.',
      booster: 'Writing Booster — Organizing ideas: Tách rõ luận điểm tích cực và tiêu cực bằng các từ chuyển ý ("First, Moreover, On the other hand, In conclusion").',
      targetWords: 120,
      keywords: ['internet', 'benefits', 'however', 'students', 'conclusion'],
      model:
        'The Internet plays an essential role in modern student life, bringing both remarkable benefits and noticeable drawbacks. First, students use the Internet to search for academic resources, watch educational videos, and practice foreign languages anytime. Moreover, online tools make teamwork faster and easier than ever before. However, spending too much time online also creates serious problems. Many students get distracted by social media notifications, which reduces their concentration and sleep quality. In addition, not all websites provide accurate information. In conclusion, the Internet is a powerful learning tool as long as students manage their screen time wisely and verify what they read.',
    },
  },
  {
    id: 10,
    code: 'Unit 10',
    title: 'Ethics and Values',
    viTitle: 'Đạo đức, Trung thực & Giá trị sống',
    level: 'B1',
    goals: [
      'Discuss ethical choices',
      'Return someone’s property',
      'Express personal values',
      'Discuss acts of kindness and honesty',
    ],
    grammar: {
      title: 'The Unreal Conditional (2nd Conditional); Possessive Pronouns / Whose',
      summary:
        'Dùng câu điều kiện loại 2 cho tình huống giả định không có thật ở hiện tại: If + Past Simple (were), would/could + V ("If I found a wallet, I would return it"). Đại từ sở hữu (mine, yours, his, hers, ours, theirs) đứng độc lập thay thế cho tính từ sở hữu + danh từ.',
      examples: [
        'What would you do if a cashier gave you too much change?',
        'If I were you, I would tell the manager immediately.',
        'Whose phone is this? — I think it is hers, not mine.',
      ],
      questions: [
        {
          q: 'If I ______ a wallet on the street, I would take it to the police station.',
          options: ['find', 'found', 'will find', 'finding'],
          answer: 1,
          explain: 'Câu điều kiện giả định loại 2: mệnh đề If chia quá khứ đơn (found).',
        },
        {
          q: 'Excuse me, I think you dropped this scarf. Is it ______?',
          options: ['your', 'yours', 'you', 'yourself'],
          answer: 1,
          explain: 'Đứng cuối câu không có danh từ đi kèm → dùng đại từ sở hữu "yours".',
        },
      ],
    },
    vocabulary: [
      { word: 'honesty', phonetic: '/ˈɒn.ə.sti/', pos: 'noun', meaning: 'sự trung thực', example: 'Honesty is the foundation of trust in any friendship.' },
      { word: 'ethical', phonetic: '/ˈeθ.ɪ.kəl/', pos: 'adj', meaning: 'thuộc về đạo đức, đúng đắn', example: 'Returning the extra change was the ethical thing to do.' },
      { word: 'dilemma', phonetic: '/dɪˈlem.ə/', pos: 'noun', meaning: 'tình huống tiến thoái lưỡng nan', example: 'Finding an expensive watch put him in an ethical dilemma.' },
      { word: 'undercharged', phonetic: '/ˌʌn.dərˈtʃɑːrdʒd/', pos: 'adj / verb', meaning: 'tính thiếu tiền (cho khách)', example: 'The cashier undercharged me, so I pointed out the mistake.' },
      { word: 'property', phonetic: '/ˈprɒp.ər.ti/', pos: 'noun', meaning: 'tài sản, đồ đạc của ai đó', example: 'We should always respect other people’s property.' },
      { word: 'don’t mention it', phonetic: '/doʊnt ˈmen.ʃən ɪt/', pos: 'phrase', meaning: 'không có gì đâu (đáp lại lời cảm ơn)', example: '"Thanks for returning my keys!" — "Don’t mention it."' },
      { word: 'conscience', phonetic: '/ˈkɒn.ʃəns/', pos: 'noun', meaning: 'lương tâm', example: 'Doing the right thing gives you a clear conscience.' },
      { word: 'generous', phonetic: '/ˈdʒen.ər.əs/', pos: 'adj', meaning: 'hào phóng, rộng lượng', example: 'The grateful owner offered a generous reward.' },
    ],
    listening: {
      title: 'Returning a Lost Wallet',
      script:
        'A: Excuse me! Did you drop this leather wallet near the coffee counter? B: Oh my goodness! Let me check my bag—yes, that is mine! My ID and bank cards are all inside. Thank you so much! A: Don’t mention it. I saw it fall out of your coat pocket when you stood up. B: You are so kind and honest. If I had lost this before my flight, I would have been in huge trouble. Please let me buy you a coffee! A: That is really nice of you, but I am just glad I could help.',
      dictation: [
        'If a cashier gave me too much change, I would return it.',
        'Excuse me, I think this notebook is yours.',
        'Thank you so much for your honesty! Do not mention it.',
      ],
      questions: [
        {
          q: 'Where did Speaker A find the wallet?',
          options: ['On a bus', 'Near the coffee counter', 'In the hotel lobby', 'Inside a taxi'],
          answer: 1,
          explain: 'Người nói A hỏi: "Did you drop this leather wallet near the coffee counter?"',
        },
        {
          q: 'How does Speaker B express gratitude?',
          options: ['Offers to buy Speaker A a coffee', 'Gives Speaker A a watch', 'Writes a letter', 'Calls the police'],
          answer: 0,
          explain: 'Chủ ví nói: "Please let me buy you a coffee!"',
        },
      ],
    },
    speaking: [
      {
        title: 'Discuss an Ethical Choice',
        prompt: 'Bạn sẽ làm gì nếu thu ngân thối thừa 200.000 đồng hoặc bạn nhặt được điện thoại bị rơi? (Dùng câu điều kiện loại 2 "If I..., I would...").',
        phrases: ['If I found..., I would...', 'On the one hand...', 'On the other hand...', 'I could not keep it because...'],
        sample:
          'If a cashier gave me too much change, I would immediately return the extra money. On the one hand, someone might be tempted to keep it. On the other hand, the cashier might have to pay for the mistake out of their own salary. Returning it keeps my conscience clear.',
      },
    ],
    reading: {
      title: 'Small Acts of Honesty Matter',
      passage:
        'Last month, a university student in Da Nang found an envelope containing a large amount of cash and hospital documents on a bench. Although the student was working part-time to pay tuition, he did not hesitate. He immediately brought the envelope to the nearest police station.\n\nHours later, an anxious father arrived to claim the money, which was meant for his child’s surgery. Overwhelmed with relief, he offered a cash reward, but the student politely declined, saying, "If I were in your shoes, I would hope someone did the same for me." Stories like this remind us that everyday integrity strengthens the entire community.',
      questions: [
        {
          q: 'What did the student do with the envelope he found?',
          options: [
            'He kept half of it for tuition',
            'He brought it to the nearest police station',
            'He left it on the bench',
            'He posted it on social media only',
          ],
          answer: 1,
          explain: 'Đoạn 1 nêu: "He immediately brought the envelope to the nearest police station."',
        },
        {
          q: 'Why did the student decline the reward?',
          options: [
            'He was in a hurry',
            'He felt it was the right thing anyone would hope for in that situation',
            'The father did not have enough money',
            'The police told him to refuse',
          ],
          answer: 1,
          explain: 'Sinh viên nói: "If I were in your shoes, I would hope someone did the same for me."',
        },
      ],
    },
    writing: {
      task: 'Write a paragraph (120–160 words) discussing what you would do in an ethical dilemma, showing both sides before stating your final choice.',
      booster: 'Writing Booster — Presenting both sides: Dùng cặp cấu trúc "On the one hand, ... On the other hand, ..." để phân tích cân bằng trước khi chốt quan điểm.',
      targetWords: 120,
      keywords: ['on the one hand', 'on the other hand', 'would', 'honest', 'if'],
      model:
        'Imagine finding a brand-new smartphone on an empty bus seat with no one else around. What would you do? On the one hand, some people might think that keeping it is harmless because nobody saw them pick it up. They might even feel tempted if they need a better phone themselves. On the other hand, losing a phone causes tremendous stress since it holds personal photos, contacts, and important work files. If I found someone’s phone, I would turn it in to the bus driver or wait for the owner to call. In the end, protecting my honesty and helping another person feel relieved is worth far more than any expensive device.',
    },
  },
];
