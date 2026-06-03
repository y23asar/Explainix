"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { generateScript } from "@/lib/api";

type Profile = {
  name?: string;
  firstName?: string;
  favoriteSubject?: string;
  stream?: string;
  role?: string;
  degree?: string;
};

type ChatSession = {
  id: string;
  title: string;
  preview: string;
  updatedAt: number;
};

type ScriptScene = {
  scene: number;
  type: string;
  content: string;
  visualDescription?: string;
  duration?: number;
};

type QuizQuestion = {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
};

type Script = {
  title: string;
  topic: string;
  format: string;
  scenes: ScriptScene[];
  voiceScript: string;
  videoPrompts?: string[];
  keyFacts?: string[];
  quizQuestions?: QuizQuestion[];
};

const CHATS_KEY = "explainixChatHistory";

const CHARACTERS = [
  { id: "default", label: "Teacher", emoji: "👩‍🏫" },
  { id: "shinchan", label: "Shinchan", emoji: "😄" },
  { id: "doraemon", label: "Doraemon", emoji: "🤖" },
  { id: "naruto", label: "Naruto", emoji: "🍥" },
  { id: "batman", label: "Batman", emoji: "🦇" },
  { id: "pikachu", label: "Pikachu", emoji: "⚡" },
  { id: "spongebob", label: "SpongeBob", emoji: "🧽" },
  { id: "ironman", label: "Iron Man", emoji: "🤖" },
  { id: "spiderman", label: "Spider-Man", emoji: "🕷️" },
  { id: "goku", label: "Goku", emoji: "🔥" },
];

function loadChats(): ChatSession[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CHATS_KEY);
    return raw ? (JSON.parse(raw) as ChatSession[]) : [];
  } catch {
    return [];
  }
}

function saveChats(list: ChatSession[]) {
  localStorage.setItem(CHATS_KEY, JSON.stringify(list));
}

function displayStream(stream?: string) {
  if (!stream) return "General";
  return stream.replace(/-S$|-C$/, "");
}

function buildRecommendations(profile: Profile) {
  const subject = profile.favoriteSubject?.trim() || "Science";
  const stream = displayStream(profile.stream);
  const role = profile.role?.trim() || "Student";
  return [
    { id: "reels", title: `${subject} Reels`, icon: "🎬", color: "from-pink-500 to-orange-400" },
    { id: "notes", title: `${stream} Quick Notes`, icon: "📝", color: "from-sky-500 to-indigo-500" },
    { id: "quiz", title: `${role} Challenge Quiz`, icon: "🧩", color: "from-emerald-500 to-teal-500" },
    { id: "meme", title: `${subject} Meme Lab`, icon: "😂", color: "from-violet-500 to-fuchsia-500" },
  ];
}

