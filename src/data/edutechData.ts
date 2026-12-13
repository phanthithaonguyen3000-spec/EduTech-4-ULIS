export type GamificationTemplateId = 'fish_race' | 'snake_ladder' | 'lucky_wheel';

export interface GamificationQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  sourceTag: string;
}

export interface VocabWord {
  word: string;
  pos: string;
  meaning: string;
  example: string;
}

export interface VocabTopic {
  kind: 'vocab';
  title: string;
  words: VocabWord[];
  collocations: string[];
  tip: string;
}

export interface GrammarSectionBlock {
  heading?: string;
  lines?: string[];
  examples?: string[];
  note?: string;
  errors?: string[];
}

export interface GrammarTopic {
  kind: 'grammar';
  title: string;
  blocks: GrammarSectionBlock[];
}

export interface GamificationTemplateConfig {
  id: GamificationTemplateId;
  name: string;
  tagline: string;
  howToEdit: string;
  questions: GamificationQuestion[];
}

export interface FeedbackItem {
  name: string;
  role: string;
  stars: number;
  text: string;
  avatar?: string;
  avatarFocus?: string;
  avatarScale?: number;
  ts?: number;
}

export interface VideoItem {
  id: number;
  label: string;
  title: string;
  src: string;
}

export interface ProjectMember {
  name: string;
  studentId: string;
  image: string;
}

export const DEFAULT_FISH_NAMES: string[] = [
  'Minh Anh',
  'Gia Bảo',
  'Khánh Linh',
  'Tuấn Kiệt',
  'Hà My',
  'Đức Phúc',
  'Ngọc Diệp',
  'Hoàng Nam',
  'Bảo Trâm',
  'Quốc Trung',
  'Thảo Vy',
  'Anh Khoa',
];

