import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  DEFAULT_FISH_NAMES,
  GAMIFICATION_TEMPLATES,
  GamificationQuestion,
  GamificationTemplateConfig,
  GamificationTemplateId,
} from '../data/edutechData';
import { downloadStandaloneHtmlGame } from '../utils/exportHtmlGame';
import {
  playErrorSound,
  playSuccessSound,
  playVictorySound,
} from '../utils/soundEffects';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const FISH_COLORS = [
  '#F97316',
  '#0EA5E9',
  '#F59E0B',
  '#EC4899',
  '#10B981',
  '#8B5CF6',
  '#EF4444',
  '#14B8A6',
];
const TEAM_COLORS = ['#EF4444', '#2563EB', '#10B981', '#D97706'];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* =========================================================
   1. GAME ĐUA CÁ (1–40 Học sinh, Dán tên ngẫu nhiên, Đớp mồi + Pop-up, 6 chặng)
   ========================================================= */
interface FishRaceProps {
  questions: GamificationQuestion[];
  fishNames: string[];
  muted: boolean;
}

interface FishRunner {
  id: number;
  name: string;
  score: number;
  color: string;
  baseY: number;
  phase: number;
}

function FishRaceGame({ questions, fishNames, muted }: FishRaceProps) {
  const maxStages = Math.min(6, questions.length);
  const [runners, setRunners] = useState<FishRunner[]>(() => {
    const list = fishNames.slice(0, 40);
    return list.map((name, idx) => ({
      id: idx,
      name,
      score: 0,
      color: FISH_COLORS[idx % FISH_COLORS.length],
      baseY: 16 + ((idx + 0.5) / list.length) * 318,
      phase: (idx * 0.9) % (Math.PI * 2),
    }));
  });

  const [stageIdx, setStageIdx] = useState(0);
  const [racing, setRacing] = useState(false);
  const [wormY, setWormY] = useState<number | null>(null);
  const [statusText, setStatusText] = useState('Sẵn sàng xuất phát! Bấm Bắt đầu để đàn cá tranh mồi.');
  const [popupFishId, setPopupFishId] = useState<number | null>(null);
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [isDone, setIsDone] = useState(false);

  const riverRef = useRef<HTMLDivElement | null>(null);
  const fishNodeRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const rafRef = useRef<number>(0);

  // Sync runners if teacher updates fishNames
  useEffect(() => {
    cancelAnimationFrame(rafRef.current);
    const list = fishNames.slice(0, 40);
    setRunners(
      list.map((name, idx) => ({
        id: idx,
        name,
        score: 0,
        color: FISH_COLORS[idx % FISH_COLORS.length],
        baseY: 16 + ((idx + 0.5) / list.length) * 318,
        phase: (idx * 0.9) % (Math.PI * 2),
      }))
    );
    setStageIdx(0);
    setRacing(false);
    setWormY(null);
    setPopupFishId(null);
    setPickedOpt(null);
    setIsDone(false);
    setStatusText('Sẵn sàng xuất phát! Bấm Bắt đầu để đàn cá tranh mồi.');
  }, [fishNames]);

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const resetTransforms = () => {
    runners.forEach((f) => {
      const el = fishNodeRefs.current[f.id];
      if (el) el.style.transform = 'translate3d(0px, 0px, 0px)';
    });
  };

  const launchStage = (targetStage: number) => {
    if (targetStage >= maxStages || runners.length === 0) {
      setIsDone(true);
      playVictorySound(muted);
      return;
    }

    setRacing(true);
    setPopupFishId(null);
    setPickedOpt(null);
    resetTransforms();

    const chosenIdx = Math.floor(Math.random() * runners.length);
    const chosen = runners[chosenIdx];
    setWormY(chosen.baseY);
    setStatusText(`Chặng ${targetStage + 1}/${maxStages}: Đàn cá đang bơi đua tranh mồi giun!`);

    const riverW = riverRef.current?.clientWidth || 720;
    const chosenEl = fishNodeRefs.current[chosen.id];
    const chosenW = chosenEl ? chosenEl.offsetWidth : 105;
    const finishX = Math.max(180, riverW - 62 - chosenW);
    const xPos = runners.map(() => 0);
    const speeds = runners.map((_, idx) =>
      idx === chosenIdx ? 4.4 + Math.random() * 0.55 : 2.1 + Math.random() * 1.4
    );

    let tick = 0;
    const step = () => {
      tick += 0.14;
      let hitWorm = false;
      for (let i = 0; i < runners.length; i++) {
        xPos[i] += speeds[i] + Math.sin(tick + runners[i].phase) * 0.55;
        const bobY = Math.sin(tick * 1.3 + runners[i].phase) * 3.5;
        const el = fishNodeRefs.current[runners[i].id];
        if (el) {
          el.style.transform = `translate3d(${xPos[i].toFixed(1)}px, ${bobY.toFixed(1)}px, 0)`;
        }
        if (i === chosenIdx && xPos[i] >= finishX) {
          hitWorm = true;
        }
      }

      if (hitWorm) {
        cancelAnimationFrame(rafRef.current);
        setWormY(null);
        playSuccessSound(muted);
        setStatusText(`🪱 ${chosen.name} đã đớp được mồi!`);
        setTimeout(() => {
          setPopupFishId(chosen.id);
        }, 380);
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
  };

  const handlePopupAnswer = (optIdx: number) => {
    if (pickedOpt !== null || popupFishId === null) return;
    setPickedOpt(optIdx);
    const q = questions[stageIdx];
    const isCorrect = optIdx === q.answerIndex;

    if (isCorrect) {
      playSuccessSound(muted);
      setRunners((prev) =>
        prev.map((f) => (f.id === popupFishId ? { ...f, score: f.score + 10 } : f))
      );
    } else {
      playErrorSound(muted);
    }

    setTimeout(() => {
      const next = stageIdx + 1;
      setPopupFishId(null);
      setPickedOpt(null);
      setRacing(false);
      setStageIdx(next);
      if (next >= maxStages) {
        setIsDone(true);
        playVictorySound(muted);
      } else {
        launchStage(next);
      }
    }, 1350);
  };

  const handleRestart = () => {
    cancelAnimationFrame(rafRef.current);
    setRunners((prev) => prev.map((f) => ({ ...f, score: 0 })));
    setStageIdx(0);
    setRacing(false);
    setWormY(null);
    setPopupFishId(null);
    setPickedOpt(null);
    setIsDone(false);
    setStatusText('Sẵn sàng xuất phát! Bấm Bắt đầu để đàn cá tranh mồi.');
    resetTransforms();
  };

  const compact = runners.length > 16;
  const activeFish = runners.find((f) => f.id === popupFishId) ?? null;
  const currentQ = questions[stageIdx];
  const sortedWinners = [...runners].sort((a, b) => b.score - a.score).slice(0, 5);

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-[#B7D8EC] bg-white shadow-inner">
      <div
        ref={riverRef}
        className="relative h-[350px] overflow-hidden bg-[linear-gradient(180deg,#25C4AB_0%,#138D84_62%,#0B5C59_100%)]"
      >
        {/* Finish Line */}
        <div className="pointer-events-none absolute top-0 right-[62px] bottom-0 w-1 border-r-[3px] border-dashed border-white/55" />

        {/* Worm Bait */}
        {wormY !== null && (
          <motion.div
            initial={{ scale: 0, y: -16 }}
            animate={{ scale: 1, y: 0 }}
            style={{ top: `${wormY}px` }}
            className="pointer-events-none absolute right-[46px] z-[4] -translate-y-1/2 text-[26px] drop-shadow-md"
          >
            🪱
          </motion.div>
        )}

        {/* Swimming Fish Roster (1..40) */}
        {runners.map((f) => (
          <div
            key={f.id}
            ref={(el) => {
              fishNodeRefs.current[f.id] = el;
            }}
            style={{ top: `${f.baseY - 11}px` }}
            className={`pointer-events-none absolute left-3 z-[2] flex items-center gap-1.5 will-change-transform ${
              popupFishId === f.id ? 'z-[5] drop-shadow-[0_0_8px_#F6C83E]' : ''
            }`}
          >
            <span
              className={`max-w-[92px] truncate rounded-full bg-white/92 font-extrabold whitespace-nowrap text-[#0B253C] shadow-xs ${
                compact ? 'px-1.5 py-0 text-[10px]' : 'px-2 py-0.5 text-[11px]'
              }`}
            >
              {f.name}
            </span>
            <svg
              viewBox="0 0 60 36"
              width={compact ? 26 : 34}
              height={compact ? 17 : 22}
              aria-hidden="true"
            >
              <polygon points="15,18 1,6 1,30" fill={f.color} />
              <ellipse cx="34" cy="18" rx="22" ry="13" fill={f.color} />
              <circle cx="47" cy="15" r="3" fill="#FFFFFF" />
              <circle cx="48" cy="15" r="1.4" fill="#0B253C" />
            </svg>
          </div>
        ))}

        {/* Pop-up Question for the Winning Worm-Biter Fish */}
        <AnimatePresence>
          {popupFishId !== null && activeFish && currentQ && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex items-center justify-center bg-[rgba(8,46,66,0.58)] p-4 backdrop-blur-[3px]"
            >
              <motion.div
                initial={{ scale: 0.9, y: 10 }}
                animate={{ scale: 1, y: 0 }}
                className="w-full max-w-[490px] rounded-2xl border-2 border-[#186AA5] bg-white p-4 shadow-xl"
              >
                <div className="mb-1 text-[12px] font-extrabold text-[var(--mint)]">
                  Chặng {stageIdx + 1}/{maxStages} · 🐟 Cá đớp mồi: {activeFish.name}
                </div>
                <h4 className="mt-0 mb-3 text-[15px] font-extrabold text-[var(--blue)]">
                  {currentQ.question}
                </h4>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {currentQ.options.map((opt, idx) => {
                    const isCorrect = pickedOpt !== null && idx === currentQ.answerIndex;
                    const isWrong = pickedOpt === idx && idx !== currentQ.answerIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handlePopupAnswer(idx)}
                        className={`cursor-pointer rounded-xl border-2 px-3 py-2 text-left text-[13px] font-bold transition ${
                          isCorrect
                            ? 'border-[#128773] bg-[#DCFCE7] text-[#0F5132]'
                            : isWrong
                            ? 'border-[#D6453D] bg-[#FEE2E2] text-[#7F1D1D]'
                            : 'border-[var(--line)] bg-[#F8FBFE] text-[var(--ink)] hover:border-[var(--blue)]'
                        }`}
                      >
                        {OPTION_LETTERS[idx]}. {opt}
                      </button>
                    );
                  })}
                </div>
                {pickedOpt !== null && (
                  <div
                    className={`mt-2.5 text-[12.5px] font-bold ${
                      pickedOpt === currentQ.answerIndex ? 'text-[#128773]' : 'text-[#D6453D]'
                    }`}
                  >
                    {pickedOpt === currentQ.answerIndex
                      ? `✓ Chính xác! +10 điểm cho ${activeFish.name}. ${currentQ.explanation}`
                      : `✗ Chưa đúng! Đáp án đúng: ${currentQ.options[currentQ.answerIndex]}`}
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Podium Overlay after 6 Stages */}
        {isDone && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[rgba(8,46,66,0.9)] p-5 text-center text-white">
            <div className="text-[36px]" aria-hidden="true">
              🏆🐟🎉
            </div>
            <h4 className="mt-1 mb-2 text-[17px] font-extrabold text-[var(--yel)]">
              Tổng kết {maxStages} chặng Đua cá
            </h4>
            <div className="mb-3 space-y-1 text-[13.5px]">
              {sortedWinners.map((f, i) => (
                <div key={f.id}>
                  <b>
                    #{i + 1} {f.name}
                  </b>{' '}
                  — {f.score} điểm
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={handleRestart}
              className="cursor-pointer rounded-lg bg-[var(--yel)] px-4 py-1.5 text-[13px] font-bold text-[#0F2940]"
            >
              ↻ Đua lượt mới
            </button>
          </div>
        )}
      </div>

      {/* Bottom Race Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] bg-[#F5FAFE] px-4 py-2.5">
        <div className="text-[13px] font-bold text-[var(--blue)]">
          Chặng {Math.min(stageIdx + 1, maxStages)}/{maxStages} · {runners.length} cá · {statusText}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={racing || isDone}
            onClick={() => launchStage(stageIdx)}
            className="cursor-pointer rounded-lg bg-[var(--yel)] px-3.5 py-1.5 text-[13px] font-extrabold text-[#0F2940] shadow-xs transition hover:-translate-y-0.5 disabled:opacity-55"
          >
            {racing ? 'Đang đua...' : `▶ Bắt đầu chặng ${stageIdx + 1}`}
          </button>
          <button
            type="button"
            onClick={handleRestart}
            className="cursor-pointer rounded-lg border border-[var(--line)] bg-white px-2.5 py-1.5 text-[12.5px] font-bold text-[var(--blue)]"
          >
            ↻ Chơi lại
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   2. GAME RỒNG RẮN LÊN MÂY (Snake & Ladder · 4 Team · Max 6 lượt)
   ========================================================= */
const LADDERS: Record<number, number> = { 3: 11, 11: 20, 15: 26 };
const SNAKES: Record<number, number> = { 16: 9, 22: 14, 28: 18 };
const PAWN_OFFSETS = [
  [-8, -8],
  [8, -8],
  [-8, 8],
  [8, 8],
];

function getCellPercent(num: number) {
  const idx = Math.max(0, Math.min(29, num - 1));
  const rowFromBottom = Math.floor(idx / 6);
  const colRaw = idx % 6;
  const col = rowFromBottom % 2 === 0 ? colRaw : 5 - colRaw;
  const rowFromTop = 4 - rowFromBottom;
  return { x: ((col + 0.5) / 6) * 100, y: ((rowFromTop + 0.5) / 5) * 100 };
}

function SnakeLadderGame({
  questions,
  muted,
}: {
  questions: GamificationQuestion[];
  muted: boolean;
}) {
  const maxTurns = Math.min(6, questions.length);
  const [positions, setPositions] = useState([1, 1, 1, 1]);
  const [turn, setTurn] = useState(0);
  const [phase, setPhase] = useState<'roll' | 'question'>('roll');
  const [diceVal, setDiceVal] = useState(0);
  const [rolling, setRolling] = useState(false);
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [answeredOk, setAnsweredOk] = useState(false);

  const isDone = turn >= maxTurns;
  const currentQ = questions[turn];

  const handleRoll = () => {
    if (rolling || isDone) return;
    setRolling(true);
    const val = 1 + Math.floor(Math.random() * 6);
    setDiceVal(val);
    setTimeout(() => {
      setRolling(false);
      setPhase('question');
      setPickedOpt(null);
      setAnsweredOk(false);
    }, 450);
  };

  const handlePickOpt = (idx: number) => {
    if (answeredOk || !currentQ) return;
    setPickedOpt(idx);
    if (idx === currentQ.answerIndex) {
      setAnsweredOk(true);
      playSuccessSound(muted);
    } else {
      playErrorSound(muted);
    }
  };

  const handleAwardTeam = (teamIdx: number) => {
    const nextPositions = [...positions];
    nextPositions[teamIdx] = Math.min(30, nextPositions[teamIdx] + diceVal);
    setPositions(nextPositions);
    playSuccessSound(muted);

    setTimeout(() => {
      const landed = nextPositions[teamIdx];
      if (LADDERS[landed]) {
        const climbed = [...nextPositions];
        climbed[teamIdx] = LADDERS[landed];
        setPositions(climbed);
        playSuccessSound(muted);
      } else if (SNAKES[landed]) {
        const slid = [...nextPositions];
        slid[teamIdx] = SNAKES[landed];
        setPositions(slid);
        playErrorSound(muted);
      }
      setTimeout(() => {
        const nextTurn = turn + 1;
        setTurn(nextTurn);
        setPhase('roll');
        setPickedOpt(null);
        setAnsweredOk(false);
        if (nextTurn >= maxTurns) {
          playVictorySound(muted);
        }
      }, 750);
    }, 600);
  };

  const handleRestart = () => {
    setPositions([1, 1, 1, 1]);
    setTurn(0);
    setPhase('roll');
    setDiceVal(0);
    setPickedOpt(null);
    setAnsweredOk(false);
  };

  const cells: number[] = [];
  for (let rTop = 0; rTop < 5; rTop++) {
    const rBot = 4 - rTop;
    for (let c = 0; c < 6; c++) {
      const colIdx = rBot % 2 === 0 ? c : 5 - c;
      cells.push(rBot * 6 + colIdx + 1);
    }
  }

  const maxPos = Math.max(...positions);
  const winners = positions
    .map((p, i) => (p === maxPos ? `Team ${i + 1}` : null))
    .filter(Boolean)
    .join(', ');

  return (
    <div className="rounded-2xl border-2 border-[#B7D8EC] bg-white p-3.5 shadow-inner">
      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-[1.1fr_0.9fr]">
        {/* Left: Snake & Ladder Board */}
        <div className="relative aspect-[6/5] overflow-hidden rounded-xl border-2 border-[#9AC4DF] bg-[#F8FBFE]">
          <div className="grid h-full w-full grid-cols-6 grid-rows-5">
            {cells.map((num) => (
              <div
                key={num}
                className={`flex flex-col justify-between border border-[#0B3C61]/10 p-1 text-[10.5px] font-extrabold ${
                  num % 2 === 0 ? 'bg-[#FEF9C3]' : 'bg-[#E0F2FE]'
                }`}
              >
                <span>{num}</span>
                {LADDERS[num] && (
                  <span className="text-[9.5px] text-[#15803D]">🪜→{LADDERS[num]}</span>
                )}
                {SNAKES[num] && (
                  <span className="text-[9.5px] text-[#DC2626]">🐍→{SNAKES[num]}</span>
                )}
              </div>
            ))}
          </div>

          <svg
            viewBox="0 0 600 500"
            className="pointer-events-none absolute inset-0 z-[2] h-full w-full opacity-75"
            aria-hidden="true"
          >
            <line x1="250" y1="450" x2="450" y2="350" stroke="#B45309" strokeWidth="6" strokeDasharray="10 8" />
            <line x1="450" y1="350" x2="150" y2="150" stroke="#15803D" strokeWidth="6" strokeDasharray="10 8" />
            <path d="M150 250 Q230 320 250 350" fill="none" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
            <path d="M350 50 Q420 120 350 250" fill="none" stroke="#7C3AED" strokeWidth="6" strokeLinecap="round" />
          </svg>

          {/* 4 Animated Team Pawns */}
          {positions.map((pos, idx) => {
            const pt = getCellPercent(pos);
            return (
              <div
                key={idx}
                style={{
                  left: `calc(${pt.x}% + ${PAWN_OFFSETS[idx][0]}px)`,
                  top: `calc(${pt.y}% + ${PAWN_OFFSETS[idx][1]}px)`,
                  backgroundColor: TEAM_COLORS[idx],
                }}
                className="absolute z-[4] grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white text-[9.5px] font-black text-white shadow-md transition-all duration-700 ease-out"
              >
                T{idx + 1}
              </div>
            );
          })}
        </div>

        {/* Right: Team Scoreboard + Dice + Question + Award Team */}
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-4 gap-1.5">
            {positions.map((p, i) => (
              <div
                key={i}
                style={{ backgroundColor: TEAM_COLORS[i] }}
                className="rounded-lg p-1.5 text-center text-[11px] font-extrabold text-white"
              >
                Team {i + 1}
                <div className="text-[12px]">Ô {p}</div>
              </div>
            ))}
          </div>

          {isDone ? (
            <div className="rounded-xl border border-[#16A34A]/40 bg-[#DCFCE7] p-5 text-center">
              <div className="text-[32px]" aria-hidden="true">
                🏆🎲
              </div>
              <h4 className="mt-1 mb-1 text-[16px] font-extrabold text-[#0F5132]">
                {winners} chiến thắng!
              </h4>
              <p className="mb-3 text-[13px] text-[#0F5132]">
                Đi xa nhất tới ô số <b>{maxPos}/30</b> sau {maxTurns} lượt.
              </p>
              <button
                type="button"
                onClick={handleRestart}
                className="cursor-pointer rounded-lg bg-[var(--yel)] px-4 py-1.5 text-[13px] font-bold text-[#0F2940]"
              >
                ↻ Chơi lại
              </button>
            </div>
          ) : phase === 'roll' ? (
            <div className="flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[#F3F9FD] p-4">
              <motion.div
                animate={rolling ? { rotate: 360, scale: 1.12 } : { rotate: 0, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border-2 border-[var(--blue)] bg-white text-[24px] font-black text-[var(--blue)]"
              >
                {diceVal > 0 && rolling ? diceVal : '🎲'}
              </motion.div>
              <div>
                <div className="mb-1.5 text-[13.5px] font-extrabold text-[var(--blue)]">
                  Lượt {turn + 1}/{maxTurns}: Tung xúc xắc để nhận câu hỏi
                </div>
                <button
                  type="button"
                  onClick={handleRoll}
                  className="cursor-pointer rounded-lg bg-[var(--yel)] px-3.5 py-1.5 text-[13px] font-extrabold text-[#0F2940]"
                >
                  🎲 Tung xúc xắc
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-[var(--line)] bg-[#F8FBFE] p-3">
              <div className="mb-1 text-[11.5px] font-extrabold text-[var(--mint)]">
                Lượt {turn + 1}/{maxTurns} · 🎲 Xúc xắc: +{diceVal} bước
              </div>
              <p className="mt-0 mb-2 text-[14px] font-extrabold text-[var(--ink)]">
                {currentQ.question}
              </p>
              <div className="space-y-1.5">
                {currentQ.options.map((opt, idx) => {
                  const isOk = answeredOk && idx === currentQ.answerIndex;
                  const isErr = pickedOpt === idx && idx !== currentQ.answerIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handlePickOpt(idx)}
                      className={`block w-full cursor-pointer rounded-lg border px-2.5 py-1.5 text-left text-[13px] font-bold transition ${
                        isOk
                          ? 'border-[#128773] bg-[#DCFCE7] text-[#0F5132]'
                          : isErr
                          ? 'border-[#D6453D] bg-[#FEE2E2] text-[#7F1D1D]'
                          : 'border-[var(--line)] bg-white text-[var(--ink)] hover:border-[var(--blue)]'
                      }`}
                    >
                      {OPTION_LETTERS[idx]}. {opt}
                    </button>
                  );
                })}
              </div>

              {answeredOk && (
                <div className="mt-2.5 rounded-lg border border-[#128773]/35 bg-[#EFFDF5] p-2.5">
                  <div className="mb-1.5 text-[12px] font-extrabold text-[#0F5146]">
                    ✓ Chính xác! Giáo viên chọn Team được cộng +{diceVal} bước:
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {[0, 1, 2, 3].map((ti) => (
                      <button
                        key={ti}
                        type="button"
                        onClick={() => handleAwardTeam(ti)}
                        style={{ backgroundColor: TEAM_COLORS[ti] }}
                        className="cursor-pointer rounded-lg border-0 py-1.5 text-[12.5px] font-extrabold text-white transition hover:opacity-90"
                      >
                        Team {ti + 1}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {!isDone && (
            <button
              type="button"
              onClick={handleRestart}
              className="w-fit cursor-pointer rounded-lg border border-[var(--line)] bg-white px-2.5 py-1 text-[12px] font-bold text-[var(--blue)]"
            >
              ↻ Chơi lại bàn cờ
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   3. GAME AI LÀ NGƯỜI MAY MẮN (Vòng quay $1–$10 + 4 Team)
   ========================================================= */
const PRIZES = [1, 2, 4, 6, 8, 10];
const WHEEL_COLORS = ['#F59E0B', '#10B981', '#3B82F6', '#EC4899', '#8B5CF6', '#EF4444'];

function LuckyWheelGame({
  questions,
  muted,
}: {
  questions: GamificationQuestion[];
  muted: boolean;
}) {
  const maxTurns = Math.min(6, questions.length);
  const [money, setMoney] = useState([0, 0, 0, 0]);
  const [turn, setTurn] = useState(0);
  const [phase, setPhase] = useState<'question' | 'spin' | 'spinning' | 'award'>('question');
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [wheelAngle, setWheelAngle] = useState(0);
  const [wonPrize, setWonPrize] = useState(0);

  const isDone = turn >= maxTurns;
  const currentQ = questions[turn];

  const handlePickOpt = (idx: number) => {
    if (phase !== 'question' || !currentQ) return;
    setPickedOpt(idx);
    if (idx === currentQ.answerIndex) {
      playSuccessSound(muted);
      setTimeout(() => {
        setPhase('spin');
      }, 450);
    } else {
      playErrorSound(muted);
    }
  };

  const handleSpin = () => {
    if (phase !== 'spin') return;
    setPhase('spinning');
    const prizeIdx = Math.floor(Math.random() * 6);
    const prize = PRIZES[prizeIdx];
    setWonPrize(prize);

    const centerOfSlice = prizeIdx * 60 + 30;
    const neededMod = (360 - centerOfSlice) % 360;
    const currentMod = ((wheelAngle % 360) + 360) % 360;
    const delta = ((neededMod - currentMod + 360) % 360) + 1440;
    setWheelAngle((a) => a + delta);

    setTimeout(() => {
      playSuccessSound(muted);
      setPhase('award');
    }, 3150);
  };

  const handleGiveMoney = (teamIdx: number) => {
    setMoney((prev) => prev.map((m, i) => (i === teamIdx ? m + wonPrize : m)));
    playSuccessSound(muted);
    const nextTurn = turn + 1;
    setTurn(nextTurn);
    setPhase('question');
    setPickedOpt(null);
    if (nextTurn >= maxTurns) {
      playVictorySound(muted);
    }
  };

  const handleRestart = () => {
    setMoney([0, 0, 0, 0]);
    setTurn(0);
    setPhase('question');
    setPickedOpt(null);
    setWonPrize(0);
  };

  const maxMoney = Math.max(...money);
  const winners = money
    .map((m, i) => (m === maxMoney ? `Team ${i + 1}` : null))
    .filter(Boolean)
    .join(', ');

  return (
    <div className="rounded-2xl border-2 border-[#B7D8EC] bg-white p-3.5 shadow-inner">
      {/* 4 Team Money Scoreboard */}
      <div className="mb-3 grid grid-cols-4 gap-2">
        {money.map((m, i) => (
          <div
            key={i}
            style={{ backgroundColor: TEAM_COLORS[i] }}
            className="rounded-xl px-2 py-1.5 text-center text-[12px] font-extrabold text-white"
          >
            Team {i + 1}: <span className="tabular-nums">${m}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[260px_1fr]">
        {/* Center-left Wheel */}
        <div className="relative mx-auto h-[240px] w-[240px]">
          <div
            className="pointer-events-none absolute -top-2.5 left-1/2 z-[5] -translate-x-1/2 text-[22px] drop-shadow-sm"
            aria-hidden="true"
          >
            🔻
          </div>
          <svg
            viewBox="0 0 200 200"
            style={{
              transform: `rotate(${wheelAngle}deg)`,
              transition: 'transform 3.1s cubic-bezier(0.12, 0.85, 0.18, 1)',
            }}
            className="h-full w-full"
          >
            {PRIZES.map((val, i) => {
              const a0 = ((i * 60 - 90) * Math.PI) / 180;
              const a1 = (((i + 1) * 60 - 90) * Math.PI) / 180;
              const x0 = 100 + 94 * Math.cos(a0);
              const y0 = 100 + 94 * Math.sin(a0);
              const x1 = 100 + 94 * Math.cos(a1);
              const y1 = 100 + 94 * Math.sin(a1);
              const mid = ((i * 60 + 30 - 90) * Math.PI) / 180;
              const tx = 100 + 62 * Math.cos(mid);
              const ty = 100 + 62 * Math.sin(mid);
              return (
                <g key={val}>
                  <path
                    d={`M100,100 L${x0},${y0} A94,94 0 0,1 ${x1},${y1} Z`}
                    fill={WHEEL_COLORS[i]}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <text
                    x={tx}
                    y={ty + 5}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="16"
                    fontWeight="900"
                  >
                    ${val}
                  </text>
                </g>
              );
            })}
            <circle cx="100" cy="100" r="18" fill="#0B3C61" stroke="#FFFFFF" strokeWidth="3" />
          </svg>
        </div>

        {/* Right Side Controls */}
        <div>
          {isDone ? (
            <div className="rounded-xl border border-[#16A34A]/40 bg-[#DCFCE7] p-5 text-center">
              <div className="text-[34px]" aria-hidden="true">
                🏆💵🎉
              </div>
              <h4 className="mt-1 mb-1 text-[17px] font-extrabold text-[#0F5132]">
                {winners} chiến thắng!
              </h4>
              <p className="mb-3 text-[13.5px] text-[#0F5132]">
                Số tiền cao nhất: <b>${maxMoney}</b>
              </p>
              <button
                type="button"
                onClick={handleRestart}
                className="cursor-pointer rounded-lg bg-[var(--yel)] px-4 py-1.5 text-[13px] font-bold text-[#0F2940]"
              >
                ↻ Chơi lại
              </button>
            </div>
          ) : phase === 'question' ? (
            <div className="rounded-xl border border-[var(--line)] bg-[#F8FBFE] p-3.5">
              <div className="mb-1 text-[11.5px] font-extrabold text-[var(--mint)]">
                Lượt {turn + 1}/{maxTurns} · Trả lời đúng để quay vòng quay
              </div>
              <p className="mt-0 mb-2.5 text-[14.5px] font-extrabold text-[var(--ink)]">
                {currentQ.question}
              </p>
              <div className="space-y-1.5">
                {currentQ.options.map((opt, idx) => {
                  const isOk = pickedOpt === idx && idx === currentQ.answerIndex;
                  const isErr = pickedOpt === idx && idx !== currentQ.answerIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handlePickOpt(idx)}
                      className={`block w-full cursor-pointer rounded-lg border px-3 py-1.5 text-left text-[13px] font-bold transition ${
                        isOk
                          ? 'border-[#128773] bg-[#DCFCE7] text-[#0F5132]'
                          : isErr
                          ? 'border-[#D6453D] bg-[#FEE2E2] text-[#7F1D1D]'
                          : 'border-[var(--line)] bg-white text-[var(--ink)] hover:border-[var(--blue)]'
                      }`}
                    >
                      {OPTION_LETTERS[idx]}. {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : phase === 'spin' || phase === 'spinning' ? (
            <div className="rounded-xl border border-[#F6C83E] bg-[#FFFBEB] p-5 text-center">
              <div className="mb-2.5 text-[14px] font-extrabold text-[var(--blue)]">
                {phase === 'spinning'
                  ? '🎡 Vòng quay đang xoay...'
                  : '✓ Chính xác! Bấm quay để nhận thưởng $1–$10'}
              </div>
              <button
                type="button"
                disabled={phase === 'spinning'}
                onClick={handleSpin}
                className="cursor-pointer rounded-lg bg-[var(--yel)] px-5 py-2 text-[14px] font-extrabold text-[#0F2940] disabled:opacity-60"
              >
                {phase === 'spinning' ? 'Đang quay...' : '🎡 Quay ngay!'}
              </button>
            </div>
          ) : (
            <div className="rounded-xl border border-[#128773]/40 bg-[#EFFDF5] p-4">
              <div className="mb-2 text-[14.5px] font-extrabold text-[#0F5146]">
                💵 Quay trúng +${wonPrize}! Chọn Team nhận tiền:
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[0, 1, 2, 3].map((ti) => (
                  <button
                    key={ti}
                    type="button"
                    onClick={() => handleGiveMoney(ti)}
                    style={{ backgroundColor: TEAM_COLORS[ti] }}
                    className="cursor-pointer rounded-lg border-0 py-2 text-[13px] font-extrabold text-white transition hover:opacity-90"
                  >
                    Team {ti + 1} (+${wonPrize})
                  </button>
                ))}
              </div>
            </div>
          )}

          {!isDone && (
            <button
              type="button"
              onClick={handleRestart}
              className="mt-2.5 cursor-pointer rounded-lg border border-[var(--line)] bg-white px-2.5 py-1 text-[12px] font-bold text-[var(--blue)]"
            >
              ↻ Chơi lại
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   MAIN WRAPPER: COMPACT STAGE + INLINE EDITOR + HTML EXPORT ONLY
   ========================================================= */
interface GamificationTemplatesProps {
  activeTemplateId: GamificationTemplateId;
}

export function GamificationTemplates({ activeTemplateId }: GamificationTemplatesProps) {
  const template: GamificationTemplateConfig =
    GAMIFICATION_TEMPLATES.find((t) => t.id === activeTemplateId) ?? GAMIFICATION_TEMPLATES[0];

  const [customByTemplate, setCustomByTemplate] = useState<
    Record<GamificationTemplateId, GamificationQuestion[]>
  >(() => ({
    fish_race: GAMIFICATION_TEMPLATES[0].questions.map((q) => ({ ...q, options: [...q.options] })),
    snake_ladder: GAMIFICATION_TEMPLATES[1].questions.map((q) => ({ ...q, options: [...q.options] })),
    lucky_wheel: GAMIFICATION_TEMPLATES[2].questions.map((q) => ({ ...q, options: [...q.options] })),
  }));

  const [fishNames, setFishNames] = useState<string[]>(DEFAULT_FISH_NAMES);
  const [rosterInput, setRosterInput] = useState<string>(() => DEFAULT_FISH_NAMES.join('\n'));
  const [rosterMsg, setRosterMsg] = useState<string>('');

  const [muted, setMuted] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editQIdx, setEditQIdx] = useState(0);
  const [exportStatus, setExportStatus] = useState<string | null>(null);

  const questions = customByTemplate[activeTemplateId];

  useEffect(() => {
    setEditQIdx(0);
    setExportStatus(null);
  }, [activeTemplateId]);

  const activeEditQuestion = questions[editQIdx];

  const updateEditedQuestion = (patch: Partial<GamificationQuestion>) => {
    setCustomByTemplate((prev) => {
      const nextList = prev[activeTemplateId].map((item, i) =>
        i === editQIdx ? { ...item, ...patch } : item
      );
      return { ...prev, [activeTemplateId]: nextList };
    });
  };

  const updateEditedOption = (optIdx: number, val: string) => {
    const nextOptions = activeEditQuestion.options.map((o, i) => (i === optIdx ? val : o));
    updateEditedQuestion({ options: nextOptions });
  };

  const handleApplyRoster = () => {
    const parsed = rosterInput
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 40);

    if (parsed.length === 0) {
      setRosterMsg('Vui lòng nhập ít nhất 1 tên học sinh.');
      return;
    }
    const randomized = shuffleArray(parsed);
    setFishNames(randomized);
    setRosterMsg(`Đã chia ngẫu nhiên ${randomized.length} tên lên đàn cá!`);
  };

  const handleDownloadHtml = () => {
    const fileName = downloadStandaloneHtmlGame(activeTemplateId, questions, fishNames);
    setExportStatus(
      `Đã tải xuống ${fileName} kèm toàn bộ câu hỏi và danh sách đã chỉnh sửa. Bạn mở trực tiếp trên trình duyệt để chơi mượt mà không cần mạng!`
    );
  };

  return (
    <div className="mx-auto max-w-[780px] space-y-3.5">
      {/* Compact Guide & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-white/85 px-3.5 py-2 text-[12.5px]">
        <div className="min-w-[200px] flex-1 text-[var(--mut)]">
          <b className="text-[var(--blue)]">Cách chơi {template.name}:</b> {template.howToEdit}
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="cursor-pointer rounded-lg border border-[var(--line)] bg-white px-2.5 py-1 text-[12px] font-bold text-[var(--ink)] transition hover:border-[var(--blue)]"
          >
            {muted ? '🔇 Tắt âm' : '🔊 Âm thanh'}
          </button>
          <button
            type="button"
            onClick={() => setIsEditing((e) => !e)}
            className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[12px] font-bold transition ${
              isEditing
                ? 'border-[var(--blue)] bg-[var(--blue)] text-white'
                : 'border-[var(--blue)]/50 bg-white text-[var(--blue)] hover:bg-[#EAF3FA]'
            }`}
          >
            {isEditing ? '✓ Xong chỉnh sửa' : '✏️ Thử sửa nội dung'}
          </button>
        </div>
      </div>

      {/* Inline Editor: Roster (for Fish Race) + 6 Questions */}
      {isEditing && (
        <div className="space-y-3 rounded-xl border border-[#186AA5]/35 bg-[#F4F9FD] p-3.5 text-[13px]">
          {activeTemplateId === 'fish_race' && (
            <div className="border-b border-[var(--line)] pb-3">
              <div className="mb-1 flex items-center justify-between">
                <b className="text-[var(--blue)]">
                  Danh sách tên học sinh trên đàn cá (tối thiểu 1 – tối đa 40, mỗi dòng 1 tên):
                </b>
                <span className="text-[12px] font-bold text-[var(--mint)] tabular-nums">
                  Đang dùng: {fishNames.length}/40 cá
                </span>
              </div>
              <textarea
                rows={4}
                value={rosterInput}
                onChange={(e) => setRosterInput(e.target.value)}
                placeholder="Dán danh sách tên lớp vào đây..."
                className="w-full rounded-lg border border-[var(--line)] bg-white p-2 text-[13px] text-[var(--ink)]"
              />
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleApplyRoster}
                  className="cursor-pointer rounded-lg bg-[var(--yel)] px-3 py-1.5 text-[12.5px] font-bold text-[#0F2940]"
                >
                  🎲 Chia ngẫu nhiên lên đàn cá
                </button>
                {rosterMsg && (
                  <span className="text-[12.5px] font-bold text-[var(--mint)]">{rosterMsg}</span>
                )}
              </div>
            </div>
          )}

          <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <b className="text-[var(--blue)]">
                Chỉnh sửa câu hỏi (được lưu vào file HTML tải về):
              </b>
              <div className="flex flex-wrap items-center gap-1">
                {questions.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setEditQIdx(i)}
                    className={`cursor-pointer rounded-md px-2.5 py-0.5 text-[12px] font-bold ${
                      editQIdx === i
                        ? 'bg-[var(--blue)] text-white'
                        : 'border border-[var(--line)] bg-white text-[var(--blue)]'
                    }`}
                  >
                    Câu {i + 1}
                  </button>
                ))}
              </div>
            </div>

            <input
              value={activeEditQuestion.question}
              onChange={(e) => updateEditedQuestion({ question: e.target.value })}
              className="mb-2 w-full rounded-lg border border-[var(--line)] bg-white px-3 py-1.5 text-[13px] text-[var(--ink)]"
            />
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {activeEditQuestion.options.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <input
                    type="radio"
                    name="correct-answer"
                    checked={activeEditQuestion.answerIndex === idx}
                    onChange={() => updateEditedQuestion({ answerIndex: idx })}
                    aria-label={`Chọn đáp án ${OPTION_LETTERS[idx]} đúng`}
                  />
                  <span className="text-[12px] font-bold text-[var(--blue)]">
                    {OPTION_LETTERS[idx]}.
                  </span>
                  <input
                    value={opt}
                    onChange={(e) => updateEditedOption(idx, e.target.value)}
                    className="w-full rounded-lg border border-[var(--line)] bg-white px-2.5 py-1 text-[13px] text-[var(--ink)]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Compact Viewport-Sized Game Stage */}
      {activeTemplateId === 'fish_race' && (
        <FishRaceGame questions={questions} fishNames={fishNames} muted={muted} />
      )}
      {activeTemplateId === 'snake_ladder' && (
        <SnakeLadderGame questions={questions} muted={muted} />
      )}
      {activeTemplateId === 'lucky_wheel' && (
        <LuckyWheelGame questions={questions} muted={muted} />
      )}

      {/* Standalone HTML Download ONLY */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[#F5FAFE] px-4 py-2.5">
        <div className="min-w-[220px] flex-1 text-[13px] font-bold text-[var(--blue)]">
          Bấm vào đây để tải xuống tệp trò chơi
        </div>
        <button
          type="button"
          onClick={handleDownloadHtml}
          className="cursor-pointer rounded-lg bg-[var(--yel)] px-4 py-2 text-[13px] font-extrabold text-[#0F2940] shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
        >
          ⬇ Tải game HTML chơi riêng (.html)
        </button>
      </div>

      {exportStatus && (
        <div
          role="status"
          className="rounded-lg border border-[#128773]/30 bg-[#E6F8F4] px-3.5 py-2 text-[12.5px] font-semibold text-[#0F5146]"
        >
          {exportStatus}
        </div>
      )}
    </div>
  );
}
