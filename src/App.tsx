import { MotionConfig, motion } from 'motion/react';
import { useRef, useState } from 'react';
import {
  AiIllustration,
  BlooketIllustration,
  LogoMark,
  PadletIllustration,
  QuizizzIllustration,
  WordwallIllustration,
} from './components/BrandSvg';
import { DigitalLibrary } from './components/DigitalLibrary';
import { FeedbackCarousel } from './components/FeedbackCarousel';
import { SnowBackground } from './components/SnowBackground';
import {
  AI_TOOLS,
  BENEFITS,
  INITIAL_FEEDBACK,
  PROJECT_MEMBERS,
  VIDEO_ITEMS,
} from './data/edutechData';

const SECTION_REVEAL = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

const GLASS_HEADING_CLASS =
  'mx-auto mb-6 block w-fit max-w-[78ch] rounded-2xl border border-white/85 bg-[linear-gradient(135deg,rgba(209,250,229,0.52),rgba(255,255,255,0.40),rgba(187,247,208,0.45))] px-6 py-3.5 text-center shadow-[0_10px_32px_rgba(16,105,84,0.12),inset_0_1px_1px_rgba(255,255,255,0.85)] backdrop-blur-xl';

const GLASS_CARD_HOVER =
  'transition-all duration-300 hover:-translate-y-1.5 hover:border-[#186AA5]/40 hover:shadow-[0_14px_30px_rgba(11,60,97,0.13)]';