export const GAMIFICATION_TEMPLATES: GamificationTemplateConfig[] = [
  {
    id: 'fish_race',
    name: 'Đua cá',
    tagline: 'Đua cá cho lớp từ 1 đến 40 học sinh, dán danh sách tên và chia ngẫu nhiên như Wheel of Names.',
    howToEdit:
      'Dán danh sách tên học sinh (1–40 tên) để chia ngẫu nhiên cho đàn cá. Bấm Bắt đầu chặng để đàn cá bơi đua, một chú cá bất ngờ đớp mồi giun sẽ mở câu hỏi pop-up (tối đa 6 chặng).',
    questions: [
      {
        question: 'Từ tiếng Anh nào có nghĩa là "anh chị em họ"?',
        options: ['uncle', 'cousin', 'aunt', 'nephew'],
        answerIndex: 1,
        explanation: '"Cousin" dùng chung cho anh, chị, em họ (chủ đề Family).',
        sourceTag: 'Từ vựng · Family',
      },
      {
        question: 'Chọn cụm động từ đúng với "homework" (bài tập về nhà):',
        options: ['make homework', 'do homework', 'take homework', 'play homework'],
        answerIndex: 1,
        explanation: 'Với danh từ không đếm được "homework", ta dùng "do homework".',
        sourceTag: 'Từ vựng · School',
      },
      {
        question: 'My mother ___ English at a high school.',
        options: ['teach', 'teaches', 'teaching', 'to teach'],
        answerIndex: 1,
        explanation: 'Chủ ngữ số ít "My mother" ở Hiện tại đơn, thêm -es thành "teaches".',
        sourceTag: 'Ngữ pháp · Hiện tại đơn',
      },
      {
        question: 'Với danh từ "luggage" (hành lý), lượng từ nào đúng?',
        options: ['a luggages', 'two luggages', 'a piece of luggage', 'many luggage'],
        answerIndex: 2,
        explanation: '"Luggage" là danh từ không đếm được nên dùng "a piece of luggage".',
        sourceTag: 'Từ vựng · Travel',
      },
      {
        question: 'I saw ___ elephant at the zoo yesterday.',
        options: ['a', 'an', 'the', 'không dùng mạo từ'],
        answerIndex: 1,
        explanation: '"Elephant" bắt đầu bằng âm nguyên âm nên dùng mạo từ "an".',
        sourceTag: 'Ngữ pháp · Mạo từ',
      },
      {
        question: 'Từ "ubiquitous" có nghĩa gần nhất là gì?',
        options: ['Hiếm gặp', 'Có mặt ở khắp nơi', 'Bị hoãn lại', 'Khó nhớ'],
        answerIndex: 1,
        explanation: '"Ubiquitous" (adj) nghĩa là có mặt ở khắp mọi nơi.',
        sourceTag: 'Từ vựng · Nâng cao',
      },
    ],
  },
  {
    id: 'snake_ladder',
    name: 'Rồng rắn lên mây',
    tagline: 'Bàn cờ Snake & Ladder 4 Team, tung xúc xắc trả lời câu hỏi và chọn Team ghi bước tiến.',
    howToEdit:
      'Bấm Tung xúc xắc để quay số bước, trả lời câu hỏi hiện ra (trắc nghiệm hoặc điền từ), sau đó giáo viên chọn Team 1–4 trả lời đúng để đẩy quân cờ tiến lên (tối đa 6 lượt).',
    questions: [
      {
        question: 'Điền từ: Today, we (have) ___ English class with our teacher.',
        options: ['have', 'has', 'having', 'had'],
        answerIndex: 0,
        explanation: 'Chủ ngữ "we" ở Hiện tại đơn dùng động từ nguyên mẫu "have".',
        sourceTag: 'Điền từ · Hiện tại đơn',
      },
      {
        question: 'Điền từ: Look! The baby (sleep) ___ in the bedroom.',
        options: ['sleeps', 'is sleeping', 'slept', 'sleep'],
        answerIndex: 1,
        explanation: 'Có "Look!" diễn tả hành động đang xảy ra → "is sleeping".',
        sourceTag: 'Điền từ · Hiện tại tiếp diễn',
      },
      {
        question: 'Cụm từ "nuclear family" có nghĩa là gì?',
        options: [
          'Gia đình nhiều thế hệ',
          'Gia đình hạt nhân (bố mẹ và con)',
          'Buổi họp mặt gia đình',
          'Bạn thân cùng lớp',
        ],
        answerIndex: 1,
        explanation: '"Nuclear family" chỉ gia đình gồm bố mẹ và con cái.',
        sourceTag: 'Từ vựng · Family',
      },
      {
        question: 'Để nói "uống thuốc" trong tiếng Anh, ta dùng cụm nào?',
        options: ['drink medicine', 'eat medicine', 'take medicine', 'make medicine'],
        answerIndex: 2,
        explanation: 'Với thuốc, tiếng Anh dùng "take medicine", không dùng "drink".',
        sourceTag: 'Từ vựng · Health',
      },
      {
        question: 'Điền từ: If I ___ you, I would study harder.',
        options: ['am', 'was', 'were', 'will be'],
        answerIndex: 2,
        explanation: 'Câu điều kiện loại 2 dùng "were" cho mọi chủ ngữ.',
        sourceTag: 'Ngữ pháp · Câu điều kiện',
      },
      {
        question: 'Chọn dạng so sánh hơn đúng của "good":',
        options: ['gooder', 'more good', 'better', 'the best'],
        answerIndex: 2,
        explanation: 'Bất quy tắc: good → better → the best.',
        sourceTag: 'Ngữ pháp · So sánh',
      },
    ],
  },
  {
    id: 'lucky_wheel',
    name: 'Ai là người may mắn',
    tagline: 'Trả lời câu hỏi để quay vòng quay 6 ô tiền thưởng ($1–$10) và cộng cho 4 Team.',
    howToEdit:
      'Trả lời đúng câu hỏi để mở khóa vòng quay 6 mức thưởng từ $1 đến $10, sau khi quay xong giáo viên bấm chọn Team 1–4 để cộng tiền. Đội nhiều tiền nhất thắng!',
    questions: [
      {
        question: 'He studies at ___ university in Hanoi.',
        options: ['a', 'an', 'the', 'không dùng mạo từ'],
        answerIndex: 0,
        explanation: '"University" phát âm bắt đầu bằng âm phụ âm /j/ nên dùng "a".',
        sourceTag: 'Ngữ pháp · Mạo từ',
      },
      {
        question: 'Chuyển sang bị động: "The teacher gives homework."',
        options: [
          'Homework gives by the teacher.',
          'Homework is given by the teacher.',
          'Homework was given by the teacher.',
          'Homework has given by the teacher.',
        ],
        answerIndex: 1,
        explanation: 'Hiện tại đơn bị động dùng "is given".',
        sourceTag: 'Ngữ pháp · Câu bị động',
      },
      {
        question: 'Sau "enjoy, be fond of, be interested in", động từ theo sau có dạng gì?',
        options: ['V nguyên mẫu', 'V-ing', 'to + V', 'V-ed'],
        answerIndex: 1,
        explanation: 'Sau các cấu trúc yêu thích này dùng V-ing (chủ đề Hobbies).',
        sourceTag: 'Từ vựng · Hobbies',
      },
      {
        question: 'Từ nào sau đây có nghĩa là "học bổng"?',
        options: ['contract', 'candidate', 'scholarship', 'destination'],
        answerIndex: 2,
        explanation: '"Scholarship" nghĩa là học bổng (apply for a scholarship).',
        sourceTag: 'Từ vựng · Nâng cao',
      },
      {
        question: 'Quá khứ đơn: "They ___ football yesterday."',
        options: ['play', 'played', 'are playing', 'plays'],
        answerIndex: 1,
        explanation: '"Yesterday" là dấu hiệu quá khứ đơn → "played".',
        sourceTag: 'Ngữ pháp · Quá khứ đơn',
      },
      {
        question: 'Động từ "postpone" đi với dạng nào phía sau?',
        options: ['V-ing', 'to + V', 'V nguyên mẫu', 'V3'],
        answerIndex: 0,
        explanation: '"Postpone + V-ing": hoãn làm việc gì.',
        sourceTag: 'Từ vựng · Nâng cao',
      },
    ],
  },
];

