export const LISTENING_1_5 = {
  1: {
    title: 'Meeting an Old Colleague in Hanoi',
    duration: '~2.5 phút',
    script: `Host: Welcome back to our Travel Stories podcast. Today, we are talking with Leon and Linh, who unexpectedly met at an international technology conference in Hanoi last week. Leon, can you tell us how you ran into Linh?

Leon: Sure! I was waiting near the coffee station in the hotel lobby when I noticed a woman carrying a blue tote bag with a Tokyo logo on it. She looked very familiar, so I walked over and said, "Haven't we met somewhere before?" At first, she looked surprised because she wasn't sure who I was. Then I mentioned the IT workshop we attended in Singapore two years ago, and she immediately remembered my name.

Linh: That's right! I felt a little embarrassed because I had completely forgotten his last name. When we realized we had both come to Hanoi for the same conference, we decided to keep in touch and catch up over dinner. Since it was Leon's very first time visiting Vietnam, I offered to show him around the Old Quarter.

Leon: And it was truly fascinating! We walked past the lake at sunset, tried steaming bowls of pho, and talked about cultural differences in greetings. Back home in Mexico, people often hug or shake hands firmly when meeting friends. Before this trip, I had never realized how important it is in many Asian countries to gesture "come here" with the palm facing down instead of up.

Linh: I also reminded Leon to avoid using only one hand when giving or receiving a business card from older colleagues. Using both hands shows genuine respect.

Leon: Honestly, I have traveled to eight different countries so far, but I have never felt so welcomed. Next year, the conference will be held in Tokyo, and we have already promised to meet again there.`,
    blanks: [
      { before: 'Leon met Linh unexpectedly at a technology', after: 'in Hanoi last week.', answer: 'conference', accept: ['conference'], clue: 'hội nghị (c...)' },
      { before: 'At first, Leon noticed Linh carrying a blue', after: 'bag with a Tokyo logo.', answer: 'tote', accept: ['tote'], clue: 'túi vải (t...)' },
      { before: 'Two years ago, they attended an IT', after: 'together in Singapore.', answer: 'workshop', accept: ['workshop'], clue: 'buổi hội thảo (w...)' },
      { before: 'Since it was Leon’s first visit, Linh offered to show him around the Old', after: '.', answer: 'Quarter', accept: ['quarter', 'Quarter'], clue: 'Phố Cổ (Q...)' },
      { before: 'In many Asian countries, people gesture "come here" with the palm facing', after: '.', answer: 'down', accept: ['down'], clue: 'hướng xuống (d...)' },
      { before: 'Using both', after: 'when exchanging business cards shows genuine respect.', answer: 'hands', accept: ['hands'], clue: 'cả hai tay (h...)' },
    ],
  },
  2: {
    title: 'Planning a Movie Night & Debating Genres',
    duration: '~2.5 phút',
    script: `Mai: Hey David, I am so sorry I am late! I left my apartment half an hour ago, but I got completely stuck in traffic near the bridge because of a sudden thunderstorm. How long have you been waiting here in front of the cinema?

David: That is totally fine, Mai. I have only been waiting since six thirty, so about twenty minutes. Actually, I used the extra time to look at tonight's showtimes and check the online reviews from viewers.

Mai: Great! What movies are playing right now? I haven't been to the movie theater for almost three months because I have been so busy with my midterm exams.

David: Well, there is a brand-new action thriller starting at seven fifteen. Everyone on social media says the special effects are unbelievable, and the chase scenes are nonstop.

Mai: Hmm, to tell you the truth, I would rather not watch anything too violent tonight. After a stressful week of studying, I would much rather see something light, funny, or meaningful.

David: I completely understand! Actually, there is also an animated comedy called Sunny Skies at seven forty-five. Critics describe it as both hilarious and heartwarming. Plus, there is a thought-provoking documentary about ocean explorers at eight o'clock, though it might be a bit slow for a Friday night.

Mai: The animated comedy sounds perfect! We have not laughed out loud together for ages. Oh, how much do I owe you for the tickets? I can transfer it right now.

David: Don't worry about it yet—I haven't bought them yet because I wanted to ask which seats you prefer. Would you rather sit near the middle row or toward the back?

Mai: Definitely the middle row! And let's grab a large bucket of buttered popcorn before the previews begin.`,
    blanks: [
      { before: 'Mai was late because she got stuck in', after: 'near the bridge.', answer: 'traffic', accept: ['traffic'], clue: 'kẹt xe (t...)' },
      { before: 'David has been waiting outside the cinema', after: 'six thirty.', answer: 'since', accept: ['since'], clue: 'kể từ mốc thời gian (s...)' },
      { before: 'Mai hasn’t been to the theater for almost three', after: '.', answer: 'months', accept: ['months'], clue: 'tháng (m...)' },
      { before: 'She would rather not watch anything too', after: 'tonight.', answer: 'violent', accept: ['violent'], clue: 'bạo lực (v...)' },
      { before: 'Critics describe the animated comedy as both', after: 'and heartwarming.', answer: 'hilarious', accept: ['hilarious'], clue: 'rất hài hước (h...)' },
      { before: 'They decide to sit in the', after: 'row and buy popcorn.', answer: 'middle', accept: ['middle'], clue: 'hàng giữa (m...)' },
    ],
  },
  3: {
    title: 'Checking Into a Coastal Resort Hotel',
    duration: '~2.5 phút',
    script: `Receptionist: Good evening and welcome to the Ocean Breeze Resort! How may I assist you today?

Guest: Good evening. I have a reservation for three nights under the name Minh Nguyen. I booked a deluxe double room online about two weeks ago.

Receptionist: Let me check our system right away. Ah, yes, Mr. Nguyen! One deluxe double room with a non-smoking preference and an ocean view. May I please see your passport and a credit card for the security deposit?

Guest: Of course, here you go. By the way, could you remind me what amenities are included in my stay? I read the recent guest reviews, and many people praised the breakfast buffet and the pool area.

Receptionist: Certainly! Complimentary breakfast is served daily from six thirty to ten o'clock on the second floor. Our rooftop swimming pool and fitness center are open until ten p.m., and high-speed Wi-Fi is completely free throughout the hotel. If you book a massage at our spa before noon tomorrow, you will receive a twenty percent discount.

Guest: That sounds wonderful! Also, I have an early business call tomorrow morning. Could I request a wake-up service for six fifteen a.m.?

Receptionist: No problem at all! I will schedule that for you immediately. And if you need extra pillows, towels, or hangers, just dial zero for housekeeping and someone will bring them up right away. Our bell service will now help carry your suitcases to room 804.

Guest: Thank you so much. Oh, one last question—what time is check-out on Sunday?

Receptionist: Standard check-out is at noon, sir. If you need to stay later, please let the front desk know in advance and we will do our best to arrange it. Enjoy your stay!`,
    blanks: [
      { before: 'Minh Nguyen has a reservation for', after: 'nights at the resort.', answer: 'three', accept: ['three', '3'], clue: 'số đêm (t...)' },
      { before: 'He booked a deluxe double room with a', after: 'preference.', answer: 'non-smoking', accept: ['non-smoking', 'nonsmoking'], clue: 'không hút thuốc (n...)' },
      { before: 'Complimentary', after: 'is served from 6:30 to 10:00 a.m.', answer: 'breakfast', accept: ['breakfast'], clue: 'bữa sáng (b...)' },
      { before: 'Booking a spa massage before noon gives guests a twenty percent', after: '.', answer: 'discount', accept: ['discount'], clue: 'giảm giá (d...)' },
      { before: 'Minh asks for a', after: 'service for 6:15 tomorrow morning.', answer: 'wake-up', accept: ['wake-up', 'wakeup', 'wake up'], clue: 'gọi báo thức (w...)' },
      { before: 'Standard', after: 'time on Sunday is at noon.', answer: 'check-out', accept: ['check-out', 'checkout', 'check out'], clue: 'trả phòng (c...)' },
    ],
  },
  4: {
    title: 'Road Safety Report & A Rainy Evening Accident',
    duration: '~2.5 phút',
    script: `Reporter: Good morning, everyone. On today's Safe Roads segment, we are speaking with Tom, who recently experienced a minor car accident on his way home from work. Tom, what actually happened that evening?

Tom: It was last Thursday around seven p.m., and it was pouring rain. I turned my headlights on because visibility was terrible. I was driving slowly down Main Street when a silver pickup truck suddenly changed lanes right in front of me without using a blinker. I immediately slammed on the brakes to avoid hitting it.

Reporter: That sounds terrifying! Did the car behind you manage to stop in time?

Tom: Unfortunately, no. The driver behind me was tailgating much too closely and looking down at his phone while driving. He couldn't brake fast enough, so his car bumped into my rear bumper. Thankfully, neither of us was injured because we were both wearing our seatbelts.

Reporter: What did you do right after the crash?

Tom: I turned on my hazard lights, moved to the side of the road, and called the traffic police. The other driver apologized sincerely and admitted he wasn't paying attention. Later, I had to rent a compact sedan while the mechanic repaired mine.

Reporter: And do you have any advice for listeners based on what happened?

Tom: Yes! First, always practice defensive driving, especially in bad weather. Keep at least a three-second distance behind the vehicle ahead of you. Second, put your phone away—no text message is worth risking a life. And finally, if you ever rent a car, remember to fill the gas tank up before you drop it off!`,
    blanks: [
      { before: 'Tom turned his', after: 'on because it was pouring rain.', answer: 'headlights', accept: ['headlights'], clue: 'đèn pha ô tô (h...)' },
      { before: 'A silver pickup truck changed', after: 'suddenly without using a blinker.', answer: 'lanes', accept: ['lanes'], clue: 'làn đường (l...)' },
      { before: 'The driver behind Tom was', after: 'too closely and checking his phone.', answer: 'tailgating', accept: ['tailgating'], clue: 'bám sát đuôi xe (t...)' },
      { before: 'Neither driver was injured because both were wearing their', after: '.', answer: 'seatbelts', accept: ['seatbelts', 'seat belts', 'seatbelt'], clue: 'dây an toàn (s...)' },
      { before: 'Tom recommends keeping at least a three-second', after: 'behind the car ahead.', answer: 'distance', accept: ['distance'], clue: 'khoảng cách (d...)' },
      { before: 'Remember to fill the gas tank up before you', after: 'it off.', answer: 'drop', accept: ['drop'], clue: 'trả xe (d...)' },
    ],
  },
  5: {
    title: 'Inside the Lotus Wellness & Skincare Clinic',
    duration: '~2.5 phút',
    script: `Interviewer: Today we are joined by Dr. Lan, a dermatologist with fifteen years of experience. Doctor, so many people spend a lot of money on creams and salon treatments. Do we really need expensive products to look our best?

Dr. Lan: Not at all! In fact, advertising often convinces consumers that instant cosmetic fixes are the only way to look attractive. However, when I talk to patients, I remind them that simple everyday habits matter much more than anything sitting on a luxury shelf.

Interviewer: What are the most important habits you recommend?

Dr. Lan: First, apply sunscreen every single morning—even when it is cloudy. Sun protection prevents early wrinkles and keeps your skin healthy. Second, drink plenty of water and get at least seven hours of sleep each night. There isn't much magic in a bottle if you are constantly exhausted.

Interviewer: What about people who enjoy visiting a salon or spa for a haircut, manicure, or facial care?

Dr. Lan: Oh, there is nothing wrong with treating yourself! Good personal grooming helps you feel confident and relaxed. Just make sure you check whether a salon has gentle products without harsh chemicals. Last weekend, I called a local spa and asked if anyone was available for a relaxing herbal massage, and it was a wonderful way to recharge after a busy week.

Interviewer: Finally, how do you define true beauty?

Dr. Lan: Outer appearance fades over time, so no one should judge themselves solely by trends. True attractiveness always combines healthy habits with inner beauty—kindness, honesty, and a warm smile.`,
    blanks: [
      { before: 'Dr. Lan has worked as a', after: 'for fifteen years.', answer: 'dermatologist', accept: ['dermatologist'], clue: 'bác sĩ da liễu (d...)' },
      { before: 'Simple everyday habits matter more than expensive cosmetic', after: '.', answer: 'fixes', accept: ['fixes', 'products'], clue: 'biện pháp tức thời (f...)' },
      { before: 'You should apply', after: 'every morning, even on cloudy days.', answer: 'sunscreen', accept: ['sunscreen'], clue: 'kem chống nắng (s...)' },
      { before: 'Dr. Lan advises getting at least', after: 'hours of sleep each night.', answer: 'seven', accept: ['seven', '7'], clue: 'số giờ ngủ (s...)' },
      { before: 'Good personal', after: 'helps people feel confident and relaxed.', answer: 'grooming', accept: ['grooming'], clue: 'chăm chút ngoại hình (g...)' },
      { before: 'Inner beauty includes kindness,', after: ', and a warm smile.', answer: 'honesty', accept: ['honesty'], clue: 'sự trung thực (h...)' },
    ],
  },
};