// ── Summary with Read More ────────────────────────────────────────────────────
function SummaryBlock({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  const short = text.slice(0, 200);
  const hasMore = text.length > 200;

  return (
    <div className="rounded-2xl bg-white/85 p-4 shadow-sm dark:bg-slate-900/60 dark:border dark:border-white/10">
      <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Summary</p>
      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        {expanded ? text : short}
        {!expanded && hasMore && "..."}
      </p>
      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 text-xs font-bold text-indigo-600 dark:text-indigo-400"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}

// ── Reel Playlist: auto-advances, no loop ─────────────────────────────────────
function ReelPlaylist({ urls }: { urls: string[] }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setCurrent(0);
    setPlaying(false);
    setFinished(false);
  }, [urls]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      if (playing) videoRef.current.play();
    }
  }, [current]);

  const handleEnded = () => {
    if (current < urls.length - 1) {
      setCurrent((c) => c + 1);
    } else {
      setPlaying(false);
      setFinished(true);
    }
  };

  const toggle = () => {
    if (!videoRef.current) return;
    if (finished) {
      setCurrent(0);
      setFinished(false);
      setPlaying(true);
      videoRef.current.play();
      return;
    }
    if (playing) {
      videoRef.current.pause();
      setPlaying(false);
    } else {
      videoRef.current.play();
      setPlaying(true);
    }
  };

  const goTo = (i: number) => {
    setCurrent(i);
    setFinished(false);
    setPlaying(true);
  };

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-2xl bg-black shadow-lg aspect-[9/16] max-h-[480px]">
        <video
          ref={videoRef}
          src={urls[current]}
          className="h-full w-full object-cover"
          playsInline
          onEnded={handleEnded}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <button
          type="button"
          onClick={toggle}
          className="absolute inset-0 flex items-center justify-center"
        >
          {(!playing || finished) && (
            <div className="rounded-full bg-white/80 p-4">
              {finished ? (
                <span className="text-slate-800 text-sm font-bold px-1">↺</span>
              ) : (
                <div className="h-0 w-0 border-y-[10px] border-l-[18px] border-y-transparent border-l-slate-800 ml-1" />
              )}
            </div>
          )}
        </button>
        <div className="absolute bottom-2 left-2 rounded-lg bg-black/50 px-2 py-1">
          <p className="text-xs font-bold text-white">
            Reel {current + 1} / {urls.length}
          </p>
        </div>
        {finished && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <p className="text-white font-bold text-sm">All reels finished</p>
          </div>
        )}
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {urls.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            className={`shrink-0 rounded-xl border-2 px-3 py-2 text-xs font-bold transition ${
              i === current
                ? "border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300"
                : "border-slate-200 bg-white text-slate-600 dark:border-white/10 dark:bg-slate-900/40 dark:text-slate-400"
            }`}
          >
            Reel {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Interactive Quiz ──────────────────────────────────────────────────────────
function QuizBlock({ questions }: { questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const pick = (qIndex: number, oIndex: number) => {
    if (answers[qIndex] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [qIndex]: oIndex }));
  };

  const score = Object.entries(answers).filter(
    ([qi, ai]) => questions[Number(qi)]?.correct === ai
  ).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Quiz</p>
        {Object.keys(answers).length === questions.length && (
          <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
            Score: {score}/{questions.length}
          </p>
        )}
      </div>
      {questions.map((q, i) => {
        const selected = answers[i];
        const answered = selected !== undefined;
        return (
          <div
            key={i}
            className="rounded-2xl bg-white/85 p-4 shadow-sm dark:bg-slate-900/60 dark:border dark:border-white/10"
          >
            <p className="text-sm font-bold text-slate-800 dark:text-white mb-3">
              {i + 1}. {q.question}
            </p>
            <ul className="space-y-2">
              {q.options.map((opt, j) => {
                let style =
                  "border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300";
                if (answered) {
                  if (j === q.correct) {
                    style =
                      "border-2 border-emerald-500 bg-emerald-50 text-emerald-800 font-bold dark:bg-emerald-900/30 dark:text-emerald-300";
                  } else if (j === selected) {
                    style =
                      "border-2 border-red-400 bg-red-50 text-red-700 font-bold dark:bg-red-900/30 dark:text-red-300";
                  }
                } else {
                  style += " hover:bg-slate-50 dark:hover:bg-white/10 cursor-pointer";
                }
                return (
                  <li key={j}>
                    <button
                      type="button"
                      onClick={() => pick(i, j)}
                      disabled={answered}
                      className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition ${style}`}
                    >
                      <span className="font-bold mr-2">{String.fromCharCode(65 + j)}.</span>
                      {opt}
                    </button>
                  </li>
                );
              })}
            </ul>
            {answered && (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 italic">
                {answers[i] === q.correct ? "✅ Correct! " : "❌ Wrong. "}
                {q.explanation}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function HomePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  type Theme = "light" | "dark";
  const [theme, setTheme] = useState<Theme>("light");
  const [profile, setProfile] = useState<Profile>({});
  const [chats, setChats] = useState<ChatSession[]>([]);
  const [chatText, setChatText] = useState("");
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historySearch, setHistorySearch] = useState("");
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [reelsPickerOpen, setReelsPickerOpen] = useState(false);
  const [reelsPack, setReelsPack] = useState<"4" | "8" | null>(null);
  const [missionIndex, setMissionIndex] = useState(0);
  const [uploadedFileNames, setUploadedFileNames] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [scriptOutput, setScriptOutput] = useState<Script | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [videoUrls, setVideoUrls] = useState<string[]>([]);
  const [selectedCharacter, setSelectedCharacter] = useState("default");
  const [characterPickerOpen, setCharacterPickerOpen] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("explainixTheme");
    if (raw === "dark") setTheme("dark");
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("explainixProfile");
      if (raw) setProfile(JSON.parse(raw) as Profile);
    } catch {}
  }, []);

  useEffect(() => {
    setChats(loadChats());
  }, []);

  const missions = useMemo(
    () => [
      { title: "Today's mission", body: "Learn one hard topic in a fun way using reels, visuals, and mini quizzes." },
      { title: "Tiny challenge time", body: "Pick a card, then answer one quick question to remember it faster." },
      { title: "Skill up!", body: "Try a reel pack (4 or 8) and watch your understanding grow." },
      { title: "Make it stick", body: "Upload your notes, then ask Explainix to summarize and practice with you." },
    ],
    [],
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("explainixTheme", theme);
  }, [theme]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setMissionIndex((i) => (i + 1) % missions.length);
    }, 2000);
    return () => window.clearInterval(id);
  }, [missions.length]);

  const greeting =
    profile.name?.trim() ||
    [profile.firstName].filter(Boolean).join(" ") ||
    "Explorer";

  const cards = useMemo(() => buildRecommendations(profile), [profile]);

  const filteredChats = useMemo(() => {
    const q = historySearch.trim().toLowerCase();
    if (!q) return chats;
    return chats.filter(
      (c) => c.title.toLowerCase().includes(q) || c.preview.toLowerCase().includes(q),
    );
  }, [chats, historySearch]);

  const appendChatSession = useCallback((title: string, preview: string) => {
    const id = `c-${Date.now()}`;
    const next: ChatSession = { id, title, preview, updatedAt: Date.now() };
    setChats((prev) => {
      const merged = [next, ...prev.filter((c) => c.id !== id)];
      saveChats(merged);
      return merged;
    });
  }, []);

  const handleSend = async () => {
    const t = chatText.trim();
    if (!t || loading) return;

    setLoading(true);
    setScriptOutput(null);
    setAudioUrl(null);
    setVideoUrls([]);
    appendChatSession(t.slice(0, 40), t);
    setChatText("");

    try {
      const count = reelsPack === "8" ? 8 : 4;
      const data = await generateScript(t, "video", selectedCharacter, count);
      setScriptOutput(data.script);
      setAudioUrl(data.audioUrl);
      setVideoUrls(data.videoUrls || []);
      if (data.script?.title) {
        appendChatSession(data.script.title, data.script.voiceScript?.slice(0, 80) || t);
      }
    } catch (err: any) {
      console.error("Pipeline failed:", err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCardClick = (id: string, title: string) => {
    if (id === "reels") { setReelsPickerOpen(true); return; }
    appendChatSession(title, `Opened: ${title}`);
  };

  const confirmReelsPack = (pack: "4" | "8") => {
    setReelsPack(pack);
    appendChatSession(`Reels pack (${pack})`, `Generate ${pack} reels`);
    setReelsPickerOpen(false);
  };

  const handleFiles = (files: FileList | null) => {
    if (!files?.length) return;
    const names = Array.from(files).map((f) => f.name).join(", ");
    appendChatSession("Notes upload", `Attached: ${names}`);
    setUploadedFileNames(Array.from(files).map((f) => f.name).slice(0, 3));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleNewChat = () => {
    localStorage.removeItem(CHATS_KEY);
    setChats([]);
    setHistorySearch("");
    setChatText("");
    setUploadedFileNames([]);
    setReelsPack(null);
    setReelsPickerOpen(false);
    setScriptOutput(null);
    setAudioUrl(null);
    setVideoUrls([]);
    router.push("/home");
  };

  const selectedChar = CHARACTERS.find((c) => c.id === selectedCharacter) || CHARACTERS[0];

  return (
    <main className="relative mx-auto min-h-[100dvh] w-full max-w-[430px] bg-gradient-to-b from-amber-100 via-red-100 to-orange-100 pb-40 dark:from-slate-950 dark:via-slate-900 dark:to-red-950">

      <header className="flex items-center justify-between px-4 pb-2 pt-6">
        <button
          type="button"
          onClick={() => { setHistoryOpen((v) => !v); setProfileMenuOpen(false); }}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-slate-800 shadow-sm dark:bg-slate-900/60 dark:text-white"
        >
          <span className="text-lg leading-none">☰</span>
        </button>
        <div className="flex-1 px-3 text-center">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Explainix</p>
        </div>
        <button
          type="button"
          onClick={() => { setProfileMenuOpen((v) => !v); setHistoryOpen(false); }}
          className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-red-400 to-orange-400 text-sm font-extrabold text-white shadow-md"
          suppressHydrationWarning
        >
          {greeting.slice(0, 1).toUpperCase()}
        </button>
      </header>

      {profileMenuOpen && (
        <>
          <button type="button" className="fixed inset-0 z-30 bg-black/20" onClick={() => setProfileMenuOpen(false)} />
          <div className="absolute right-4 top-16 z-40 w-52 rounded-2xl border border-white/60 bg-white py-2 shadow-xl dark:border-white/10 dark:bg-slate-950/95">
            <button type="button" onClick={() => { setProfileMenuOpen(false); router.push("/settings"); }} className="block w-full px-4 py-3 text-left text-sm font-bold text-slate-800 hover:bg-slate-50 dark:text-white dark:hover:bg-slate-900/60">Settings</button>
            <button type="button" onClick={() => setProfileMenuOpen(false)} className="block w-full px-4 py-3 text-left text-sm font-bold text-slate-800 hover:bg-slate-50 dark:text-white dark:hover:bg-slate-900/60">Preferences</button>
            <button type="button" onClick={() => setProfileMenuOpen(false)} className="block w-full px-4 py-3 text-left text-sm font-bold text-slate-800 hover:bg-slate-50 dark:text-white dark:hover:bg-slate-900/60">Manage account</button>
            <button type="button" onClick={() => { setProfileMenuOpen(false); router.push("/login"); }} className="block w-full px-4 py-3 text-left text-sm font-bold text-red-600 hover:bg-slate-50 dark:hover:bg-slate-900/60">Log out</button>
          </div>
        </>
      )}

      {historyOpen && (
        <div className="fixed inset-0 z-50">
          <button type="button" className="absolute inset-0 bg-black/30" onClick={() => setHistoryOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-full max-w-[430px] overflow-hidden bg-white/95 backdrop-blur-xl shadow-2xl dark:bg-slate-950/95">
            <div className="flex items-center justify-between border-b border-slate-200/70 px-4 py-3 dark:border-white/10">
              <button type="button" onClick={() => setHistoryOpen(false)} className="rounded-xl bg-white px-3 py-2 text-sm font-bold text-slate-800 shadow-sm dark:bg-slate-900/60 dark:text-white">Close</button>
              <p className="text-sm font-extrabold text-slate-800 dark:text-white">Menu</p>
              <span className="w-14" />
            </div>
            <div className="space-y-3 px-4 py-4">
              <button type="button" onClick={() => { setHistoryOpen(false); handleNewChat(); }} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-500 to-orange-400 px-4 py-3 text-sm font-extrabold text-white shadow-lg">+ New Chat</button>
              <input value={historySearch} onChange={(e) => setHistorySearch(e.target.value)} placeholder="Search chats..." className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 outline-none focus:border-red-400 dark:border-white/10 dark:bg-slate-900/60 dark:text-white" />
              <div className="grid grid-cols-2 gap-2">
                {[{ label: "Images", icon: "🖼️" }, { label: "Apps", icon: "🧩" }, { label: "Deep research", icon: "🔎" }, { label: "Projects", icon: "📁" }].map((x) => (
                  <button key={x.label} type="button" onClick={() => appendChatSession(x.label, `Opened: ${x.label}`)} className="glass-hover rounded-2xl border border-slate-200/70 bg-white/60 px-3 py-3 text-left text-xs font-extrabold text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-white">
                    <div className="text-lg">{x.icon}</div>
                    <div className="mt-1">{x.label}</div>
                  </button>
                ))}
              </div>
            </div>
            <div className="px-4 pb-4">
              <p className="mb-2 text-xs font-extrabold uppercase tracking-wide text-slate-500 dark:text-slate-400">Recent chats</p>
              <div className="max-h-[40vh] overflow-y-auto pr-1">
                {filteredChats.length === 0 ? (
                  <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">No chats yet.</p>
                ) : (
                  <ul className="space-y-2">
                    {filteredChats.map((c) => (
                      <li key={c.id}>
                        <button type="button" className="w-full rounded-2xl bg-white p-3 text-left shadow-sm dark:bg-slate-900/40" onClick={() => setHistoryOpen(false)}>
                          <p className="text-sm font-extrabold text-slate-900 dark:text-white">{c.title}</p>
                          <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-300">{c.preview}</p>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 border-t border-slate-200/70 bg-white/90 p-4 dark:border-white/10 dark:bg-slate-950/90">
              <p className="mb-3 text-xs font-extrabold uppercase tracking-wide text-slate-500 dark:text-slate-400">Theme</p>
              <div className="relative flex items-center rounded-2xl border border-slate-200/80 bg-white/60 p-1 dark:border-white/10 dark:bg-white/5">
                <div className="absolute top-1 bottom-1 left-1 w-[calc(50%-2px)] rounded-xl bg-gradient-to-r from-red-500 to-orange-400 transition-transform duration-300" style={{ transform: theme === "dark" ? "translateX(100%)" : "translateX(0%)" }} />
                <button type="button" onClick={() => setTheme("light")} className="relative z-10 flex-1 rounded-xl py-2 text-sm font-extrabold text-slate-800 dark:text-white">Light</button>
                <button type="button" onClick={() => setTheme("dark")} className="relative z-10 flex-1 rounded-xl py-2 text-sm font-extrabold text-slate-800 dark:text-white">Dark</button>
              </div>
            </div>
          </aside>
        </div>
      )}

      <div className="px-5 pb-2 pt-2" suppressHydrationWarning>
        <h1 className="text-2xl font-extrabold text-slate-800 dark:text-white">Hi {greeting}</h1>
        <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">Here are your personalized learning picks.</p>
      </div>

      <section className="grid grid-cols-2 gap-4 px-5 pt-4">
        {cards.map((card) => (
          <button key={card.id} type="button" onClick={() => handleCardClick(card.id, card.title)} className={`glass-hover rounded-3xl bg-gradient-to-br ${card.color} p-4 text-left text-white shadow-xl`}>
            <div className="text-4xl">{card.icon}</div>
            <p className="mt-3 text-sm font-extrabold leading-tight">{card.title}</p>
          </button>
        ))}
      </section>

      <section className="px-5 pt-5">
        <div className="rounded-3xl bg-white/85 p-4 shadow-md dark:bg-slate-900/60 dark:border dark:border-white/10 dark:shadow-none">
          <div key={missionIndex} className="mission-flip">
            <p className="text-sm font-bold text-slate-800 dark:text-white">{missions[missionIndex].title}</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{missions[missionIndex].body}</p>
          </div>
        </div>
      </section>

      {loading && (
        <section className="px-5 pt-5">
          <div className="rounded-3xl bg-white/85 p-4 shadow-md dark:bg-slate-900/60 dark:border dark:border-white/10">
            <div className="flex items-center gap-3">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-600" />
              <div>
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">Generating your reels...</p>
                <p className="text-xs text-slate-400 dark:text-slate-500">This takes 2-3 minutes. Please wait.</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {videoUrls.length > 0 && !loading && (
        <section className="px-5 pt-5 space-y-3">
          <p className="text-sm font-extrabold text-slate-800 dark:text-white">
            🎬 {videoUrls.length} Reels Ready
          </p>
          <ReelPlaylist urls={videoUrls} />
          {audioUrl && (
            <div className="rounded-2xl bg-white/85 p-3 shadow-sm dark:bg-slate-900/60 dark:border dark:border-white/10">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Full Audio</p>
              <audio controls src={audioUrl} className="w-full h-8" />
            </div>
          )}
        </section>
      )}

      {scriptOutput && !loading && (
        <section className="px-5 pt-4 space-y-3 pb-4">

          <h2 className="text-base font-extrabold text-slate-800 dark:text-white">
            {scriptOutput.title}
          </h2>

          {/* Key Facts */}
          {scriptOutput.keyFacts && scriptOutput.keyFacts.length > 0 && (
            <div className="rounded-2xl bg-amber-50 p-4 dark:bg-amber-900/20 dark:border dark:border-amber-500/20">
              <p className="text-xs font-bold text-amber-600 uppercase tracking-wide dark:text-amber-400 mb-2">
                Key Facts
              </p>
              <ul className="space-y-1">
                {scriptOutput.keyFacts.map((fact, i) => (
                  <li key={i} className="text-sm text-slate-700 dark:text-slate-300 flex gap-2">
                    <span>•</span><span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Summary with Read More */}
          {scriptOutput.voiceScript && (
            <SummaryBlock text={scriptOutput.voiceScript} />
          )}

          {/* Quiz */}
          {scriptOutput.quizQuestions && scriptOutput.quizQuestions.length > 0 && (
            <QuizBlock questions={scriptOutput.quizQuestions} />
          )}

        </section>
      )}

      <div className="fixed bottom-4 left-1/2 z-20 w-[calc(100%-24px)] max-w-[406px] -translate-x-1/2 space-y-2">

        {characterPickerOpen && (
          <div className="rounded-2xl border border-white/70 bg-white/95 p-3 shadow-xl backdrop-blur dark:border-white/10 dark:bg-slate-900/90">
            <p className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-2">Choose character</p>
            <div className="grid grid-cols-5 gap-1">
              {CHARACTERS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => { setSelectedCharacter(c.id); setCharacterPickerOpen(false); }}
                  className={`flex flex-col items-center rounded-xl p-1.5 text-center transition ${selectedCharacter === c.id ? "bg-indigo-100 dark:bg-indigo-900/40" : "hover:bg-slate-100 dark:hover:bg-white/5"}`}
                >
                  <span className="text-xl">{c.emoji}</span>
                  <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 mt-0.5 leading-tight">{c.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {reelsPickerOpen && (
          <div className="rounded-2xl border border-white/70 bg-amber-50/95 px-3 py-2 shadow-md backdrop-blur dark:border-white/10 dark:bg-slate-900/40">
            <p className="text-center text-xs font-bold text-slate-700">Choose your reels pack</p>
            <div className="mt-2 flex gap-2">
              <button type="button" onClick={() => confirmReelsPack("4")} className={`flex-1 rounded-xl py-2.5 text-sm font-extrabold ${reelsPack === "4" ? "bg-gradient-to-r from-red-500 to-orange-400 text-white" : "bg-white text-slate-800 ring-1 ring-slate-200"}`}>4 reels</button>
              <button type="button" onClick={() => confirmReelsPack("8")} className={`flex-1 rounded-xl py-2.5 text-sm font-extrabold ${reelsPack === "8" ? "bg-gradient-to-r from-red-500 to-orange-400 text-white" : "bg-white text-slate-800 ring-1 ring-slate-200"}`}>8 reels</button>
            </div>
          </div>
        )}

        {uploadedFileNames.length > 0 && (
          <div className="flex items-start gap-2 overflow-x-auto rounded-2xl border border-white/70 bg-white/95 px-3 py-2.5 shadow-xl backdrop-blur dark:border-white/10 dark:bg-slate-900/40">
            {uploadedFileNames.map((name) => (
              <div key={name} className="shrink-0 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-slate-800 shadow-sm dark:bg-slate-800/60 dark:text-white">{name}</div>
            ))}
          </div>
        )}

        <div className="rounded-2xl border border-white/70 bg-white/95 p-2.5 shadow-xl backdrop-blur dark:border-white/10 dark:bg-slate-900/40">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCharacterPickerOpen((v) => !v)}
              className="shrink-0 rounded-2xl border border-slate-200 bg-slate-50 px-2 py-2.5 text-lg dark:border-white/10 dark:bg-white/5"
              title={selectedChar.label}
            >
              {selectedChar.emoji}
            </button>
            <input ref={fileInputRef} type="file" multiple accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg" className="hidden" onChange={(e) => handleFiles(e.target.files)} />
            <button type="button" onClick={() => fileInputRef.current?.click()} className="shrink-0 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-extrabold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-white">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                <path d="M12 15V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M8 8L12 4L16 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M20 15V18C20 19.1046 19.1046 20 18 20H6C4.89543 20 4 19.1046 4 18V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <input
              value={chatText}
              onChange={(e) => setChatText(e.target.value)}
              placeholder="Ask Explainix anything..."
              className="min-h-0 flex-1 rounded-2xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700 outline-none focus:border-indigo-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
              type="button"
              onClick={handleSend}
              disabled={loading}
              className="shrink-0 rounded-2xl bg-indigo-600 px-3 py-2.5 text-sm font-extrabold text-white hover:scale-[1.01] transition disabled:opacity-50"
            >
              {loading ? "..." : "Send"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}