export const BENEFITS = [
  {
    icon: '🎮',
    title: 'Hỗ trợ bạn tạo hoạt động tương tác',
    description:
      'Bạn sẽ có cơ hội học hỏi cách sử dụng các công cụ trò chơi hóa để biến bài thuyết trình đơn điệu thành hoạt động hấp dẫn, khơi gợi sự chủ động của người học.',
  },
  {
    icon: '📚',
    title: 'Bạn sẽ không còn loay hoay từ con số 0',
    description:
      'Chúng tôi cung cấp cho bạn hệ thống học liệu và mẫu trò chơi để bạn tham khảo và tùy chỉnh.',
  },
  {
    icon: '✨',
    title: 'Giúp bạn tạo nên trải nghiệm học đáng nhớ',
    description:
      'Tìm hiểu sự cần thiết của việc ứng dụng gamification để tạo không khí vui vẻ, củng cố kiến thức và tăng khả năng ghi nhớ tự nhiên.',
  },
  {
    icon: '🤝',
    title: 'Cùng học hỏi & sáng tạo',
    description:
      'Không gian chia sẻ ý tưởng và kinh nghiệm EdTech để bạn tự tin phát triển phong cách giảng dạy riêng.',
  },
];

export const AI_TOOLS = [
  {
    name: 'Claude',
    description:
      'Xây dựng giáo án có cấu trúc, phát triển hoạt động và điều chỉnh nội dung theo trình độ.',
  },
  {
    name: 'ChatGPT',
    description:
      'Gợi ý ý tưởng, tạo câu hỏi từ vựng – ngữ pháp, hội thoại và trò chơi ngoại ngữ.',
  },
  {
    name: 'Gemini',
    description:
      'Tìm ý tưởng, soạn nội dung bài học và thiết kế tài liệu giảng dạy đa dạng.',
  },
];

export const VIDEO_ITEMS: VideoItem[] = [
  {
    id: 1,
    label: 'Video 1',
    title: 'Từ vựng không còn khó nhớ: Tự tay tạo game với Wordwall',
    src: encodeURI('/assets/aistudio/Video hướng dẫn/Wordwall.mp4'),
  },
  {
    id: 2,
    label: 'Video 2',
    title: 'Blooket có gì vui? Tạo quiz cực cuốn, ôn bài cực nhanh!',
    src: encodeURI('/assets/aistudio/Video hướng dẫn/Blooket.mp4'),
  },
  {
    id: 3,
    label: 'Video 3',
    title: 'Đừng để ChatGPT chỉ là công cụ hỏi đáp: Thử 5 cách ứng dụng AI vào giảng dạy!',
    src: encodeURI('/assets/aistudio/Video hướng dẫn/hướng dẫn sử dụng AI (1).mp4'),
  },
];

