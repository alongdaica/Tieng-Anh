export const LISTENING_EXTRA_1_5 = {
  1: [
    {
      title: 'Greeting a Foreign Visitor at the Airport',
      duration: '~2.2 phút',
      script: `Nam: Excuse me, are you Ms. Clara Fernandez from Madrid? I am Nam from the Hanoi Design Studio.

Clara: Yes, that is me! It is so nice to finally meet you in person, Nam. Thank you for coming all the way to the airport to pick me up.

Nam: My pleasure! How was your flight? I know traveling from Spain to Vietnam takes quite a long time.

Clara: Honestly, it was exhausting. I had a four-hour layover in Doha, and I have not slept well since yesterday morning. Still, I am very excited because I have never been to Southeast Asia before.

Nam: Then let me help you with your suitcase. My car is parked right outside Gate 3. While we drive to the hotel, I can give you a quick introduction to local customs so you feel comfortable during your visit.

Clara: I would really appreciate that! Back in Spain, friends usually kiss on both cheeks when greeting each other. Should I shake hands here?

Nam: In business settings, a polite handshake with a warm smile is always appropriate. With older relatives or senior directors, people often nod their head slightly or bow a little to show respect. Oh, and if someone invites you to their home, it is polite to remove your shoes at the front door.

Clara: That is so good to know! Also, should I bring a small gift when I visit your director's office tomorrow?

Nam: A box of local sweets or tea from Madrid would be a lovely gesture. By the way, have you exchanged any money yet?

Clara: Not yet! Could we stop at the currency counter before heading to the car?

Nam: Of course, it is right behind the information desk.`,
      blanks: [
        { before: 'Clara traveled from Madrid and Nam works at the Hanoi Design', after: '.', answer: 'Studio', accept: ['studio', 'Studio'], clue: 'xưởng thiết kế (S...)' },
        { before: 'During her trip, Clara had a four-hour', after: 'in Doha.', answer: 'layover', accept: ['layover'], clue: 'thời gian quá cảnh (l...)' },
        { before: 'In Spain, friends usually kiss on both', after: 'when greeting each other.', answer: 'cheeks', accept: ['cheeks'], clue: 'má (c...)' },
        { before: 'When visiting someone’s home in Vietnam, it is polite to remove your', after: 'at the door.', answer: 'shoes', accept: ['shoes'], clue: 'giày (s...)' },
        { before: 'Nam suggests bringing a box of local sweets or', after: 'as a gift.', answer: 'tea', accept: ['tea'], clue: 'trà (t...)' },
        { before: 'Clara wants to stop at the currency counter to exchange', after: '.', answer: 'money', accept: ['money'], clue: 'tiền (m...)' },
      ],
    },
    {
      title: 'Small Talk at a Language Exchange Café',
      duration: '~2.2 phút',
      script: `Hannah: Hi, is anyone sitting in this chair? I think we signed up for the same English conversation table tonight.

Kenji: Not at all, please have a seat! My name is Kenji. I moved here from Osaka about three months ago to study architecture.

Hannah: Nice to meet you, Kenji! I am Hannah, and I actually graduated in graphic design last year. How are you finding life in the city so far?

Kenji: I love the energy and the street food, though crossing the busy streets still makes me nervous! Have you ever visited Japan?

Hannah: Yes, I went to Kyoto two summers ago to see the temples and traditional gardens. I have not visited Osaka yet, though everyone tells me the food there is amazing.

Kenji: Oh, you definitely have to go next time! In Osaka, people are famous for being very friendly and joking around a lot. Wait, before we start the activity, I always forget—do people here call teachers by their first name or last name?

Hannah: Usually students use titles like Mr. or Ms. followed by the last name, or simply say Teacher. Calling a professor only by their first name can sound too casual.

Kenji: Good thing I asked! Oh, look, the organizer is ringing a small bell to gather everyone. We are supposed to ask each other about the most surprising cultural habit we have ever noticed.

Hannah: That is easy! In my country, people rarely talk to strangers in elevators, whereas my roommate from Brazil starts a cheerful conversation every single morning.

Kenji: That sounds wonderfully warm. Let me order an iced coffee before our group starts sharing.`,
      blanks: [
        { before: 'Kenji moved from Osaka three months ago to study', after: '.', answer: 'architecture', accept: ['architecture'], clue: 'kiến trúc (a...)' },
        { before: 'Hannah graduated in graphic', after: 'last year.', answer: 'design', accept: ['design'], clue: 'thiết kế (d...)' },
        { before: 'Hannah visited', after: 'two summers ago to see the temples.', answer: 'Kyoto', accept: ['kyoto', 'Kyoto'], clue: 'thành phố cổ Nhật (K...)' },
        { before: 'Calling a professor only by their first name can sound too', after: '.', answer: 'casual', accept: ['casual'], clue: 'suồng sã / thoải mái quá (c...)' },
        { before: 'The organizer rings a small', after: 'to gather everyone.', answer: 'bell', accept: ['bell'], clue: 'chuông (b...)' },
        { before: 'Kenji wants to order an iced', after: 'before the group begins.', answer: 'coffee', accept: ['coffee'], clue: 'cà phê (c...)' },
      ],
    },
    {
      title: 'Reconnecting With a Former Classmate',
      duration: '~2.2 phút',
      script: `Minh: Wait a second—are you Trang from Professor Lee's chemistry class? I haven't seen you since graduation!

Trang: Minh! Oh, what a wonderful surprise! I barely recognized you with those new glasses. How long has it been—almost four years?

Minh: Right, four years already! What have you been doing since then? Last time we talked, you were thinking about working in a hospital lab.

Trang: I actually worked at a medical center for two years, and then I switched to teaching high school science. Honestly, I love explaining experiments to teenagers much more than staring at spreadsheets all day.

Minh: That suits your personality so well! You always had so much patience when helping the rest of us study before exams. I ended up joining a green energy startup downtown as a project coordinator.

Trang: Sounds exciting! Have you had a chance to travel for work yet?

Minh: Yes, I have already been to Bangkok twice and Kuala Lumpur once this year. Every trip teaches me something new about teamwork and etiquette. For instance, I learned to double-check meeting times because people arrive a few minutes early for formal presentations.

Trang: I have never traveled abroad for work, though my sister just moved to Melbourne. Maybe I will visit her during the summer holiday.

Minh: You totally should! Hey, our old study group is planning a reunion barbecue next Saturday evening at the riverside park. Would you like me to add you to the chat group?

Trang: Absolutely! Let me give you my new phone number right now.`,
      blanks: [
        { before: 'Minh and Trang haven’t seen each other for almost', after: 'years.', answer: 'four', accept: ['four', '4'], clue: 'số năm (f...)' },
        { before: 'Trang switched from a medical center to teaching high school', after: '.', answer: 'science', accept: ['science'], clue: 'khoa học (s...)' },
        { before: 'Minh joined a green energy', after: 'downtown.', answer: 'startup', accept: ['startup', 'start-up'], clue: 'công ty khởi nghiệp (s...)' },
        { before: 'Minh has already been to', after: 'twice this year.', answer: 'Bangkok', accept: ['bangkok', 'Bangkok'], clue: 'thủ đô Thái Lan (B...)' },
        { before: 'Trang’s sister recently moved to', after: '.', answer: 'Melbourne', accept: ['melbourne', 'Melbourne'], clue: 'thành phố ở Úc (M...)' },
        { before: 'The old study group is planning a reunion', after: 'next Saturday.', answer: 'barbecue', accept: ['barbecue', 'bbq', 'BBQ'], clue: 'tiệc nướng (b...)' },
      ],
    },
    {
      title: 'Cultural Etiquette Tips for First-Time Travelers',
      duration: '~2.2 phút',
      script: `Host: Welcome to Smart Traveler Radio. In today's episode, cultural coach Elena Park shares three quick etiquette mistakes tourists often make when meeting people abroad. Elena, what is the first tip?

Elena: First, always pay attention to personal space. In some countries, people stand quite close while chatting warmly. In others, standing less than an arm's length away can feel uncomfortable or intrusive. Simply observe how local people stand and mirror them politely.

Host: That is very practical! What about eye contact?

Elena: Eye contact sends very different signals around the world. In North America and Europe, steady eye contact usually signals honesty and confidence. However, in several East Asian cultures, staring straight into an elder's eyes for too long may seem disrespectful. Keeping a gentle, relaxed gaze works best.

Host: And what is your final piece of advice for making a great first impression?

Elena: Learn just three basic phrases in the local language: hello, please, and thank you. Even if your accent is not perfect, locals truly appreciate the effort. I have visited over twenty countries, and smiling while saying thank you in the native language has opened more doors than any guidebook ever could.

Host: Any quick tip about tipping at restaurants?

Elena: Always check the rules before you sit down! In the United States, tipping fifteen to twenty percent is expected. In Japan, leaving extra coins on the table can actually confuse the waiter because great service is already included. Doing two minutes of homework saves everyone from awkward moments.`,
      blanks: [
        { before: 'Elena advises travelers to pay attention to personal', after: '.', answer: 'space', accept: ['space'], clue: 'không gian cá nhân (s...)' },
        { before: 'Steady eye contact signals honesty and', after: 'in Europe.', answer: 'confidence', accept: ['confidence'], clue: 'sự tự tin (c...)' },
        { before: 'Learn three basic phrases: hello, please, and', after: 'you.', answer: 'thank', accept: ['thank'], clue: 'cảm ơn (t...)' },
        { before: 'Elena has visited over', after: 'countries so far.', answer: 'twenty', accept: ['twenty', '20'], clue: 'hai mươi (t...)' },
        { before: 'In the United States, tipping fifteen to twenty', after: 'is expected.', answer: 'percent', accept: ['percent'], clue: 'phần trăm (p...)' },
        { before: 'Leaving extra', after: 'on the table in Japan can confuse the waiter.', answer: 'coins', accept: ['coins'], clue: 'tiền xu (c...)' },
      ],
    },
  ],

  2: [
    {
      title: 'Reviewing a Sci-Fi Blockbuster on a Podcast',
      duration: '~2.2 phút',
      script: `Ben: Welcome back to Cinema Talk! Today, Sonia and I are reviewing the biggest science fiction film of the season, Starlight Horizon. Sonia, you saw it last night—what did you think?

Sonia: Honestly, Ben, I walked in with huge expectations because the director has not released a bad movie since 2015. The visual effects were jaw-dropping, and the soundtrack gave me chills during every space scene.

Ben: I agree about the visuals! My favorite moment was the zero-gravity rescue sequence halfway through the film. However, did you feel the story dragged a bit in the second half?

Sonia: Yes, slightly! The movie is nearly three hours long, and I thought two subplots could have been trimmed out. Still, the lead actress delivered an unforgettable performance that kept me emotionally invested until the credits rolled.

Ben: A lot of viewers online complained about the surprise ending. Did it work for you?

Sonia: At first, I was totally stunned, then I realized there were clever clues hidden in the opening ten minutes. I actually want to rewatch it next weekend with my younger brother just to catch all the details I missed.

Ben: So what rating would you give Starlight Horizon out of five stars?

Sonia: I would give it four out of five stars! It is definitely worth seeing on the biggest screen possible rather than waiting to stream it on a laptop.

Ben: Fair enough! I gave it three and a half stars mainly because of the slow pacing, though I would still rather watch it twice than sit through another predictable sequel.`,
      blanks: [
        { before: 'The director has not released a bad movie', after: '2015.', answer: 'since', accept: ['since'], clue: 'kể từ mốc năm (s...)' },
        { before: 'Sonia loved the visual effects and the', after: 'during the space scenes.', answer: 'soundtrack', accept: ['soundtrack'], clue: 'nhạc phim (s...)' },
        { before: 'The movie is nearly', after: 'hours long.', answer: 'three', accept: ['three', '3'], clue: 'số giờ (t...)' },
        { before: 'There were clever clues hidden in the opening', after: 'minutes.', answer: 'ten', accept: ['ten', '10'], clue: 'số phút (t...)' },
        { before: 'Sonia gave Starlight Horizon', after: 'out of five stars.', answer: 'four', accept: ['four', '4'], clue: 'số sao (f...)' },
        { before: 'Ben gave it three and a half stars because of the slow', after: '.', answer: 'pacing', accept: ['pacing'], clue: 'nhịp phim (p...)' },
      ],
    },
    {
      title: 'Choosing a Weekend Documentary Night',
      duration: '~2.2 phút',
      script: `Linh: Hey Chris, since it is pouring rain outside, would you rather stay in and pick a documentary tonight?

Chris: Great idea! I have been working at my desk for ten hours straight, so curling up on the sofa sounds amazing. What options do we have on the streaming platform?

Linh: There is one about street musicians traveling across Europe, another about rare mountain wildlife, and a fascinating history piece about how ancient bridges were constructed.

Chris: Hmm, I am always impressed by nature films, so the wildlife one sounds really relaxing. How long is it?

Linh: Let me check—only fifty-five minutes, and it is narrated by a famous British actor whose voice is super calming. Reviews say the camera crew spent two whole winters filming in northern Norway to get those shots.

Chris: Wow, that takes serious dedication! Have you already seen it before?

Linh: No, I added it to my watchlist last month, and I have not found the right evening to watch it yet. Oh, wait—there is a tiny problem. My Wi-Fi connection has been pretty slow since five o'clock because of the storm.

Chris: No worries! We can lower the video quality slightly or download it for ten minutes while we make some hot chocolate and toasted sandwiches.

Linh: Perfect plan! I will grab the blankets while you start the kettle.`,
      blanks: [
        { before: 'It is pouring', after: 'outside, so they decide to stay home.', answer: 'rain', accept: ['rain'], clue: 'mưa (r...)' },
        { before: 'Chris has been working at his desk for', after: 'hours straight.', answer: 'ten', accept: ['ten', '10'], clue: 'số giờ (t...)' },
        { before: 'The wildlife documentary is only', after: 'minutes long.', answer: 'fifty-five', accept: ['fifty-five', '55'], clue: 'số phút (f...)' },
        { before: 'The crew spent two winters filming in northern', after: '.', answer: 'Norway', accept: ['norway', 'Norway'], clue: 'đất nước Na Uy (N...)' },
        { before: 'The Wi-Fi has been slow since five o’clock because of the', after: '.', answer: 'storm', accept: ['storm'], clue: 'cơn bão (s...)' },
        { before: 'They plan to make hot', after: 'and toasted sandwiches.', answer: 'chocolate', accept: ['chocolate'], clue: 'sô-cô-la nóng (c...)' },
      ],
    },
    {
      title: 'Buying Tickets at the Box Office',
      duration: '~2.2 phút',
      script: `Customer: Good afternoon! I would like two tickets for the 4:30 showing of Midnight Express, please.

Clerk: Good afternoon! Let me check the seating chart for you. Oh, the 4:30 showing is almost sold out—there are only two single seats left in the very front row.

Customer: Ooh, sitting right in the front row always gives me a headache. Do you have anything for the 6:15 show instead?

Clerk: Yes, we have plenty of great seats available for 6:15! Would you rather sit in the center section near the aisle, or slightly higher up toward the back?

Customer: Center section near the aisle sounds wonderful. Do you offer student discounts on weekends?

Clerk: We do! With a valid student ID, each ticket is nine dollars instead of twelve. Could I please see both ID cards?

Customer: Here they are. Oh, and does that movie have subtitles? My cousin is still learning English, so subtitles really help her follow the fast dialogue.

Clerk: Yes, the 6:15 screening in Theater 4 includes full English subtitles. Your total comes to eighteen dollars. Would you like to add a combo with two drinks and popcorn?

Customer: Just one medium popcorn to share, please—we are planning to grab dinner right after the film.

Clerk: All right, that brings everything to twenty-four dollars. Enjoy the movie!`,
      blanks: [
        { before: 'The 4:30 showing only has two single seats in the', after: 'row.', answer: 'front', accept: ['front'], clue: 'hàng đầu (f...)' },
        { before: 'They pick the center section near the', after: 'for the 6:15 show.', answer: 'aisle', accept: ['aisle'], clue: 'lối đi (a...)' },
        { before: 'With a valid student ID, each ticket costs', after: 'dollars.', answer: 'nine', accept: ['nine', '9'], clue: 'số đô la (n...)' },
        { before: 'Theater 4 includes full English', after: 'for the screening.', answer: 'subtitles', accept: ['subtitles'], clue: 'phụ đề (s...)' },
        { before: 'They order one medium', after: 'to share.', answer: 'popcorn', accept: ['popcorn'], clue: 'bắp rang (p...)' },
        { before: 'The total price comes to', after: 'dollars.', answer: 'twenty-four', accept: ['twenty-four', '24'], clue: 'tổng tiền (t...)' },
      ],
    },
    {
      title: 'Why Older Classics Still Feel Fresh',
      duration: '~2.2 phút',
      script: `Teacher: Today in Film History, let's discuss why classic movies made forty or fifty years ago still attract young audiences. Maya, have you watched any old black-and-white films lately?

Maya: Actually, yes! Last month I watched a mystery from 1954 called Rear Window. I expected it to feel boring and slow, especially without modern CGI, but I was completely hooked within ten minutes.

Teacher: What made it feel so suspenseful compared with newer movies?

Maya: The clever writing and the camera angles! Almost the entire story happens inside a single apartment, yet the tension keeps rising. You have to pay close attention to every small expression on the actors' faces.

Teacher: That is a classic point. When filmmakers cannot rely on huge explosions, they focus much harder on dialogue, lighting, and strong characters. Noah, do you agree?

Noah: Definitely! I have been watching old animated classics with my little sister since January. Some hand-drawn scenes look like real paintings, and the humor still makes both of us laugh out loud.

Teacher: Would you rather watch a restored classic in a historic theater or stream it at home?

Noah: In a historic theater for sure! Hearing an entire audience gasp or laugh together creates magic that no smartphone screen can replace.

Teacher: Well said! For Friday's assignment, pick one classic movie released before 1990 and write a short one-paragraph review explaining why it still matters today.`,
      blanks: [
        { before: 'Maya watched a mystery film from', after: 'called Rear Window.', answer: '1954', accept: ['1954'], clue: 'năm phát hành' },
        { before: 'Almost the entire story happens inside a single', after: '.', answer: 'apartment', accept: ['apartment'], clue: 'căn hộ (a...)' },
        { before: 'Without explosions, classic directors focus on dialogue, lighting, and strong', after: '.', answer: 'characters', accept: ['characters'], clue: 'nhân vật (c...)' },
        { before: 'Noah has been watching old animated classics since', after: '.', answer: 'January', accept: ['january', 'January'], clue: 'tháng Một (J...)' },
        { before: 'Noah prefers watching classics in a historic', after: '.', answer: 'theater', accept: ['theater', 'theatre'], clue: 'rạp chiếu (t...)' },
        { before: 'Students must write a review of a movie released before', after: '.', answer: '1990', accept: ['1990'], clue: 'mốc năm' },
      ],
    },
  ],

  3: [
    {
      title: 'Handling a Room Complaint Politely',
      duration: '~2.2 phút',
      script: `Guest: Hello, front desk? This is Room 512. I am calling because the air conditioner in my room is making a loud rattling noise and it is not cooling properly.

Clerk: I am very sorry about that, ma'am! That must be frustrating, especially on such a warm evening. I will send our maintenance technician up to check it right away.

Guest: Thank you, I appreciate it. Also, could you ask housekeeping to bring two extra hangers and a hair dryer? I did not see one in the bathroom drawer.

Clerk: Certainly! If the technician cannot fix the air conditioner within fifteen minutes, we will happily move you to a quiet corner suite on the seventh floor at no extra charge.

Guest: Oh, that would be wonderful! By the way, I have a very important video conference starting at eight o'clock tomorrow morning. Does the seventh floor have strong Wi-Fi?

Clerk: Yes, our newest router was installed on the seventh floor last week, so the signal is super reliable. Just in case, I will also write down the password for our private business network.

Guest: That puts my mind at ease! Thank you for handling everything so quickly.

Clerk: You are very welcome! If you need anything else during your stay, please press zero anytime and we will be glad to assist you.`,
      blanks: [
        { before: 'The guest in Room', after: 'calls about a noisy air conditioner.', answer: '512', accept: ['512'], clue: 'số phòng' },
        { before: 'The clerk promises to send a maintenance', after: 'right away.', answer: 'technician', accept: ['technician'], clue: 'kỹ thuật viên (t...)' },
        { before: 'The guest asks for two extra hangers and a', after: 'dryer.', answer: 'hair', accept: ['hair'], clue: 'máy sấy tóc (h...)' },
        { before: 'If not fixed within', after: 'minutes, they will upgrade her room.', answer: 'fifteen', accept: ['fifteen', '15'], clue: 'số phút (f...)' },
        { before: 'The quiet corner suite is on the', after: 'floor.', answer: 'seventh', accept: ['seventh', '7th'], clue: 'tầng bảy (s...)' },
        { before: 'Guests can press', after: 'anytime to reach the front desk.', answer: 'zero', accept: ['zero', '0'], clue: 'số không (z...)' },
      ],
    },
    {
      title: 'Ordering Room Service After a Late Flight',
      duration: '~2.2 phút',
      script: `Staff: Good evening, Room Service speaking! This is Kevin. May I have your room number, please?

Guest: Hi Kevin, this is Room 309. My flight was delayed by three hours, so I just got here and I am starving. Is the kitchen still open?

Staff: Yes, we serve hot meals until eleven thirty p.m. What can I prepare for you tonight?

Guest: I would like a bowl of chicken noodle soup, a side salad with light dressing, and a pot of ginger tea. Actually, if the salad contains peanuts, please leave them out because I have a mild allergy.

Staff: Noted—no peanuts at all! I will make sure the chef marks that clearly on the order ticket. Would you like a fresh baguette or garlic bread on the side?

Guest: A warm baguette would be great, thanks! How long will it take to arrive?

Staff: It will take about twenty-five minutes. I will call your room briefly before sending the tray up so you are ready.

Guest: Oh, and should I pay the waiter with cash or add it to my room bill?

Staff: We can simply charge everything to your room bill and you can settle it when you check out on Tuesday. Your total is twenty-two dollars.`,
      blanks: [
        { before: 'The guest in Room', after: 'had a three-hour flight delay.', answer: '309', accept: ['309'], clue: 'số phòng' },
        { before: 'The kitchen serves hot meals until', after: 'thirty p.m.', answer: 'eleven', accept: ['eleven', '11'], clue: 'giờ đóng cửa (e...)' },
        { before: 'The guest cannot eat', after: 'because of a mild allergy.', answer: 'peanuts', accept: ['peanuts'], clue: 'đậu phộng (p...)' },
        { before: 'She orders a warm', after: 'on the side with her soup.', answer: 'baguette', accept: ['baguette'], clue: 'bánh mì Pháp (b...)' },
        { before: 'The food will arrive in about', after: 'minutes.', answer: 'twenty-five', accept: ['twenty-five', '25'], clue: 'số phút (t...)' },
        { before: 'The total amount added to the room bill is', after: 'dollars.', answer: 'twenty-two', accept: ['twenty-two', '22'], clue: 'số tiền (t...)' },
      ],
    },
    {
      title: 'Changing a Hotel Reservation by Phone',
      duration: '~2.2 phút',
      script: `Agent: Thank you for calling Sunrise Suites Reservations. How may I help you today?

Caller: Hello! I booked a twin room for June 12th to June 15th under the name David Tran, and I need to change my check-in date.

Agent: Let me pull up your confirmation number. Got it! Right now you are scheduled to arrive on Thursday, June 12th. What new dates do you need?

Caller: Our conference got pushed back by one day, so if possible, I would like to arrive on Friday, June 13th, and leave on Monday, June 16th.

Agent: Let me check availability... Good news! We still have twin rooms open for those dates. However, because Friday through Sunday includes the weekend rate, the total will be thirty dollars higher.

Caller: That is completely fine. If I cancel or change my plans again before Wednesday noon, will there be any penalty fee?

Agent: Not at all! Cancellations made at least twenty-four hours in advance are completely free of charge. I will email your updated confirmation slip within five minutes.

Caller: Also, is airport shuttle pickup available?

Agent: Yes! The shuttle runs every hour from the terminal. Just reply to our email with your flight number and we will reserve a seat for you.`,
      blanks: [
        { before: 'David booked a', after: 'room at Sunrise Suites.', answer: 'twin', accept: ['twin'], clue: 'phòng 2 giường đơn (t...)' },
        { before: 'He wants to move his arrival date to Friday, June', after: '.', answer: '13th', accept: ['13th', '13'], clue: 'ngày mới' },
        { before: 'Because of the weekend rate, the total is', after: 'dollars higher.', answer: 'thirty', accept: ['thirty', '30'], clue: 'số tiền chênh (t...)' },
        { before: 'Cancellations at least', after: 'hours in advance are free.', answer: 'twenty-four', accept: ['twenty-four', '24'], clue: 'số giờ (t...)' },
        { before: 'The updated confirmation arrives by', after: 'within five minutes.', answer: 'email', accept: ['email'], clue: 'thư điện tử (e...)' },
        { before: 'To book the airport shuttle, send your', after: 'number.', answer: 'flight', accept: ['flight'], clue: 'số chuyến bay (f...)' },
      ],
    },
    {
      title: 'Asking the Concierge for Local Advice',
      duration: '~2.2 phút',
      script: `Guest: Excuse me, we have a free afternoon before our dinner cruise at seven. What do you recommend we see near the hotel?

Concierge: You picked a great day—the skies are clear! If you enjoy history, I strongly recommend visiting the Old Clock Tower just a ten-minute walk from here. The view from the balcony is breathtaking around sunset.

Guest: That sounds lovely! Are tickets expensive?

Concierge: Not at all, entry is only five dollars per person. Wait—if you want to skip the line, I can print two QR passes for you right here at my desk.

Guest: Oh, awesome! And what about a cozy spot for coffee and pastries afterward?

Concierge: Turn left outside the tower and look for a blue wooden door called Corner Roasters. Their iced coconut coffee and almond croissants are local favorites!

Guest: My husband loves croissants! Should we take a taxi back to the hotel before the cruise, or is walking safe?

Concierge: Walking along the riverside promenade is very safe and well-lit. If your feet get tired, a quick taxi ride takes only six minutes and costs under four dollars. I will mark both spots on this paper map for you!`,
      blanks: [
        { before: 'The guests have a free afternoon before their dinner', after: 'at seven.', answer: 'cruise', accept: ['cruise'], clue: 'du thuyền ăn tối (c...)' },
        { before: 'The Old Clock Tower is a ten-minute', after: 'from the hotel.', answer: 'walk', accept: ['walk'], clue: 'đi bộ (w...)' },
        { before: 'Entry tickets cost only', after: 'dollars per person.', answer: 'five', accept: ['five', '5'], clue: 'giá vé (f...)' },
        { before: 'Corner Roasters is behind a blue', after: 'door.', answer: 'wooden', accept: ['wooden'], clue: 'bằng gỗ (w...)' },
        { before: 'Their iced coconut coffee and almond', after: 'are local favorites.', answer: 'croissants', accept: ['croissants'], clue: 'bánh sừng bò (c...)' },
        { before: 'A taxi back to the hotel takes only', after: 'minutes.', answer: 'six', accept: ['six', '6'], clue: 'số phút (s...)' },
      ],
    },
  ],

  4: [
    {
      title: 'Reporting a Minor Fender-Bender',
      duration: '~2.2 phút',
      script: `Officer: Good afternoon. I received a report about a minor accident at the corner of Pine Street and Second Avenue. Can you tell me what happened?

Driver: Yes, officer. I was driving slowly toward the intersection when the traffic light turned yellow. I stepped gently on the brake to stop safely, and a silver SUV behind me slid into my rear bumper.

Officer: Were either of you injured?

Driver: Thankfully no! I was wearing my seatbelt, and the other driver walked out right away to check if I was okay. We both pulled our cars onto the side lane so we would not block the afternoon traffic.

Officer: Good thinking. Let me note the details on my clipboard. What damage do you see on your car?

Driver: My trunk is slightly dented, and the left taillight cover is cracked. I already took four clear photos with my phone before moving anything, just as the insurance company recommends.

Officer: That is very smart. Did you exchange names, phone numbers, and insurance cards with the other driver?

Driver: Yes, he was very cooperative and apologized immediately. He admitted he was glancing at his GPS screen when I stopped.

Officer: All right, I will give you an official incident number in a moment so you can file your claim tonight.`,
      blanks: [
        { before: 'The accident happened at Pine Street and', after: 'Avenue.', answer: 'Second', accept: ['second', 'Second', '2nd'], clue: 'đại lộ số hai (S...)' },
        { before: 'A silver SUV slid into the driver’s rear', after: '.', answer: 'bumper', accept: ['bumper'], clue: 'cản sau xe (b...)' },
        { before: 'They pulled their cars over so they would not block the', after: '.', answer: 'traffic', accept: ['traffic'], clue: 'giao thông (t...)' },
        { before: 'The left', after: 'cover is cracked.', answer: 'taillight', accept: ['taillight', 'tail light'], clue: 'đèn hậu (t...)' },
        { before: 'The driver took', after: 'clear photos with his phone.', answer: 'four', accept: ['four', '4'], clue: 'số ảnh (f...)' },
        { before: 'The other driver was glancing at his', after: 'screen when the car stopped.', answer: 'GPS', accept: ['gps', 'GPS'], clue: 'bản đồ định vị (G...)' },
      ],
    },
    {
      title: 'Renting a Car for a Weekend Road Trip',
      duration: '~2.2 phút',
      script: `Agent: Welcome to Swift Car Rentals! Are you picking up a reservation today?

Maya: Yes, under Maya Patel. I reserved a compact hatchback because we are driving to the mountains for the weekend.

Agent: Let me check! Yes, here it is. May I see your driver's license and a credit card? Also, before you drive off, please make sure you fill the tank up before returning it on Sunday evening, otherwise there is a higher refueling fee.

Maya: Got it—I will fill it up at the station near the highway exit! Oh, could you show me how to turn the headlights on and switch the windshield wipers? I am used to driving an older sedan.

Agent: Of course! Let's walk over to the car. Look at the dial on the left side of the steering wheel: twist it twice to turn them on manually, or leave it on Auto for tunnels and dusk. And here is the backup camera screen.

Maya: Awesome, that makes parking so much easier! Is roadside assistance included in our rental agreement?

Agent: Yes, twenty-four-hour roadside support is completely free. If you ever get a flat tire or lock your keys inside, call the number printed on the keychain and we will send help immediately.

Maya: Thanks a lot! Let's check for any tiny scratches together before I drop the paperwork back off at the desk.`,
      blanks: [
        { before: 'Maya reserved a compact', after: 'for a mountain road trip.', answer: 'hatchback', accept: ['hatchback'], clue: 'xe 5 cửa gọn (h...)' },
        { before: 'She must fill the', after: 'up before returning the car.', answer: 'tank', accept: ['tank'], clue: 'bình xăng (t...)' },
        { before: 'She asks how to turn the headlights on and switch the windshield', after: '.', answer: 'wipers', accept: ['wipers'], clue: 'cần gạt nước (w...)' },
        { before: 'Leave the dial on', after: 'for tunnels and dusk.', answer: 'Auto', accept: ['auto', 'Auto'], clue: 'tự động (A...)' },
        { before: 'If you get a', after: 'tire, call the number on the keychain.', answer: 'flat', accept: ['flat'], clue: 'lốp xẹp (f...)' },
        { before: 'They check the car for tiny', after: 'before leaving.', answer: 'scratches', accept: ['scratches'], clue: 'vết xước (s...)' },
      ],
    },
    {
      title: 'Car Maintenance Reminder at the Garage',
      duration: '~2.2 phút',
      script: `Mechanic: Hi Mr. Hoang, we just finished inspecting your car. Overall it is in good shape, though there are three small things we should take care of before your long drive next week.

Hoang: Sure, please let me know what you found. I definitely want it to be safe on the highway.

Mechanic: First, your engine oil is very dark, so I recommend changing it today. Second, the front brake pads are getting thin—they will probably last another month, though replacing them now is much smarter.

Hoang: Okay, go ahead and replace both the oil and the brake pads. What was the third thing?

Mechanic: Your spare tire pressure was really low, and the rear wiper blade leaves streaks in the rain. We can pump the tire up for free and swap the wiper blade for twelve dollars.

Hoang: That sounds very reasonable. Oh, while you are checking things, my dashboard warning light blinked briefly while I was parking yesterday morning.

Mechanic: Let me plug in our diagnostic scanner right now to be one hundred percent sure. Ah, it was just a loose gas cap! Tightening it properly turns the sensor off automatically.

Hoang: What a relief! When can I pick the car up?

Mechanic: We will finish everything by four thirty this afternoon. I will text you the moment it is ready.`,
      blanks: [
        { before: 'The mechanic found that the engine', after: 'is very dark.', answer: 'oil', accept: ['oil'], clue: 'dầu nhớt (o...)' },
        { before: 'The front', after: 'pads are getting thin.', answer: 'brake', accept: ['brake'], clue: 'má phanh (b...)' },
        { before: 'The spare tire', after: 'was very low.', answer: 'pressure', accept: ['pressure'], clue: 'áp suất lốp (p...)' },
        { before: 'Replacing the rear wiper blade costs', after: 'dollars.', answer: 'twelve', accept: ['twelve', '12'], clue: 'giá tiền (t...)' },
        { before: 'The dashboard warning light turned on because of a loose gas', after: '.', answer: 'cap', accept: ['cap'], clue: 'nắp bình xăng (c...)' },
        { before: 'Hoang can pick the car up at', after: 'thirty this afternoon.', answer: 'four', accept: ['four', '4'], clue: 'giờ lấy xe (f...)' },
      ],
    },
    {
      title: 'Debating Safe Driving Habits on a Radio Show',
      duration: '~2.2 phút',
      script: `Host: Welcome to City Commute! Today we are asking listeners about the most annoying or dangerous driving habit they see on the roads every week. Let's take our first call from Sarah.

Sarah: Hi! For me, it is definitely texting while driving. Yesterday morning, I was cycling beside a busy avenue when a driver drifted halfway into the bike lane because he was looking down at his phone!

Host: That is terrifying, Sarah! Even looking away for three seconds at highway speed means driving blindly for almost a football field. What about our second caller, Leo?

Leo: Mine is tailgating—driving way too close behind the car ahead of you. Whenever heavy rain starts, stopping safely takes much longer, yet impatient drivers still honk and flash their lights.

Host: Totally agree! Keeping a safe following distance gives you time to react smoothly if someone brakes unexpectedly. Do you have a favorite practical rule for learners?

Leo: Yes, the three-second rule! Pick a street sign, wait until the car ahead passes it, and count slowly to three before you reach the same sign.

Host: Simple and unforgettable! Remember to fasten your seatbelts, keep your phone tucked away in the glove box, and turn your turn signal on before switching lanes. Drive safe out there, everyone!`,
      blanks: [
        { before: 'Sarah says', after: 'while driving is the most dangerous habit.', answer: 'texting', accept: ['texting'], clue: 'nhắn tin (t...)' },
        { before: 'A driver drifted halfway into the', after: 'lane.', answer: 'bike', accept: ['bike'], clue: 'làn xe đạp (b...)' },
        { before: 'Leo complains about', after: ', driving too close behind another car.', answer: 'tailgating', accept: ['tailgating'], clue: 'bám đuôi xe (t...)' },
        { before: 'Heavy rain makes', after: 'safely take much longer.', answer: 'stopping', accept: ['stopping'], clue: 'dừng xe (s...)' },
        { before: 'Leo recommends using the', after: '-second rule.', answer: 'three', accept: ['three', '3'], clue: 'số giây (t...)' },
        { before: 'Keep your phone tucked away inside the', after: 'box.', answer: 'glove', accept: ['glove'], clue: 'hộc chứa đồ (g...)' },
      ],
    },
  ],

  5: [
    {
      title: 'Booking a Salon Appointment',
      duration: '~2.2 phút',
      script: `Receptionist: Hello, Fresh Look Hair Salon! How can I help you today?

Caller: Hi! I would like to book a haircut and a quick trim for my bangs sometime tomorrow afternoon. Is anyone available around three o'clock?

Receptionist: Let me check our schedule... No one is free right at three, but our senior stylist, Marco, has an opening at three thirty. Does that work for you?

Caller: Three thirty sounds great! How much does a standard women's haircut cost?

Receptionist: It is twenty-eight dollars, and that includes a relaxing wash, scalp massage, and blow-dry. Would you like to add a deep conditioning mask? A lot of customers try it this month because it is half price.

Caller: Oh, sure, I would love to try that! My hair has felt really dry lately because I spend so much time in the sun.

Receptionist: Then our stylist will also suggest a gentle leave-in serum you can take home. Do you need any hair products right now? We have plenty of sulfate-free shampoo, though there is not much conditioner left on the front shelf.

Caller: Thanks, I will look at the shelves tomorrow. My name is Anna Nguyen and my number ends in 4821.

Receptionist: Perfect, Anna! We will send you a friendly text reminder two hours before your appointment.`,
      blanks: [
        { before: 'The senior stylist', after: 'is free at three thirty.', answer: 'Marco', accept: ['marco', 'Marco'], clue: 'tên thợ cắt tóc (M...)' },
        { before: 'A standard haircut costs', after: 'dollars.', answer: 'twenty-eight', accept: ['twenty-eight', '28'], clue: 'giá cắt tóc (t...)' },
        { before: 'The deep conditioning mask is', after: 'price this month.', answer: 'half', accept: ['half'], clue: 'giảm một nửa (h...)' },
        { before: 'There is not much', after: 'left on the front shelf.', answer: 'conditioner', accept: ['conditioner'], clue: 'dầu xả (c...)' },
        { before: 'The customer’s name is', after: 'Nguyen.', answer: 'Anna', accept: ['anna', 'Anna'], clue: 'tên khách (A...)' },
        { before: 'The salon sends a text reminder', after: 'hours before the appointment.', answer: 'two', accept: ['two', '2'], clue: 'số giờ (t...)' },
      ],
    },
    {
      title: 'Packing Toiletries for a Beach Trip',
      duration: '~2.2 phút',
      script: `Linh: Hey Tony, let's double-check our toiletry bag before we zip up the suitcases! We do not want to buy overpriced basics at the airport.

Tony: Smart move! Let me read off my list. First, do we have any sunscreen left?

Linh: Yes, we have two unopened bottles of SPF 50 sunscreen—plenty for five sunny days at the beach! Wait, we do not have much after-sun lotion left, though.

Tony: I will pick up a fresh tube of aloe gel at the pharmacy downstairs. Next: how many toothbrushes and combs did you pack?

Linh: I packed two toothbrushes, one travel tube of toothpaste, a small bottle of mouthwash, and two wide-tooth combs. Oh, remember we are flying with carry-on bags only!

Tony: Right! That means every liquid container must be under one hundred milliliters. Let me check the shampoo and shower gel... uh-oh, these bottles are way too big!

Linh: Good catch! I bought a set of empty travel-size bottles last week. Let's pour some shampoo into them instead of throwing the big ones out.

Tony: Awesome! Is there anything else we forgot? Nail clippers, bandages, razors?

Linh: I already tucked bandages and a razor inside the side pocket. Everything fits cleanly now!`,
      blanks: [
        { before: 'They packed two bottles of SPF', after: 'sunscreen.', answer: '50', accept: ['50', 'fifty'], clue: 'chỉ số chống nắng' },
        { before: 'Tony will buy a tube of', after: 'gel at the pharmacy.', answer: 'aloe', accept: ['aloe'], clue: 'lô hội / nha đam (a...)' },
        { before: 'They packed two wide-tooth', after: 'in the bag.', answer: 'combs', accept: ['combs'], clue: 'lược chải tóc (c...)' },
        { before: 'Carry-on liquid containers must be under one hundred', after: '.', answer: 'milliliters', accept: ['milliliters', 'ml'], clue: 'mi-li-lít (m...)' },
        { before: 'They pour shampoo into empty', after: '-size bottles.', answer: 'travel', accept: ['travel'], clue: 'cỡ du lịch (t...)' },
        { before: 'Linh tucked bandages and a', after: 'into the side pocket.', answer: 'razor', accept: ['razor'], clue: 'dao cạo (r...)' },
      ],
    },
    {
      title: 'Choosing Skincare Products at a Pharmacy',
      duration: '~2.2 phút',
      script: `Customer: Excuse me, could you recommend a gentle daily moisturizer? My skin gets really irritated in winter, and many scented creams make my face red.

Pharmacist: Of course! If you have sensitive skin, I always recommend avoiding anything with heavy fragrance or alcohol. Let's look at these two fragrance-free options on the top shelf.

Customer: What is the difference between the blue tube and the green bottle?

Pharmacist: The blue tube is a rich night cream that helps repair dry patches while you sleep. The green bottle is a lightweight lotion with sunscreen built in, so you can wear it comfortably during the morning.

Customer: I really like the green one! Does it contain any harsh chemicals?

Pharmacist: None at all! It is tested by dermatologists and feels completely oil-free under makeup. Just apply a small pea-sized drop across your cheeks and forehead after washing your face.

Customer: Great, I will take the green bottle! Also, do you have any lip balm without artificial color?

Pharmacist: Yes, right next to the register—there are a lot of plain beeswax balms on sale for three dollars each.`,
      blanks: [
        { before: 'Many', after: 'creams make the customer’s face turn red.', answer: 'scented', accept: ['scented'], clue: 'có mùi thơm (s...)' },
        { before: 'The pharmacist recommends avoiding heavy', after: 'or alcohol.', answer: 'fragrance', accept: ['fragrance'], clue: 'hương liệu (f...)' },
        { before: 'The blue tube is a rich', after: 'cream for dry patches.', answer: 'night', accept: ['night'], clue: 'ban đêm (n...)' },
        { before: 'The green bottle is tested by', after: 'and feels oil-free.', answer: 'dermatologists', accept: ['dermatologists'], clue: 'bác sĩ da liễu (d...)' },
        { before: 'Apply a small', after: '-sized drop after washing your face.', answer: 'pea', accept: ['pea'], clue: 'cỡ hạt đậu (p...)' },
        { before: 'Plain beeswax lip balms cost', after: 'dollars each.', answer: 'three', accept: ['three', '3'], clue: 'số tiền (t...)' },
      ],
    },
    {
      title: 'A Simple Morning Routine for Busy Days',
      duration: '~2.2 phút',
      script: `Host: Welcome to Everyday Wellness. Today, Dr. Kim shares a simple, realistic ten-minute morning care routine that requires very few products. Dr. Kim, what is step one?

Dr. Kim: Start by splashing cool water on your face and using a gentle foaming cleanser. Many people scrub way too hard, which actually damages your natural skin barrier. Thirty calm seconds is plenty!

Host: Good to know! And step two?

Dr. Kim: While your skin is still slightly damp, pat on a light hydrating lotion. Locking in moisture early keeps your skin smooth all day, even if you sit inside an air-conditioned office for eight hours.

Host: What about sunscreen? Some people only wear it at the beach.

Dr. Kim: That is the biggest myth! UV rays come right through cloudy skies and car windows. Wearing a little sunscreen every single morning protects your skin better than any expensive anti-aging cream.

Host: Do we need anything special for dental care in the morning?

Dr. Kim: Just brush gently for two full minutes with a soft toothbrush and floss once a day before bed. Consistency beats owning twenty complicated jars!`,
      blanks: [
        { before: 'Dr. Kim recommends splashing', after: 'water on your face.', answer: 'cool', accept: ['cool'], clue: 'nước mát (c...)' },
        { before: 'Scrubbing too hard damages your natural skin', after: '.', answer: 'barrier', accept: ['barrier'], clue: 'hàng rào bảo vệ (b...)' },
        { before: 'Apply hydrating lotion while your skin is slightly', after: '.', answer: 'damp', accept: ['damp'], clue: 'còn hơi ẩm (d...)' },
        { before: 'UV rays pass right through', after: 'skies and car windows.', answer: 'cloudy', accept: ['cloudy'], clue: 'nhiều mây (c...)' },
        { before: 'Brush gently for two minutes with a', after: 'toothbrush.', answer: 'soft', accept: ['soft'], clue: 'lông mềm (s...)' },
        { before: 'Dr. Kim says to', after: 'once a day before bed.', answer: 'floss', accept: ['floss'], clue: 'dùng chỉ nha khoa (f...)' },
      ],
    },
  ],
};