export default function App() {
  // Webinar registration state
  const [webinarName, setWebinarName] = useState('');
  const [webinarEmail, setWebinarEmail] = useState('');
  const [webinarRole, setWebinarRole] = useState('Sinh viên sư phạm');
  const [webinarStatus, setWebinarStatus] = useState<{ text: string; isError: boolean } | null>(null);

  // Feedback form state (showcase keeps default items)
  const [fbStars, setFbStars] = useState(0);
  const [fbName, setFbName] = useState('');
  const [fbComment, setFbComment] = useState('');
  const [fbStatus, setFbStatus] = useState<{ text: string; isError: boolean } | null>(null);
  const [failedVideos, setFailedVideos] = useState<Record<number, boolean>>({});
  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});

  const handleVideoPlay = (activeId: number) => {
    Object.entries(videoRefs.current).forEach(([idStr, el]) => {
      if (Number(idStr) !== activeId && el && !el.paused) {
        el.pause();
      }
    });
  };

  const handleWebinarSubmit = () => {
    const cleanName = webinarName.trim();
    const cleanEmail = webinarEmail.trim();
    if (!cleanName || !/^\S+@\S+\.\S+$/.test(cleanEmail)) {
      setWebinarStatus({
        text: 'Vui lòng nhập họ tên và email hợp lệ.',
        isError: true,
      });
      return;
    }
    setWebinarStatus({
      text: `Cảm ơn ${cleanName}! Chúng tôi sẽ gửi thông tin Webinar qua email của bạn.`,
      isError: false,
    });
  };

  const handleFeedbackSubmit = () => {
    const cleanComment = fbComment.trim();
    if (!fbStars || !cleanComment) {
      setFbStatus({
        text: 'Vui lòng chọn số sao và nhập ý kiến.',
        isError: true,
      });
      return;
    }
    setFbName('');
    setFbComment('');
    setFbStars(0);
    setFbStatus({
      text: 'Cảm ơn bạn! Phản hồi của bạn đã được ghi nhận.',
      isError: false,
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[var(--ink)]">
        {/* Subtle watercolor paper grain + drifting snow backdrop */}
        <div className="monet-paper pointer-events-none fixed inset-0 z-0" aria-hidden="true" />
        <SnowBackground />

        {/* Header */}
        <header className="sticky top-0 z-10 border-b border-white/50 bg-white/25 shadow-[0_4px_20px_rgba(11,60,97,0.06)] backdrop-blur-md">
          <div className="mx-auto flex min-h-[54px] max-w-[1160px] items-center justify-between gap-2.5 px-4 py-1.5 sm:px-5">
            <a
              href="#top"
              aria-label="EduTech 4 ULIS"
              className="flex shrink-0 items-center gap-2 text-[14.5px] font-extrabold text-[var(--blue)] no-underline transition hover:-translate-y-0.5"
            >
              <LogoMark size={30} transparent />
              <span className="hidden sm:inline">EduTech 4 ULIS</span>
            </a>

            <nav className="hidden shrink-0 items-center gap-0.5 rounded-2xl border border-white/80 bg-white/35 px-2 py-1 text-[12.5px] font-semibold shadow-[0_6px_22px_rgba(11,60,97,0.08)] backdrop-blur-md lg:flex">
              {[
                ['#loi-ich', 'Về dự án'],
                ['#cong-cu', 'Công cụ'],
                ['#thu-vien', 'Thư viện số'],
                ['#video', 'Video'],
                ['#webinar', 'Webinar'],
                ['#phan-hoi', 'Phản hồi'],
                ['#thanh-vien', 'Thành viên'],
                ['#lien-he', 'Liên hệ'],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="whitespace-nowrap rounded-xl px-2 py-1 text-[var(--blue)] no-underline transition hover:bg-white/80 hover:shadow-xs"
                >
                  {label}
                </a>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <a
                href="#webinar"
                className="inline-block whitespace-nowrap rounded-lg bg-[var(--yel)] px-3 py-1.5 text-[12.5px] font-bold text-[#0F2940] no-underline shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                Đăng ký Webinar
              </a>
            </div>
          </div>
        </header>

        <main id="top" className="relative z-[2]">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-[1040px] px-5 pt-9 pb-10 text-center sm:pt-11 sm:pb-11"
          >
            <div className="mx-auto mb-4 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5 sm:text-left">
              <div className="shrink-0 rounded-3xl border border-white/75 bg-white/30 p-2.5 shadow-[0_10px_32px_rgba(11,60,97,0.1)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/45">
                <LogoMark size={86} transparent />
              </div>
              <div>
                <h1 className="m-0 text-[clamp(34px,5.2vw,54px)] leading-[1.1] font-extrabold tracking-tight text-[var(--blue)]">
                  Edu<span className="text-[#186AA5]">Tech</span> 4 ULIS
                </h1>
                <p className="mt-1.5 mb-0 text-[clamp(14px,1.8vw,17.5px)] font-bold text-[#143958]">
                  Nhóm EduSpark - Kết nối tri thức, sáng tạo bài giảng
                </p>
              </div>
            </div>
            <p className="mx-auto max-w-[64ch] text-[15px] font-medium text-[#113350]">
              Dự án của sinh viên ULIS giúp giảng viên, gia sư và sinh viên các ngành sư phạm, ngoại ngữ tự thiết kế bài giảng điện tử và trò chơi hóa (gamification) để giờ học ngoại ngữ sinh động hơn.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <a
                href="#webinar"
                className="inline-block rounded-lg bg-[var(--yel)] px-4.5 py-2 text-[14px] font-bold text-[#0F2940] no-underline shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                Đăng ký Webinar
              </a>
              <a
                href="#thu-vien"
                className="inline-block rounded-lg border border-[var(--blue)]/75 bg-white/60 px-4.5 py-2 text-[14px] font-bold text-[var(--blue)] no-underline backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/90 hover:shadow-md"
              >
                Khám phá Thư viện số
              </a>
            </div>
          </motion.div>

          {/* About EduTech 4 ULIS */}
          <motion.section
            id="loi-ich"
            {...SECTION_REVEAL}
            className="border-y border-white/55 bg-white/22 py-10 backdrop-blur-[1px]"
          >
            <div className="mx-auto max-w-[1040px] px-5">
              <div className={GLASS_HEADING_CLASS}>
                <h2 className="m-0 mb-1 text-[clamp(21px,2.8vw,28px)] font-extrabold text-[var(--blue)]">
                  Về EduTech 4 ULIS
                </h2>
                <p className="m-0 text-[14.5px] leading-relaxed font-medium text-[#113350]">
                  Dự án EduTech 4 ULIS hướng tới nâng cao năng lực ứng dụng công nghệ, trang bị cho giảng viên và gia sư những kỹ năng thực chiến về thiết kế bài giảng điện tử, thành thạo cách sử dụng các công cụ EdTech và ứng dụng trò chơi hóa vào giờ lên lớp; đồng thời hỗ trợ học liệu sẵn có như cung cấp nguồn tài nguyên số phong phú để sinh viên dễ dàng tham khảo, lấy cảm hứng và ứng dụng trực tiếp vào các đợt kiến tập, thực tập giảng dạy hoặc công việc sau này.
                </p>
              </div>
              <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[200px_1fr]">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className={`flex flex-col items-center justify-center rounded-[26px_10px_26px_10px] border border-white/80 bg-white/32 p-5 text-center shadow-[0_10px_30px_rgba(11,60,97,0.1)] backdrop-blur-md ${GLASS_CARD_HOVER}`}
                >
                  <LogoMark size={100} transparent />
                  <div className="mt-3 text-[16.5px] font-extrabold text-[var(--blue)]">
                    Edu<span className="text-[#186AA5]">Tech</span> 4 ULIS
                  </div>
                  <div className="mt-0.5 text-[12.5px] font-semibold text-[var(--mut)]">
                    Nhóm 91 · EduSpark
                  </div>
                </motion.div>

                <div className="grid grid-cols-1 gap-4 py-2 sm:grid-cols-2">
                  {BENEFITS.map((b, idx) => {
                    const shapeClass =
                      idx % 2 === 0
                        ? 'rounded-[26px_8px_26px_8px] sm:rotate-[-1deg]'
                        : 'rounded-[8px_26px_8px_26px] sm:rotate-[1.1deg] sm:translate-y-2.5';
                    return (
                      <motion.div
                        key={b.title}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        animate={{ y: [0, idx % 2 === 0 ? -5 : -7, 0] }}
                        transition={{
                          y: {
                            duration: 3.6 + idx * 0.45,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: idx * 0.35,
                          },
                          opacity: { duration: 0.45, delay: idx * 0.07 },
                        }}
                        className={`border border-white/85 bg-white/70 p-4 shadow-[0_10px_26px_rgba(11,60,97,0.09)] backdrop-blur-md transition-all duration-300 hover:rotate-0 hover:-translate-y-2 hover:border-[#186AA5]/45 hover:shadow-[0_16px_34px_rgba(11,60,97,0.15)] ${shapeClass}`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--blue)] text-[16px] text-[var(--onblue)]">
                            {b.icon}
                          </div>
                          <h3 className="m-0 text-[15px] font-bold leading-snug text-[var(--ink)]">
                            {b.title}
                          </h3>
                        </div>
                        <p className="mt-2 mb-0 text-[13.5px] leading-snug text-[var(--mut)]">
                          {b.description}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.section>

          {/* Tools */}
          <motion.section id="cong-cu" {...SECTION_REVEAL} className="py-10">
            <div className="mx-auto max-w-[1040px] px-5">
              <div className={GLASS_HEADING_CLASS}>
                <h2 className="m-0 mb-1 text-[clamp(21px,2.8vw,28px)] font-extrabold text-[var(--blue)]">
                  Công cụ bạn sẽ làm chủ
                </h2>
                <p className="m-0 text-[14.5px] font-medium text-[#113350]">
                  Cùng học cách làm chủ các công cụ EdTech và AI phổ biến thông qua video hướng dẫn chi tiết để thiết kế giờ học tương tác nhanh hơn, sinh động hơn.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {/* 01 Wordwall */}
                <div
                  className={`flex flex-col rounded-xl border border-white/80 bg-white/75 p-4 shadow-[0_6px_22px_rgba(11,60,97,0.06)] backdrop-blur-md ${GLASS_CARD_HOVER}`}
                >
                  <div className="mb-1 text-[12.5px] font-extrabold text-[var(--mint)]">01</div>
                  <div className="mb-2.5 grid h-[88px] place-items-center overflow-hidden rounded-lg bg-[#FEF3C7]" aria-hidden="true">
                    <WordwallIllustration />
                  </div>
                  <h3 className="mt-1 mb-1 text-[15.5px] font-bold leading-snug">Wordwall – Biến từ vựng thành trò chơi</h3>
                  <p className="m-0 flex-1 text-[13.5px] text-[var(--mut)]">
                    Tạo nhanh game nối từ, vòng quay may mắn, ô chữ và trắc nghiệm từ danh sách từ vựng có sẵn.
                  </p>
                  <a
                    href="#video"
                    className="mt-3.5 inline-flex w-full items-center justify-center rounded-lg bg-[var(--yel)] px-3 py-2 text-center text-[13px] font-bold text-[#0F2940] no-underline shadow-xs transition hover:-translate-y-0.5 hover:shadow-sm"
                  >
                    Xem video hướng dẫn ngay!
                  </a>
                </div>

                {/* 02 Blooket */}
                <div
                  className={`flex flex-col rounded-xl border border-white/80 bg-white/75 p-4 shadow-[0_6px_22px_rgba(11,60,97,0.06)] backdrop-blur-md ${GLASS_CARD_HOVER}`}
                >
                  <div className="mb-1 text-[12.5px] font-extrabold text-[var(--mint)]">02</div>
                  <div className="mb-2.5 grid h-[88px] place-items-center overflow-hidden rounded-lg bg-[#DDF3F0]" aria-hidden="true">
                    <BlooketIllustration />
                  </div>
                  <h3 className="mt-1 mb-1 text-[15.5px] font-bold leading-snug">Blooket – Học tập qua những cuộc đua</h3>
                  <p className="m-0 flex-1 text-[13.5px] text-[var(--mut)]">
                    Biến bộ câu hỏi ôn tập thành các chế độ thi đua tích điểm, tạo không khí hào hứng cho lớp học.
                  </p>
                  <a
                    href="#video"
                    className="mt-3.5 inline-flex w-full items-center justify-center rounded-lg bg-[var(--yel)] px-3 py-2 text-center text-[13px] font-bold text-[#0F2940] no-underline shadow-xs transition hover:-translate-y-0.5 hover:shadow-sm"
                  >
                    Xem video hướng dẫn ngay!
                  </a>
                </div>

                {/* 03 Quizizz */}
                <div
                  className={`flex flex-col rounded-xl border border-white/80 bg-white/75 p-4 shadow-[0_6px_22px_rgba(11,60,97,0.06)] backdrop-blur-md ${GLASS_CARD_HOVER}`}
                >
                  <div className="mb-1 text-[12.5px] font-extrabold text-[var(--mint)]">03</div>
                  <div className="mb-2.5 grid h-[88px] place-items-center overflow-hidden rounded-lg bg-[#DCEBF7]" aria-hidden="true">
                    <QuizizzIllustration />
                  </div>
                  <h3 className="mt-1 mb-1 text-[15.5px] font-bold leading-snug">Quizizz – Kiểm tra kiến thức theo cách thú vị</h3>
                  <p className="m-0 flex-1 text-[13.5px] text-[var(--mut)]">
                    Thiết kế bài kiểm tra trắc nghiệm tương tác trực tiếp hoặc giao tự luyện và theo dõi kết quả.
                  </p>
                  <button
                    type="button"
                    disabled
                    className="mt-3.5 inline-flex w-full cursor-default items-center justify-center rounded-lg border border-[var(--line)] bg-[#EEF4F8] px-3 py-2 text-[13px] font-bold text-[var(--mut)]"
                  >
                    Sắp ra mắt...
                  </button>
                </div>

                {/* 04 Padlet */}
                <div
                  className={`flex flex-col rounded-xl border border-white/80 bg-white/75 p-4 shadow-[0_6px_22px_rgba(11,60,97,0.06)] backdrop-blur-md ${GLASS_CARD_HOVER}`}
                >
                  <div className="mb-1 text-[12.5px] font-extrabold text-[var(--mint)]">04</div>
                  <div className="mb-2.5 grid h-[88px] place-items-center overflow-hidden rounded-lg bg-[#FEF3C7]" aria-hidden="true">
                    <PadletIllustration />
                  </div>
                  <h3 className="mt-1 mb-1 text-[15.5px] font-bold leading-snug">Padlet – Bảng ý tưởng cho cả lớp</h3>
                  <p className="m-0 flex-1 text-[13.5px] text-[var(--mut)]">
                    Tạo bảng trực tuyến để cả lớp cùng đăng ý kiến, hình ảnh và thảo luận nhóm.
                  </p>
                  <button
                    type="button"
                    disabled
                    className="mt-3.5 inline-flex w-full cursor-default items-center justify-center rounded-lg border border-[var(--line)] bg-[#EEF4F8] px-3 py-2 text-[13px] font-bold text-[var(--mut)]"
                  >
                    Sắp ra mắt...
                  </button>
                </div>
              </div>

              {/* 05 AI Tools */}
              <div
                className={`mt-4 rounded-xl border border-white/80 bg-white/75 p-4 shadow-[0_6px_22px_rgba(11,60,97,0.06)] backdrop-blur-md ${GLASS_CARD_HOVER}`}
              >
                <div className="mb-1 text-[12.5px] font-extrabold text-[var(--mint)]">05</div>
                <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[160px_1fr]">
                  <div className="grid h-[88px] place-items-center overflow-hidden rounded-lg bg-[#DDF3F0]" aria-hidden="true">
                    <AiIllustration />
                  </div>
                  <div>
                    <h3 className="mb-1 text-[15.5px] font-bold">Các công cụ AI – Trợ lý thiết kế giáo án thông minh</h3>
                    <p className="m-0 text-[13.5px] text-[var(--mut)]">
                      Trợ lý trí tuệ nhân tạo giúp chuẩn bị bài giảng nhanh hơn và cá nhân hóa hoạt động học tập.
                    </p>
                  </div>
                </div>
                <div className="mt-3.5 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
                  {AI_TOOLS.map((ai) => (
                    <div
                      key={ai.name}
                      className="flex flex-col rounded-lg border border-[var(--line)] bg-white/70 p-3 text-[13.5px] text-[var(--mut)] transition duration-200 hover:-translate-y-0.5 hover:bg-white/95 hover:shadow-sm"
                    >
                      <b className="mb-1 text-[14.5px] text-[var(--ink)]">{ai.name}</b>
                      <p className="m-0 flex-1">{ai.description}</p>
                      {ai.name === 'ChatGPT' ? (
                        <a
                          href="#video"
                          className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-[var(--yel)] px-3 py-1.5 text-center text-[12.5px] font-bold text-[#0F2940] no-underline shadow-xs transition hover:-translate-y-0.5 hover:shadow-sm"
                        >
                          Xem video hướng dẫn ngay!
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="mt-3 inline-flex w-full cursor-default items-center justify-center rounded-lg border border-[var(--line)] bg-[#EEF4F8] px-3 py-1.5 text-[12.5px] font-bold text-[var(--mut)]"
                        >
                          Sắp ra mắt...
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </motion.section>

          {/* Digital Library */}
          <DigitalLibrary />

          {/* Video Section */}
          <motion.section id="video" {...SECTION_REVEAL} className="py-10">
            <div className="mx-auto max-w-[1040px] px-5">
              <div className={GLASS_HEADING_CLASS}>
                <h2 className="m-0 mb-1 text-[clamp(21px,2.8vw,28px)] font-extrabold text-[var(--blue)]">
                  Video hướng dẫn sử dụng các công cụ số
                </h2>
                <p className="m-0 text-[14.5px] font-medium text-[#0E3A32]">
                  Học cách sử dụng các nền tảng tạo game và các công cụ AI
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {VIDEO_ITEMS.map((vid, idx) => {
                  const showVideo = Boolean(vid.src) && !failedVideos[vid.id];
                  return (
                    <motion.div
                      key={vid.id}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.45, delay: idx * 0.06 }}
                      className={`rounded-xl border border-white/80 bg-white/75 p-3.5 shadow-[0_6px_22px_rgba(11,60,97,0.06)] backdrop-blur-md ${GLASS_CARD_HOVER}`}
                    >
                      {showVideo ? (
                        <video
                          ref={(el) => {
                            videoRefs.current[vid.id] = el;
                          }}
                          controls
                          playsInline
                          preload="metadata"
                          src={vid.src}
                          onPlay={() => handleVideoPlay(vid.id)}
                          onError={() => setFailedVideos((prev) => ({ ...prev, [vid.id]: true }))}
                          className="mb-2.5 block aspect-video w-full rounded-lg bg-black"
                        />
                      ) : (
                        <div className="relative mb-2.5 grid aspect-video place-items-center rounded-lg bg-[linear-gradient(135deg,#0B3C61,#159A84)] text-white">
                          <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--yel)] text-[16px] text-[#0F2940] transition duration-300 group-hover:scale-105">
                            ▶
                          </span>
                          <small className="absolute right-2 bottom-2 rounded bg-black/55 px-1.5 py-0.5 text-[11px]">
                            {vid.label}
                          </small>
                        </div>
                      )}
                      <h3 className="mt-1 mb-0.5 text-[15px] font-bold leading-snug text-[var(--ink)]">
                        {vid.title}
                      </h3>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.section>

          {/* Webinar */}
          <motion.section
            id="webinar"
            {...SECTION_REVEAL}
            className="border-y border-white/55 bg-white/22 py-10 backdrop-blur-[1px]"
          >
            <div className="mx-auto max-w-[1040px] px-5">
              <div className={GLASS_HEADING_CLASS}>
                <h2 className="m-0 mb-1 text-[clamp(21px,2.8vw,28px)] font-extrabold text-[var(--blue)]">
                  Webinar “Cùng thiết kế bài giảng điện tử tương tác”
                </h2>
                <p className="m-0 text-[14.5px] font-medium text-[#0E3A32]">
                  Buổi chia sẻ kinh nghiệm ứng dụng gamification và thiết kế trò chơi trực tiếp dành cho gia sư, giảng viên và sinh viên các khoa sư phạm và ngôn ngữ.
                </p>
              </div>
              <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-2">
                <div className="relative pl-5 before:absolute before:top-4 before:bottom-4 before:left-[11px] before:w-[3px] before:rounded-full before:bg-[var(--blue)]/75">
                  <ul className="m-0 list-none space-y-4 p-0">
                    {[
                      {
                        icon: '📅',
                        title: '04/03/2027',
                        desc: 'Diễn ra Webinar cùng chuyên gia hoặc anh chị sinh viên giàu kinh nghiệm EdTech.',
                        tileBg: 'bg-[#FEF3C7]',
                      },
                      {
                        icon: '🎯',
                        title: 'Nội dung',
                        desc: 'Chia sẻ thực tế, thực hành làm game, minigame có quà tặng.',
                        tileBg: 'bg-[#DDF3F0]',
                      },
                      {
                        icon: '🎁',
                        title: 'Quyền lợi',
                        desc: 'Nhận mẫu template và truy cập Thư viện số mở.',
                        tileBg: 'bg-[#DCEBF7]',
                      },
                    ].map((item) => (
                      <li key={item.title} className="relative pl-5">
                        <span
                          aria-hidden="true"
                          className="absolute top-6 -left-[16px] h-4 w-4 rounded-full border-[3px] border-[var(--blue)] bg-[var(--yel)] shadow-xs"
                        />
                        <div
                          className={`flex items-start gap-3.5 rounded-2xl border border-white/85 bg-white/75 p-4.5 shadow-[0_8px_24px_rgba(11,60,97,0.08)] backdrop-blur-md ${GLASS_CARD_HOVER}`}
                        >
                          <div
                            aria-hidden="true"
                            className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/80 text-[22px] shadow-xs ${item.tileBg}`}
                          >
                            {item.icon}
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="mt-0 mb-1 text-[16.5px] font-extrabold text-[var(--blue)]">
                              {item.title}
                            </h3>
                            <p className="m-0 text-[14.5px] leading-relaxed text-[var(--ink)]">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

              <div
                className={`rounded-xl border border-white/80 bg-white/75 p-4.5 shadow-[0_6px_22px_rgba(11,60,97,0.06)] backdrop-blur-md ${GLASS_CARD_HOVER}`}
              >
                <h3 className="mt-0 mb-1.5 text-[16px] font-bold">Đăng ký tham gia</h3>
                <div>
                  <label htmlFor="wb-name" className="mt-2.5 mb-1 block text-[13px] font-bold">
                    Họ và tên
                  </label>
                  <input
                    id="wb-name"
                    autoComplete="name"
                    value={webinarName}
                    onChange={(e) => setWebinarName(e.target.value)}
                    className="w-full rounded-lg border border-[var(--line)] bg-white/85 px-2.5 py-2 text-[14px] text-[var(--ink)]"
                  />

                  <label htmlFor="wb-email" className="mt-2.5 mb-1 block text-[13px] font-bold">
                    Email
                  </label>
                  <input
                    id="wb-email"
                    type="email"
                    autoComplete="email"
                    value={webinarEmail}
                    onChange={(e) => setWebinarEmail(e.target.value)}
                    className="w-full rounded-lg border border-[var(--line)] bg-white/85 px-2.5 py-2 text-[14px] text-[var(--ink)]"
                  />

                  <label htmlFor="wb-role" className="mt-2.5 mb-1 block text-[13px] font-bold">
                    Bạn là
                  </label>
                  <select
                    id="wb-role"
                    value={webinarRole}
                    onChange={(e) => setWebinarRole(e.target.value)}
                    className="w-full rounded-lg border border-[var(--line)] bg-white/85 px-2.5 py-2 text-[14px] text-[var(--ink)]"
                  >
                    <option>Sinh viên sư phạm</option>
                    <option>Sinh viên ngôn ngữ</option>
                    <option>Giảng viên</option>
                    <option>Gia sư</option>
                  </select>

                  <label className="mt-2.5 mb-1 block text-[13px] font-bold">Hình thức tham dự</label>
                  <p className="m-0 rounded-lg border border-[var(--line)] bg-white/85 px-2.5 py-2 text-[14px] font-bold text-[var(--blue)]">
                    💻 Trực tuyến qua Zoom
                  </p>

                  <p className="mt-3.5">
                    <button
                      type="button"
                      onClick={handleWebinarSubmit}
                      className="cursor-pointer rounded-lg bg-[var(--yel)] px-4.5 py-2 text-[14px] font-bold text-[#0F2940] transition hover:-translate-y-0.5 hover:shadow-md"
                    >
                      Đăng ký tham gia
                    </button>
                  </p>
                </div>
                <div
                  className={`mt-2 min-h-5 text-[13.5px] font-bold ${
                    webinarStatus?.isError ? 'text-[#D6453D]' : 'text-[var(--mint)]'
                  }`}
                  role="status"
                >
                  {webinarStatus?.text}
                </div>
              </div>
              </div>
            </div>
          </motion.section>

          {/* Feedback */}
          <motion.section id="phan-hoi" {...SECTION_REVEAL} className="py-10">
            <div className="mx-auto max-w-[1040px] px-5">
              <div className={GLASS_HEADING_CLASS}>
                <h2 className="m-0 text-[clamp(21px,2.8vw,28px)] font-extrabold text-[var(--blue)]">
                  Người dùng nói gì
                </h2>
              </div>

              <FeedbackCarousel items={INITIAL_FEEDBACK} />

              <div
                className={`mx-auto mt-7 max-w-[660px] rounded-xl border border-white/80 bg-white/75 p-5 shadow-[0_6px_22px_rgba(11,60,97,0.06)] backdrop-blur-md ${GLASS_CARD_HOVER}`}
              >
                <h3 className="mt-0 mb-2 text-[16px] font-bold text-[var(--blue)]">
                  Gửi phản hồi của bạn
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-[auto_1fr] sm:items-end">
                  <div>
                    <label id="sl" className="mb-1 block text-[13px] font-bold">
                      Mức độ hài lòng
                    </label>
                    <div className="flex gap-1 py-1" role="group" aria-labelledby="sl">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          aria-label={`${star} sao`}
                          onClick={() => setFbStars(star)}
                          className={`cursor-pointer border-0 bg-transparent p-0 text-[24px] transition hover:scale-110 ${
                            star <= fbStars ? 'text-[var(--yel)]' : 'text-[var(--line)]'
                          }`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="fb-name" className="mb-1 block text-[13px] font-bold">
                      Tên (có thể để trống)
                    </label>
                    <input
                      id="fb-name"
                      value={fbName}
                      onChange={(e) => setFbName(e.target.value)}
                      className="w-full rounded-lg border border-[var(--line)] bg-white/85 px-2.5 py-2 text-[14px] text-[var(--ink)]"
                    />
                  </div>
                </div>

                <label htmlFor="fb-comment" className="mt-3 mb-1 block text-[13px] font-bold">
                  Ý kiến của bạn
                </label>
                <textarea
                  id="fb-comment"
                  rows={3}
                  value={fbComment}
                  onChange={(e) => setFbComment(e.target.value)}
                  className="w-full rounded-lg border border-[var(--line)] bg-white/85 px-2.5 py-2 text-[14px] text-[var(--ink)]"
                />

                <p className="mt-3.5 mb-0">
                  <button
                    type="button"
                    onClick={handleFeedbackSubmit}
                    className="cursor-pointer rounded-lg bg-[var(--yel)] px-4.5 py-2 text-[14px] font-bold text-[#0F2940] transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    Gửi phản hồi
                  </button>
                </p>

                <div
                  className={`mt-2 min-h-5 text-[13.5px] font-bold ${
                    fbStatus?.isError ? 'text-[#D6453D]' : 'text-[var(--mint)]'
                  }`}
                  role="status"
                >
                  {fbStatus?.text}
                </div>
              </div>
            </div>
          </motion.section>

          {/* Project Members */}
          <motion.section
            id="thanh-vien"
            {...SECTION_REVEAL}
            className="border-t border-white/55 bg-white/22 py-10 backdrop-blur-[1px]"
          >
            <div className="mx-auto max-w-[1040px] px-5">
              <div className={GLASS_HEADING_CLASS}>
                <h2 className="m-0 mb-1 text-[clamp(21px,2.8vw,28px)] font-extrabold text-[var(--blue)]">
                  Các thành viên EduSpark
                </h2>
                <p className="m-0 text-[14.5px] font-medium text-[#0E3A32]">
                  Gặp gỡ các thành viên đã cùng xây dựng dự án EduTech 4 ULIS
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-5">
                {PROJECT_MEMBERS.map((member, idx) => (
                  <motion.div
                    key={member.studentId}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.05 }}
                    className={`group w-full max-w-[235px] sm:w-[calc(50%-10px)] md:w-[calc(33.333%-14px)] lg:w-[calc(25%-15px)] rounded-2xl border border-white/85 bg-white/75 p-3.5 text-center shadow-[0_8px_24px_rgba(11,60,97,0.07)] backdrop-blur-md ${GLASS_CARD_HOVER}`}
                  >
                    <div className="mb-3 aspect-[4/5] w-full overflow-hidden rounded-xl border border-white/80 bg-[#E6F1F8]">
                      <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="m-0 text-[15px] font-bold leading-snug text-[var(--blue)]">
                      {member.name}
                    </h3>
                    <p className="mt-1 mb-0 text-[13px] font-semibold text-[var(--mut)]">
                      MSSV: {member.studentId}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        </main>

        {/* Footer */}
        <motion.footer
          id="lien-he"
          {...SECTION_REVEAL}
          className="relative z-[2] bg-[var(--blue)]/95 pt-8 pb-6 text-[13.5px] text-[var(--onblue)] backdrop-blur-md"
        >
          <div className="mx-auto grid max-w-[1040px] grid-cols-[repeat(auto-fit,minmax(215px,1fr))] gap-5 px-5">
            <div>
              <b className="text-[17px]">EduTech 4 ULIS</b>
              <p className="my-1">Kết nối tri thức, sáng tạo bài giảng</p>
              <p className="my-1">
                Dự án của Nhóm 91 – EduSpark, Trường Đại học Ngoại ngữ, ĐHQG Hà Nội (ULIS).
              </p>
            </div>
            <div>
              <b>Liên hệ</b>
              <p className="my-1">Người liên lạc: Bùi Phương Nhàn (Trưởng nhóm)</p>
              <p className="my-1">
                Điện thoại:{' '}
                <a href="tel:0817996799" className="text-[var(--yel)]">
                  0817 996 799
                </a>
              </p>
              <p className="my-1">
                Email:{' '}
                <a href="mailto:ph.nhnb1408@gmail.com" className="text-[var(--yel)]">
                  ph.nhnb1408@gmail.com
                </a>
              </p>
            </div>
            <div>
              <b>Theo dõi</b>
              <p className="my-1">Facebook và TikTok: EduTech 4 ULIS</p>
              <p className="my-1">Đơn vị chủ quản: Trung tâm CNTT–Truyền thông và Học liệu, ULIS</p>
            </div>
          </div>
        </motion.footer>
      </div>
    </MotionConfig>
  );
}