export const INITIAL_FEEDBACK: FeedbackItem[] = [
  {
    name: 'Nguyễn Minh Thư',
    role: 'Sinh viên sư phạm',
    stars: 5,
    text: 'Video ngắn, dễ làm theo, mình tạo được game đầu tiên trong một buổi tối.',
    avatar: '/assets/aistudio/image_2ff0e42e.jpg',
    avatarFocus: '48% 27%',
    avatarScale: 1.55,
  },
  {
    name: 'Lê Hoàng Phúc',
    role: 'Gia sư tiếng Anh',
    stars: 5,
    text: 'Template trong thư viện giúp mình tiết kiệm nhiều thời gian soạn bài.',
    avatar: '/assets/aistudio/image_004b978f.jpg',
    avatarFocus: '61% 59%',
    avatarScale: 1.85,
  },
  {
    name: 'Trần Quỳnh Anh',
    role: 'Sinh viên ngôn ngữ',
    stars: 5,
    text: 'Các bản mô phỏng Wordwall và Quizizz rất trực quan, thử ngay được trên lớp học nhóm.',
    avatar: '/assets/aistudio/image_666a01c7.jpg',
    avatarFocus: '43% 27%',
    avatarScale: 1.55,
  },
  {
    name: 'Phạm Đức Duy',
    role: 'Sinh viên năm 3 ULIS',
    stars: 5,
    text: 'Mình thích nhất phần gợi ý kết hợp Padlet và Blooket để học sinh ít ngại phát biểu hơn.',
    avatar: '/assets/aistudio/image_e0483059.jpg',
    avatarFocus: '53% 45%',
    avatarScale: 1.75,
  },
  {
    name: 'Vũ Ngọc Hân',
    role: 'Giáo sinh thực tập',
    stars: 5,
    text: 'Kho từ vựng và ngữ pháp kèm mẹo ghi nhớ rất hữu ích khi chuẩn bị giáo án dạy thử.',
    avatar: '/assets/aistudio/image_b07f2734.jpg',
    avatarFocus: '57% 38%',
    avatarScale: 2.3,
  },
  {
    name: 'Đỗ Bảo Ngọc',
    role: 'Sinh viên sư phạm Anh',
    stars: 5,
    text: 'Giao diện nhẹ nhàng, dễ tìm công cụ phù hợp cho từng phần khởi động và củng cố kiến thức.',
    avatar: '/assets/aistudio/image_5cef2b94.jpg',
    avatarFocus: '53% 34%',
    avatarScale: 1.55,
  },
];

export const PROJECT_MEMBERS: ProjectMember[] = [
  {
    name: 'Bùi Phương Nhàn',
    studentId: '25040957',
    image: '/assets/aistudio/Nh_n_319b22fb.jpg',
  },
  {
    name: 'Trần Thị Nguyệt',
    studentId: '23041120',
    image: '/assets/aistudio/Nguy_t_Tr_n_d0ab0fea.jpg',
  },
  {
    name: 'Phạm Khánh Nguyên',
    studentId: '25041759',
    image: '/assets/aistudio/kh_nh_nguy_n_8868b9fe.jpg',
  },
  {
    name: 'Đào Minh Nguyệt',
    studentId: '25040956',
    image: '/assets/aistudio/minh_nguy_t_60963e7b.jpg',
  },
  {
    name: 'Trần Khôi Nguyên',
    studentId: '25040953',
    image: '/assets/aistudio/kh_i_nguy_n_35ed7ba1.jpg',
  },
  {
    name: 'Nguyễn Xuân Nguyên',
    studentId: '25040951',
    image: '/assets/aistudio/Xu_n_nguy_n_6aa1f9e3.jpg',
  },
  {
    name: 'Phan Thị Thảo Nguyên',
    studentId: '25040952',
    image: '/assets/aistudio/image_3fd5eee6.jpg',
  },
];

