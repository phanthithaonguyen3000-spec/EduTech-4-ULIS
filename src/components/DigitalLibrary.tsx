import { motion } from 'motion/react';
import { useState } from 'react';
import {
  GAMIFICATION_TEMPLATES,
  GamificationTemplateId,
  GRAMMAR_TOPICS,
  GrammarTopic,
  VOCAB_TOPICS,
  VocabTopic,
} from '../data/edutechData';
import { GamificationTemplates } from './GamificationTemplates';

function VocabPanel({ item }: { item: VocabTopic }) {
  return (
    <div className="text-[13.5px] text-[var(--ink)]">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="p-1.5 text-left text-[12px] text-[var(--mut)]">Từ</th>
              <th className="p-1.5 text-left text-[12px] text-[var(--mut)]">Loại</th>
              <th className="p-1.5 text-left text-[12px] text-[var(--mut)]">Nghĩa</th>
              <th className="p-1.5 text-left text-[12px] text-[var(--mut)]">Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            {item.words.map((w) => (
              <tr key={w.word} className="border-b border-[var(--line)] align-top">
                <td className="whitespace-nowrap px-1.5 py-1.5 font-bold text-[var(--blue)]">{w.word}</td>
                <td className="px-1.5 py-1.5">{w.pos}</td>
                <td className="px-1.5 py-1.5">{w.meaning}</td>
                <td className="px-1.5 py-1.5 italic text-[var(--mut)]">{w.example}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--line)] bg-white/75 p-3">
          <h4 className="mt-0 mb-1.5 text-[13.5px] font-bold text-[var(--blue)]">Cụm từ hay dùng</h4>
          <ul className="m-0 list-disc pl-4">
            {item.collocations.map((col) => (
              <li key={col} className="my-0.5">
                {col}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-[var(--line)] bg-[#FFFBEB]/85 p-3">
          <h4 className="mt-0 mb-1.5 text-[13.5px] font-bold text-[var(--blue)]">Mẹo ghi nhớ</h4>
          <p className="m-0 leading-relaxed text-[var(--ink)]">{item.tip}</p>
        </div>
      </div>
    </div>
  );
}

function GrammarPanel({ item }: { item: GrammarTopic }) {
  return (
    <div className="grid grid-cols-1 gap-3 text-[13.5px] text-[var(--ink)] md:grid-cols-2">
      {item.blocks.map((block, idx) => (
        <div key={idx} className="rounded-xl border border-[var(--line)] bg-white/75 p-3">
          {block.heading && (
            <h4 className="mt-0 mb-1.5 text-[13.5px] font-bold text-[var(--blue)]">{block.heading}</h4>
          )}
          {block.lines?.map((line, i) => (
            <p key={i} className="mb-1 text-[var(--ink)]">
              {line}
            </p>
          ))}
          {block.examples && (
            <div className="my-1.5 rounded-lg bg-[#FFFBEB]/90 px-2.5 py-1.5 text-[13px]">
              {block.examples.map((ex) => (
                <div key={ex}>{ex}</div>
              ))}
            </div>
          )}
          {block.errors && (
            <div className="space-y-0.5">
              {block.errors.map((err) => (
                <p key={err} className="mb-0.5 text-[var(--ink)]">
                  {err}
                </p>
              ))}
            </div>
          )}
          {block.note && <p className="mt-1 mb-0 text-[12.5px] text-[var(--mut)]">{block.note}</p>}
        </div>
      ))}
    </div>
  );
}

interface ManualSlideCarouselProps<T extends { title: string }> {
  title: string;
  emoji: string;
  thumbBg: string;
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}

function ManualSlideCarousel<T extends { title: string }>({
  title,
  emoji,
  thumbBg,
  items,
  renderItem,
}: ManualSlideCarouselProps<T>) {
  const [index, setIndex] = useState(0);
  const total = items.length;

  const goPrev = () => setIndex((prev) => (prev <= 0 ? total - 1 : prev - 1));
  const goNext = () => setIndex((prev) => (prev >= total - 1 ? 0 : prev + 1));

  return (
    <div className="rounded-2xl border border-white/80 bg-white/75 p-4.5 shadow-[0_8px_26px_rgba(11,60,97,0.07)] backdrop-blur-md transition-all duration-300 hover:shadow-[0_14px_32px_rgba(11,60,97,0.11)] sm:p-5">
      {/* Header + Manual Arrow Controls */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-3">
        <div className="flex items-center gap-2.5">
          <span
            className={`grid h-10 w-10 flex-none place-items-center rounded-xl text-[20px] ${thumbBg}`}
            aria-hidden="true"
          >
            {emoji}
          </span>
          <div>
            <h3 className="m-0 text-[17.5px] font-extrabold text-[var(--blue)]">{title}</h3>
            <div className="text-[12.5px] font-semibold text-[var(--mut)] tabular-nums">
              Bài {index + 1} / {total} · {items[index].title}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label={`${title} trước`}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[var(--blue)]/30 bg-white text-[18px] font-bold text-[var(--blue)] shadow-xs transition hover:border-[var(--blue)] hover:bg-[#EAF3FA]"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label={`${title} tiếp theo`}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[var(--blue)]/30 bg-white text-[18px] font-bold text-[var(--blue)] shadow-xs transition hover:border-[var(--blue)] hover:bg-[#EAF3FA]"
          >
            ›
          </button>
        </div>
      </div>

      {/* Horizontal Slide Track (Manual Only) */}
      <div className="overflow-hidden">
        <div
          className="flex items-start transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {items.map((item) => (
            <div key={item.title} className="w-full shrink-0 px-0.5">
              <h4 className="mt-0 mb-2.5 text-[15px] font-extrabold text-[var(--blue)]">
                {item.title}
              </h4>
              {renderItem(item)}
            </div>
          ))}
        </div>
      </div>

      {/* Slide Dots + Quick Arrow Footer */}
      <div className="mt-4 flex items-center justify-center gap-3 border-t border-[var(--line)] pt-3">
        <button
          type="button"
          onClick={goPrev}
          aria-label={`Chuyển sang bài ${title} trước`}
          className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-white/85 bg-white text-[16px] font-bold text-[var(--blue)] shadow-xs transition hover:bg-[#EAF3FA]"
        >
          ‹
        </button>
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {items.map((item, i) => (
            <button
              key={item.title}
              type="button"
              aria-label={`Xem ${item.title}`}
              onClick={() => setIndex(i)}
              className={`h-2.5 cursor-pointer rounded-full border-0 transition-all ${
                i === index
                  ? 'w-6 bg-[var(--blue)]'
                  : 'w-2.5 bg-[var(--blue)]/30 hover:bg-[var(--blue)]/55'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={goNext}
          aria-label={`Chuyển sang bài ${title} tiếp theo`}
          className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-white/85 bg-white text-[16px] font-bold text-[var(--blue)] shadow-xs transition hover:bg-[#EAF3FA]"
        >
          ›
        </button>
      </div>
    </div>
  );
}

const TEMPLATE_ICONS: Record<GamificationTemplateId, string> = {
  fish_race: '🐟',
  snake_ladder: '🐍',
  lucky_wheel: '🎡',
};

export function DigitalLibrary() {
  const [activeTemplate, setActiveTemplate] = useState<GamificationTemplateId>('fish_race');

  return (
    <motion.section
      id="thu-vien"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="border-y border-white/55 bg-white/22 py-10 backdrop-blur-[1px]"
    >
      <div className="mx-auto max-w-[1040px] px-5">
        <div className="mx-auto mb-6 block w-fit max-w-[68ch] rounded-2xl border border-white/85 bg-[linear-gradient(135deg,rgba(209,250,229,0.52),rgba(255,255,255,0.40),rgba(187,247,208,0.45))] px-6 py-3.5 text-center shadow-[0_10px_32px_rgba(16,105,84,0.12),inset_0_1px_1px_rgba(255,255,255,0.85)] backdrop-blur-xl">
          <h2 className="m-0 mb-1 text-[clamp(21px,2.8vw,28px)] font-extrabold text-[var(--blue)]">
            Thư viện số mở
          </h2>
          <p className="m-0 text-[14.5px] font-medium text-[#0E3A32]">
            Khám phá trọn bộ chủ đề Từ vựng, Ngữ pháp và các mẫu trò chơi Gamification thú vị dành cho bạn!
          </p>
        </div>

        <div className="space-y-6">
          {/* 1. Từ vựng (Manual Slide Carousel) */}
          <ManualSlideCarousel
            title="Từ vựng"
            emoji="🔤"
            thumbBg="bg-[#FEF3C7]"
            items={VOCAB_TOPICS}
            renderItem={(item) => <VocabPanel item={item} />}
          />

          {/* 2. Ngữ pháp (Manual Slide Carousel) */}
          <ManualSlideCarousel
            title="Ngữ pháp"
            emoji="⚙️"
            thumbBg="bg-[#DCEBF7]"
            items={GRAMMAR_TOPICS}
            renderItem={(item) => <GrammarPanel item={item} />}
          />

          {/* 3. Template thiết kế gamification (Button Selector - No Carousel) */}
          <div className="rounded-2xl border border-white/80 bg-white/75 p-4.5 shadow-[0_8px_26px_rgba(11,60,97,0.07)] backdrop-blur-md sm:p-5">
            <div className="mb-3.5 border-b border-[var(--line)] pb-3.5">
              <div className="flex items-center gap-2.5">
                <span
                  className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-[#DDF3F0] text-[20px]"
                  aria-hidden="true"
                >
                  🎮
                </span>
                <div>
                  <h3 className="m-0 text-[17.5px] font-extrabold text-[var(--blue)]">
                    Template thiết kế gamification
                  </h3>
                  <p className="mt-0.5 mb-0 text-[13.5px] font-medium text-[var(--mut)]">
                    Chọn mẫu trò chơi để chơi thử, sửa câu hỏi bằng nút “Thử sửa nội dung” và tải về file HTML mở riêng trên lớp.
                  </p>
                </div>
              </div>

              {/* Template Selector Buttons under Title */}
              <div className="mt-3.5 flex flex-wrap gap-2">
                {GAMIFICATION_TEMPLATES.map((tpl) => {
                  const isActive = tpl.id === activeTemplate;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveTemplate(tpl.id)}
                      className={`flex cursor-pointer items-center gap-2 rounded-xl border-2 px-4 py-2 text-[14px] font-bold whitespace-nowrap transition ${
                        isActive
                          ? 'border-[var(--blue)] bg-[var(--blue)] text-white shadow-sm'
                          : 'border-[var(--line)] bg-white/85 text-[var(--blue)] hover:border-[var(--blue)] hover:bg-white'
                      }`}
                    >
                      <span aria-hidden="true">{TEMPLATE_ICONS[tpl.id]}</span>
                      <span>{tpl.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <GamificationTemplates activeTemplateId={activeTemplate} />
          </div>
        </div>

        {/* Share Template Callout */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/80 bg-white/75 p-4 shadow-[0_6px_20px_rgba(11,60,97,0.06)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(11,60,97,0.11)]">
          <div className="min-w-[220px] flex-1">
            <h3 className="mb-0.5 text-[16px] font-bold">📤 Bạn có template hay?</h3>
            <p className="m-0 text-[14px] text-[var(--mut)]">
              Gửi bài giảng mẫu để được duyệt, ghi nhận tác giả và nhận phần thưởng cho đóng góp ban đầu.
            </p>
          </div>
          <a
            href="https://forms.gle/gx4K6RoKawnSQES26"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg bg-[var(--yel)] px-4 py-2 text-[14px] font-bold text-[#0F2940] no-underline transition hover:-translate-y-0.5 hover:shadow-md"
          >
            Gửi bài giảng mẫu
          </a>
        </div>
      </div>
    </motion.section>
  );
}