export const VOCAB_TOPICS: VocabTopic[] = [
      {
        kind: 'vocab',
        title: 'Chủ đề Family (Gia đình)',
        words: [
          { word: 'father', pos: 'n', meaning: 'bố', example: 'My father cooks dinner on Sundays.' },
          { word: 'mother', pos: 'n', meaning: 'mẹ', example: 'My mother teaches English at a high school.' },
          { word: 'brother', pos: 'n', meaning: 'anh/em trai', example: 'I have two younger brothers.' },
          { word: 'sister', pos: 'n', meaning: 'chị/em gái', example: 'My elder sister lives in Hanoi.' },
          { word: 'grandparents', pos: 'n', meaning: 'ông bà', example: 'We visit my grandparents every summer.' },
          { word: 'uncle', pos: 'n', meaning: 'chú, bác, cậu', example: 'My uncle is a pilot.' },
          { word: 'aunt', pos: 'n', meaning: 'cô, dì, thím, mợ', example: 'My aunt makes delicious cakes.' },
          { word: 'cousin', pos: 'n', meaning: 'anh chị em họ', example: 'My cousin and I are the same age.' },
        ],
        collocations: [
          'nuclear family – gia đình hạt nhân (bố mẹ và con)',
          'extended family – đại gia đình',
          'family gathering – buổi họp mặt gia đình',
          'be close to someone – thân thiết với ai',
        ],
        tip: 'Tiếng Anh không phân biệt bên nội hay ngoại: uncle và aunt dùng chung. Hãy vẽ cây gia phả và gắn nhãn tiếng Anh cho từng người.',
      },
      {
        kind: 'vocab',
        title: 'Chủ đề School and Education (Trường học)',
        words: [
          { word: 'teacher', pos: 'n', meaning: 'giáo viên', example: 'The teacher explained the lesson clearly.' },
          { word: 'student', pos: 'n', meaning: 'học sinh, sinh viên', example: 'Every student must wear a uniform.' },
          { word: 'classroom', pos: 'n', meaning: 'lớp học', example: 'Our classroom is on the second floor.' },
          { word: 'homework', pos: 'n (không đếm được)', meaning: 'bài tập về nhà', example: 'I finish my homework before dinner.' },
          { word: 'exam', pos: 'n', meaning: 'kỳ thi', example: 'The final exam starts at 8 a.m.' },
          { word: 'subject', pos: 'n', meaning: 'môn học', example: 'Math is my favorite subject.' },
          { word: 'library', pos: 'n', meaning: 'thư viện', example: 'We study quietly in the library.' },
          { word: 'textbook', pos: 'n', meaning: 'sách giáo khoa', example: 'This textbook has many exercises.' },
        ],
        collocations: [
          'take/sit an exam – dự thi',
          'pass/fail an exam – đỗ/trượt kỳ thi',
          'do homework – làm bài tập',
          'hand in an assignment – nộp bài',
        ],
        tip: 'Homework là danh từ không đếm được: nói “some homework”, không nói “homeworks”. Nói “do homework”, không dùng “make homework”.',
      },
      {
        kind: 'vocab',
        title: 'Chủ đề Food and Drinks (Đồ ăn, thức uống)',
        words: [
          { word: 'breakfast', pos: 'n', meaning: 'bữa sáng', example: 'I usually have breakfast at 7 a.m.' },
          { word: 'rice', pos: 'n', meaning: 'cơm, gạo', example: 'Vietnamese people eat rice every day.' },
          { word: 'noodles', pos: 'n (số nhiều)', meaning: 'mì, phở, bún', example: 'These noodles taste great.' },
          { word: 'vegetable', pos: 'n', meaning: 'rau củ', example: 'Eat more vegetables to stay healthy.' },
          { word: 'fruit', pos: 'n', meaning: 'trái cây', example: 'Mango is my favorite fruit.' },
          { word: 'water', pos: 'n', meaning: 'nước', example: 'Drink plenty of water.' },
          { word: 'coffee', pos: 'n', meaning: 'cà phê', example: 'She drinks a cup of coffee every morning.' },
          { word: 'delicious', pos: 'adj', meaning: 'ngon', example: 'The soup smells delicious.' },
        ],
        collocations: [
          'have breakfast/lunch/dinner – ăn sáng/trưa/tối',
          'a bowl of rice – một bát cơm',
          'a glass of water – một cốc nước',
          'balanced diet – chế độ ăn cân bằng',
        ],
        tip: 'Dùng “have” cho các bữa ăn. Danh từ không đếm được (water, coffee, rice) cần lượng từ: a cup of, a glass of, a bowl of.',
      },
      {
        kind: 'vocab',
        title: 'Chủ đề Travel and Transport (Du lịch, phương tiện)',
        words: [
          { word: 'airport', pos: 'n', meaning: 'sân bay', example: 'We arrived at the airport two hours early.' },
          { word: 'ticket', pos: 'n', meaning: 'vé', example: 'I booked two train tickets online.' },
          { word: 'luggage', pos: 'n (không đếm được)', meaning: 'hành lý', example: 'Her luggage was very heavy.' },
          { word: 'passport', pos: 'n', meaning: 'hộ chiếu', example: "Don't forget your passport." },
          { word: 'destination', pos: 'n', meaning: 'điểm đến', example: 'Da Lat is a popular destination.' },
          { word: 'journey', pos: 'n', meaning: 'hành trình', example: 'The journey took five hours.' },
          { word: 'hotel', pos: 'n', meaning: 'khách sạn', example: 'We stayed at a small hotel near the beach.' },
          { word: 'map', pos: 'n', meaning: 'bản đồ', example: 'Use the map to find the museum.' },
        ],
        collocations: [
          'book a flight/ticket – đặt chuyến bay/vé',
          'check in / check out – nhận/trả phòng',
          'go sightseeing – đi tham quan',
          'pack your luggage – xếp hành lý',
        ],
        tip: 'Phân biệt: trip là chuyến đi ngắn có quay về, journey là hành trình (thường dài), travel là việc du lịch nói chung và không đếm được. Luggage cũng không đếm được: a piece of luggage.',
      },
      {
        kind: 'vocab',
        title: 'Chủ đề Health and Body (Sức khỏe, cơ thể)',
        words: [
          { word: 'headache', pos: 'n', meaning: 'đau đầu', example: 'I have a headache.' },
          { word: 'fever', pos: 'n', meaning: 'sốt', example: 'She has a high fever.' },
          { word: 'cough', pos: 'n/v', meaning: 'ho', example: 'He has a bad cough.' },
          { word: 'medicine', pos: 'n', meaning: 'thuốc', example: 'Take this medicine twice a day.' },
          { word: 'doctor', pos: 'n', meaning: 'bác sĩ', example: 'You should see a doctor.' },
          { word: 'healthy', pos: 'adj', meaning: 'khỏe mạnh', example: 'Eating vegetables keeps you healthy.' },
          { word: 'exercise', pos: 'n/v', meaning: 'tập thể dục', example: 'I exercise for 30 minutes every day.' },
          { word: 'rest', pos: 'n/v', meaning: 'nghỉ ngơi', example: 'You need to get some rest.' },
        ],
        collocations: [
          'have a headache/fever/cough – bị đau đầu/sốt/ho',
          'take medicine – uống thuốc',
          'see a doctor – đi khám bác sĩ',
          'stay healthy – giữ sức khỏe',
        ],
        tip: 'Với thuốc, dùng “take medicine”, không dùng “drink medicine”. Dùng “have a” + triệu chứng để nói mình bị bệnh gì.',
      },
      {
        kind: 'vocab',
        title: 'Chủ đề Hobbies and Free Time (Sở thích)',
        words: [
          { word: 'reading', pos: 'n', meaning: 'đọc sách', example: 'Reading helps me relax.' },
          { word: 'swimming', pos: 'n', meaning: 'bơi lội', example: 'She goes swimming every weekend.' },
          { word: 'painting', pos: 'n', meaning: 'vẽ tranh', example: 'Painting is his favorite hobby.' },
          { word: 'cooking', pos: 'n', meaning: 'nấu ăn', example: 'My father enjoys cooking.' },
          { word: 'gardening', pos: 'n', meaning: 'làm vườn', example: 'Gardening is relaxing.' },
          { word: 'photography', pos: 'n', meaning: 'nhiếp ảnh', example: 'She is interested in photography.' },
          { word: 'hiking', pos: 'n', meaning: 'đi bộ đường dài', example: 'We go hiking in the mountains.' },
          { word: 'collecting', pos: 'n', meaning: 'sưu tầm', example: 'He is fond of collecting stamps.' },
        ],
        collocations: [
          'be interested in + V-ing – quan tâm đến',
          'be fond of + V-ing – yêu thích',
          'go + V-ing – đi (swimming, hiking...)',
          'spend time on – dành thời gian cho',
        ],
        tip: 'Sau enjoy, like, love, be fond of, be interested in thường dùng V-ing. Với hoạt động ngoài trời, dùng cấu trúc go + V-ing.',
      },
      {
        kind: 'vocab',
        title: 'Từ vựng nâng cao (học thuật và đời sống)',
        words: [
          { word: 'ubiquitous', pos: 'adj', meaning: 'có mặt ở khắp nơi', example: 'Smartphones are ubiquitous in modern life.' },
          { word: 'postpone', pos: 'v', meaning: 'hoãn lại', example: 'We had to postpone the meeting.' },
          { word: 'candidate', pos: 'n', meaning: 'ứng viên', example: 'Each candidate has five minutes to speak.' },
          { word: 'scholarship', pos: 'n', meaning: 'học bổng', example: 'She won a scholarship to study abroad.' },
          { word: 'contract', pos: 'n', meaning: 'hợp đồng', example: 'Please read the contract carefully.' },
          { word: 'suggest', pos: 'v', meaning: 'gợi ý, đề xuất', example: 'I suggest taking a short break.' },
        ],
        collocations: [
          'sign a contract – ký hợp đồng',
          'apply for a scholarship – nộp đơn xin học bổng',
          'postpone doing something – hoãn làm gì',
          'a strong candidate – ứng viên mạnh',
        ],
        tip: 'Suggest và postpone đều đi với V-ing: suggest going, postpone meeting. Hãy đặt một câu của riêng bạn cho mỗi từ.',
      },
];

export const GRAMMAR_TOPICS: GrammarTopic[] = [
      {
        kind: 'grammar',
        title: 'Thì hiện tại đơn và hiện tại tiếp diễn',
        blocks: [
          {
            heading: '1. Hiện tại đơn',
            lines: [
              'Cấu trúc: (+) S + V(s/es) | (−) S + do/does not + V | (?) Do/Does + S + V?',
              'Cách dùng: thói quen, sự thật hiển nhiên, lịch trình cố định.',
              'Quy tắc thêm -s/-es: động từ tận cùng o, s, x, ch, sh thêm -es (go → goes, watch → watches); phụ âm + y đổi thành -ies (study → studies).',
            ],
            examples: ['She goes to school every day.', 'The sun rises in the east.'],
            note: 'Dấu hiệu: always, usually, often, every day, never.',
          },
          {
            heading: '2. Hiện tại tiếp diễn',
            lines: [
              'Cấu trúc: (+) S + am/is/are + V-ing | (−) S + am/is/are not + V-ing | (?) Am/Is/Are + S + V-ing?',
              'Cách dùng: hành động đang diễn ra, kế hoạch gần đã sắp xếp.',
              'Lưu ý: động từ chỉ trạng thái như know, like, want, love, understand thường không chia tiếp diễn: ✗ I am knowing → ✓ I know.',
            ],
            examples: ['Look! The baby is sleeping.', 'I am meeting her tomorrow.'],
            note: 'Dấu hiệu: now, at the moment, Look!, Listen!',
          },
          {
            heading: 'Lỗi thường gặp',
            errors: [
              '✗ She go to school → ✓ She goes to school.',
              "✗ He doesn't likes tea → ✓ He doesn't like tea.",
            ],
          },
        ],
      },
      {
        kind: 'grammar',
        title: 'Thì quá khứ đơn',
        blocks: [
          {
            lines: [
              'Cấu trúc: (+) S + V2/V-ed | (−) S + did not + V | (?) Did + S + V?',
              'Cách dùng: hành động đã xảy ra và kết thúc hẳn trong quá khứ, thường có mốc thời gian rõ ràng.',
            ],
            examples: ['I visited Hanoi last year.', 'She did not watch TV yesterday.'],
          },
          {
            heading: 'Quy tắc thêm -ed',
            lines: [
              'Thêm -ed: work → worked',
              'Đã có e, thêm -d: like → liked',
              'Phụ âm + y đổi thành -ied: study → studied',
              'Từ ngắn gấp đôi phụ âm cuối: stop → stopped',
            ],
          },
          {
            heading: 'Một số động từ bất quy tắc',
            lines: ['go – went, see – saw, have – had, buy – bought, eat – ate, come – came'],
            note: 'Dấu hiệu: yesterday, last week, two days ago, in 2020.',
          },
          {
            heading: 'Lỗi thường gặp',
            errors: [
              '✗ Did she went? → ✓ Did she go?',
              "✗ I didn't saw him → ✓ I didn't see him.",
            ],
            note: 'Sau did / did not, động từ luôn ở dạng nguyên mẫu.',
          },
        ],
      },
      {
        kind: 'grammar',
        title: 'Câu điều kiện loại 1 và loại 2',
        blocks: [
          {
            heading: 'Loại 0: sự thật hiển nhiên',
            lines: ['If + hiện tại đơn, hiện tại đơn'],
            examples: ['If you heat ice, it melts.'],
          },
          {
            heading: 'Loại 1: có thể xảy ra ở hiện tại hoặc tương lai',
            lines: ['If + hiện tại đơn, S + will + V'],
            examples: ['If it rains, we will stay at home.'],
          },
          {
            heading: 'Loại 2: không có thật hoặc khó xảy ra ở hiện tại',
            lines: [
              'If + quá khứ đơn, S + would + V',
              'Lưu ý: ở loại 2, dùng were cho mọi chủ ngữ. Unless có nghĩa là if ... not.',
            ],
            examples: [
              'If I were you, I would study harder.',
              'If I had more time, I would learn French.',
            ],
          },
          {
            heading: 'Lỗi thường gặp',
            errors: ['✗ If it will rain, we will stay → ✓ If it rains, we will stay.'],
            note: 'Mệnh đề If không dùng will.',
          },
        ],
      },
      {
        kind: 'grammar',
        title: 'Câu bị động',
        blocks: [
          {
            lines: [
              'Khi nào dùng: khi hành động quan trọng hơn người làm, hoặc không biết/không cần nói ai làm.',
              'Cấu trúc chung: S + be + V3/V-ed (+ by O)',
            ],
          },
          {
            heading: 'Công thức theo thì',
            lines: [
              'Hiện tại đơn: am/is/are + V3',
              'Quá khứ đơn: was/were + V3',
              'Tương lai đơn: will be + V3',
              'Hiện tại hoàn thành: have/has been + V3',
            ],
          },
          {
            heading: 'Cách chuyển 3 bước',
            lines: [
              '1. Lấy tân ngữ của câu chủ động làm chủ ngữ.',
              '2. Chia be theo thì của câu gốc.',
              '3. Đưa động từ về V3, thêm by + tác nhân nếu cần.',
            ],
            examples: [
              'Active: The teacher gives homework.',
              'Passive: Homework is given by the teacher.',
              'Passive: The window was broken yesterday.',
            ],
          },
          {
            heading: 'Lỗi thường gặp',
            errors: ['✗ The window broken yesterday → ✓ The window was broken yesterday.'],
            note: 'Nội động từ như happen, arrive không dùng bị động.',
          },
        ],
      },
      {
        kind: 'grammar',
        title: 'So sánh hơn và so sánh nhất',
        blocks: [
          {
            heading: 'Tính từ ngắn (1 âm tiết, hoặc 2 âm tiết tận cùng -y)',
            lines: ['So sánh hơn: adj-er + than | So sánh nhất: the adj-est'],
            examples: [
              'tall → taller → the tallest',
              'happy → happier → the happiest',
              'big → bigger → the biggest',
            ],
          },
          {
            heading: 'Tính từ dài (từ 2 âm tiết trở lên)',
            lines: ['more + adj + than | the most + adj'],
            examples: ['beautiful → more beautiful → the most beautiful'],
          },
          {
            heading: 'Bất quy tắc',
            lines: [
              'good → better → the best',
              'bad → worse → the worst',
              'far → farther/further → the farthest/furthest',
            ],
          },
          {
            heading: 'So sánh bằng',
            lines: ['as + adj + as'],
            examples: ['She is as tall as her brother.'],
          },
          {
            heading: 'Lỗi thường gặp',
            errors: ['✗ more taller → ✓ taller', '✗ the most tallest → ✓ the tallest'],
          },
        ],
      },
      {
        kind: 'grammar',
        title: 'Mạo từ a, an, the',
        blocks: [
          {
            heading: 'a / an',
            lines: [
              'Dùng với danh từ đếm được số ít, nói chung hoặc nhắc lần đầu.',
              'a trước âm phụ âm: a book, a university.',
              'an trước âm nguyên âm: an apple, an hour.',
            ],
            note: 'Dựa vào cách phát âm, không dựa vào chữ cái viết: university phát âm bắt đầu bằng /j/ nên dùng a.',
          },
          {
            heading: 'the',
            lines: ['Dùng khi người nghe đã biết rõ, vật duy nhất, so sánh nhất, nhạc cụ.'],
            examples: [
              'The sun is bright.',
              'She is the best student in class.',
              'He plays the piano.',
            ],
          },
          {
            heading: 'Không dùng mạo từ',
            lines: [
              'Danh từ số nhiều hoặc không đếm được nói chung: I like music.',
              'Bữa ăn: have breakfast.',
              'Môn học: study math.',
            ],
          },
          {
            heading: 'Lỗi thường gặp',
            errors: [
              '✗ an university → ✓ a university',
              '✗ I have a breakfast → ✓ I have breakfast.',
            ],
          },
        ],
      },
];
