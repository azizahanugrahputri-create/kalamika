"use client";

import { useMemo, useRef, useState } from "react";
import { themes, type Theme, type Vocabulary } from "@/lib/data";

type Section = "home" | "themes" | "vocabulary" | "practice";
type RecognitionResult = { results: ArrayLike<ArrayLike<{ transcript: string }>> };
type RecognitionLike = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: RecognitionResult) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type SpeechWindow = Window & {
  SpeechRecognition?: new () => RecognitionLike;
  webkitSpeechRecognition?: new () => RecognitionLike;
};

function speakArabic(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ar-SA";
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
}

function SectionIcon({ name }: { name: string }) {
  const icons: Record<string, string> = {
    home: "⌂",
    themes: "▦",
    vocabulary: "Aa",
    practice: "◉",
  };
  return <span className="nav-icon" aria-hidden="true">{icons[name] ?? "•"}</span>;
}

function ThemeCard({ theme, onSelect }: { theme: Theme; onSelect: (theme: Theme) => void }) {
  return (
    <button className="theme-card" onClick={() => onSelect(theme)} type="button">
      <div className={`theme-art ${theme.accent}`}>
        <span className="theme-emoji">{theme.icon}</span>
        <span className="theme-arabic" dir="rtl">{theme.arabic}</span>
      </div>
      <div className="theme-card-content">
        <div className="theme-card-top"><span className="eyebrow">{theme.subtitle}</span><span className="level-tag">{theme.level}</span></div>
        <h3>{theme.title}</h3>
        <p>{theme.description}</p>
        <div className="theme-card-bottom"><span>◷ {theme.duration}</span><span className="open-link">Pelajari tema <span aria-hidden="true">↗</span></span></div>
      </div>
    </button>
  );
}

export default function HomePage() {
  const [section, setSection] = useState<Section>("home");
  const [selectedTheme, setSelectedTheme] = useState<Theme>(themes[0]);
  const [search, setSearch] = useState("");
  const [showTranslations, setShowTranslations] = useState(true);
  const [recognized, setRecognized] = useState("");
  const [practiceMessage, setPracticeMessage] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [typedAnswer, setTypedAnswer] = useState("");
  const [completed, setCompleted] = useState<string[]>([]);
  const recognitionRef = useRef<RecognitionLike | null>(null);

  const allVocabulary = useMemo(
    () => themes.flatMap((theme) => theme.vocabulary.map((word) => ({ ...word, themeTitle: theme.title }))),
    [],
  );
  const filteredVocabulary = allVocabulary.filter((word) =>
    `${word.arabic} ${word.transliteration} ${word.meaning} ${word.themeTitle}`.toLowerCase().includes(search.toLowerCase()),
  );
  const filteredThemes = themes.filter((theme) =>
    `${theme.title} ${theme.subtitle} ${theme.description}`.toLowerCase().includes(search.toLowerCase()),
  );

  function openTheme(theme: Theme) {
    setSelectedTheme(theme);
    setRecognized("");
    setTypedAnswer("");
    setPracticeMessage("");
    setSection("themes");
  }

  function startListening() {
    if (typeof window === "undefined") return;
    const speechWindow = window as SpeechWindow;
    const SpeechRecognition = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setPracticeMessage("Browser ini belum mendukung pengenalan suara. Kamu tetap bisa berlatih dengan mengetik jawaban di bawah.");
      return;
    }
    try {
      const recognition = new SpeechRecognition();
      recognition.lang = "ar-SA";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript ?? "";
        setRecognized(transcript);
        setPracticeMessage("Ucapan berhasil dikenali. Bandingkan hasilnya dengan contoh kalimat, lalu coba ulangi jika perlu.");
      };
      recognition.onerror = (event) => {
        setPracticeMessage(event.error === "not-allowed" ? "Izin mikrofon belum diberikan. Aktifkan izin mikrofon pada browser." : `Mikrofon mengalami kendala (${event.error}). Silakan coba lagi.`);
        setIsListening(false);
      };
      recognition.onend = () => setIsListening(false);
      recognitionRef.current = recognition;
      setRecognized("");
      setPracticeMessage("Silakan ucapkan kalimat bahasa Arab dengan jelas.");
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
      setPracticeMessage("Mikrofon belum dapat dimulai. Periksa izin browser dan coba kembali.");
    }
  }

  function stopListening() {
    recognitionRef.current?.stop();
    setIsListening(false);
  }

  function markComplete(themeId: string) {
    setCompleted((current) => current.includes(themeId) ? current : [...current, themeId]);
    setPracticeMessage("Bagus! Tema ini sudah ditandai selesai. Kamu bisa melanjutkan ke tema berikutnya.");
  }

  const activePrompt = selectedTheme.dialogue[0];
  const navItems: { id: Section; label: string; helper: string }[] = [
    { id: "home", label: "Beranda", helper: "Ringkasan belajar" },
    { id: "themes", label: "Tema percakapan", helper: "Belajar berdasarkan situasi" },
    { id: "vocabulary", label: "Kumpulan mufrodat", helper: "Perkaya kosakata" },
    { id: "practice", label: "Ruang latihan", helper: "Berani mulai berbicara" },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#beranda" onClick={(event) => { event.preventDefault(); setSection("home"); }}>
          <span className="brand-mark">ك</span>
          <span><strong>kalamika</strong><small>RUANG BELAJAR BAHASA ARAB</small></span>
        </a>
        <div className="sidebar-label">MENU UTAMA</div>
        <nav className="side-nav" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <button key={item.id} className={`nav-item ${section === item.id ? "active" : ""}`} onClick={() => { setSection(item.id); setSearch(""); }} type="button">
              <SectionIcon name={item.id} />
              <span className="nav-copy"><strong>{item.label}</strong><small>{item.helper}</small></span>
              {section === item.id && <span className="nav-active-dot" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom-card">
          <div className="mini-spark">✦</div>
          <strong>قَلِيلٌ دَائِمٌ خَيْرٌ مِنْ كَثِيرٍ مُنْقَطِعٍ</strong>
          <p>Belajar sedikit demi sedikit, tetapi konsisten.</p>
        </div>
        <div className="sidebar-footer"><span className="online-dot" /> Materi tingkat pemula <span className="footer-version">v1.0</span></div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb"><span>Ruang belajar</span><span className="crumb-slash">/</span><strong>{navItems.find((item) => item.id === section)?.label}</strong></div>
          <div className="topbar-right"><span className="streak-pill">✦ <strong>{completed.length}</strong> tema selesai</span><div className="avatar">ط</div></div>
        </header>

        {section === "home" && (
          <div className="page-content">
            <section className="welcome-row">
              <div><div className="date-line">مَرْحَبًا بِكَ فِي كَلَامِيكَا <span>✦</span></div><h1>Mulai bicara Arab,<br /><em>satu kalimat</em> setiap hari.</h1><p className="welcome-copy">Bangun keberanian berbicara melalui kosakata dan percakapan yang dekat dengan kehidupan sehari-hari.</p><button className="primary-button" onClick={() => setSection("themes")} type="button">Mulai belajar <span>↗</span></button></div>
              <div className="welcome-illustration"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="speech-bubble bubble-one" dir="rtl">مَرْحَبًا!</div><div className="speech-bubble bubble-two" dir="rtl">كَيْفَ حَالُكَ؟</div><div className="book-illustration"><span className="book-star">✦</span><span className="book-arabic" dir="rtl">تَكَلَّمْ</span><span className="book-caption">SPEAK WITH CONFIDENCE</span></div><span className="float-dot dot-a" /><span className="float-dot dot-b" /></div>
            </section>

            <section className="stats-grid" aria-label="Ringkasan pembelajaran">
              <div className="stat-card"><div className="stat-icon mint-icon">▦</div><div><span className="stat-label">Tema tersedia</span><strong>06</strong><small>Situasi sehari-hari</small></div></div>
              <div className="stat-card"><div className="stat-icon peach-icon">Aa</div><div><span className="stat-label">Mufrodat</span><strong>30</strong><small>Kosakata pilihan</small></div></div>
              <div className="stat-card"><div className="stat-icon lavender-icon">◉</div><div><span className="stat-label">Tema diselesaikan</span><strong>{String(completed.length).padStart(2, "0")}</strong><small>Terus tingkatkan progres</small></div></div>
            </section>

            <section className="section-heading"><div><span className="section-kicker">MULAI DARI YANG DEKAT</span><h2>Pilih tema percakapan</h2><p>Pelajari bahasa Arab melalui situasi yang mungkin kamu temui setiap hari.</p></div><button className="text-button" onClick={() => setSection("themes")} type="button">Lihat semua tema <span>→</span></button></section>
            <div className="theme-grid home-theme-grid">{themes.slice(0, 3).map((theme) => <ThemeCard key={theme.id} theme={theme} onSelect={openTheme} />)}</div>
            <section className="daily-tip"><div className="tip-icon">✦</div><div><span className="section-kicker">TIPS HARI INI</span><p dir="rtl" className="tip-arabic">لَا تَخَفْ مِنَ الْخَطَإِ، تَكَلَّمْ وَتَعَلَّمْ</p><p className="tip-translation">Jangan takut salah. Berbicaralah dan terus belajar.</p></div><button className="audio-button" onClick={() => speakArabic("لا تخف من الخطأ، تكلم وتعلم")} aria-label="Dengarkan tips hari ini" type="button">▶</button></section>
          </div>
        )}

        {section === "themes" && (
          <div className="page-content">
            <section className="page-intro"><span className="section-kicker">BELAJAR BERDASARKAN KONTEKS</span><h1>Tema <em>percakapan</em></h1><p>Pilih situasi, kenali kosakatanya, lalu praktikkan dalam percakapan sederhana.</p></section>
            <div className="toolbar"><div className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari tema percakapan..." aria-label="Cari tema" /></div><span className="result-count">{filteredThemes.length} tema tersedia</span></div>
            <div className="theme-grid">{filteredThemes.map((theme) => <ThemeCard key={theme.id} theme={theme} onSelect={setSelectedTheme} />)}</div>
            <section className="lesson-panel">
              <div className="lesson-header"><div><span className="section-kicker">MATERI PILIHAN</span><h2>{selectedTheme.title} <span className="lesson-arabic" dir="rtl">{selectedTheme.arabic}</span></h2><p>{selectedTheme.description}</p></div><span className={`lesson-icon ${selectedTheme.accent}`}>{selectedTheme.icon}</span></div>
              <div className="lesson-columns">
                <div className="lesson-block"><div className="block-heading"><div><span className="block-number">01</span><h3>Mufrodat penting</h3></div><span className="block-caption">{selectedTheme.vocabulary.length} kosakata</span></div><div className="vocab-list">{selectedTheme.vocabulary.map((word, index) => <VocabularyRow key={`${selectedTheme.id}-${word.arabic}`} word={word} index={index} />)}</div></div>
                <div className="lesson-block dialogue-block"><div className="block-heading"><div><span className="block-number">02</span><h3>Contoh hiwar</h3></div><button className="text-button small" onClick={() => setShowTranslations((value) => !value)} type="button">{showTranslations ? "Sembunyikan arti" : "Tampilkan arti"}</button></div><div className="dialogue-list">{selectedTheme.dialogue.map((line, index) => <div className={`dialogue-line ${index % 2 === 1 ? "dialogue-right" : ""}`} key={`${line.role}-${index}`}><div className="speaker-avatar">{line.role.charAt(0)}</div><div className="dialogue-content"><span className="speaker-name">{line.role}</span><div className="dialogue-speech"><p className="dialogue-arabic" dir="rtl">{line.arabic}</p>{showTranslations && <><p className="dialogue-translit">{line.transliteration}</p><p className="dialogue-meaning">{line.meaning}</p></>}</div></div><button className="tiny-audio" onClick={() => speakArabic(line.arabic)} aria-label={`Dengarkan ${line.role}`} type="button">▶</button></div>)}</div><button className="primary-button practice-cta" onClick={() => setSection("practice")} type="button">Latihan berbicara <span>↗</span></button></div>
              </div>
            </section>
          </div>
        )}

        {section === "vocabulary" && (
          <div className="page-content">
            <section className="page-intro"><span className="section-kicker">PERKAYA KOSAKATA</span><h1>Kumpulan <em>mufrodat</em></h1><p>Kosakata disusun berdasarkan tema agar lebih mudah dipahami dan digunakan dalam percakapan.</p></section>
            <div className="toolbar"><div className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari kata Arab, latin, atau artinya..." aria-label="Cari mufrodat" /></div><span className="result-count">{filteredVocabulary.length} kosakata ditemukan</span></div>
            <div className="vocabulary-grid">{filteredVocabulary.map((word, index) => <VocabularyCard key={`${word.arabic}-${index}`} word={word} themeTitle={word.themeTitle} />)}</div>
          </div>
        )}

        {section === "practice" && (
          <div className="page-content practice-page">
            <section className="page-intro"><span className="section-kicker">SAATNYA BERANI BERBICARA</span><h1>Ruang <em>latihan</em></h1><p>Dengarkan contoh kalimat, ucapkan dalam bahasa Arab, dan biasakan diri berbicara.</p></section>
            <div className="practice-layout">
              <div className="practice-main-card"><div className="practice-card-top"><span className="practice-label"><span className="online-dot" /> LATIHAN PELAFALAN</span><span className="level-tag">Pemula</span></div><div className="practice-context"><span className="context-icon">{selectedTheme.icon}</span><div><small>TEMA YANG DIPILIH</small><strong>{selectedTheme.title}</strong><span dir="rtl">{selectedTheme.arabic}</span></div><button className="change-theme" onClick={() => setSection("themes")} type="button">Ganti tema ↗</button></div><div className="practice-prompt"><span className="section-kicker">DENGARKAN DAN UCAPKAN</span><p className="prompt-arabic" dir="rtl">{activePrompt.arabic}</p><p className="prompt-translit">{activePrompt.transliteration}</p><p className="prompt-meaning">{activePrompt.meaning}</p><button className="listen-button" onClick={() => speakArabic(activePrompt.arabic)} type="button"><span>▶</span> Dengarkan pelafalan</button></div><div className="mic-area"><button className={`mic-button ${isListening ? "listening" : ""}`} onClick={isListening ? stopListening : startListening} type="button" aria-label={isListening ? "Hentikan rekaman" : "Mulai berbicara"}><span>{isListening ? "■" : "🎙"}</span></button><strong>{isListening ? "Sedang mendengarkan..." : "Tekan mikrofon untuk berbicara"}</strong><small>Ucapkan kalimat bahasa Arab seperti contoh di atas.</small></div>{practiceMessage && <div className="feedback-message">{practiceMessage}</div>}{recognized && <div className="recognized-box"><span>HASIL SUARAMU</span><p dir="rtl">{recognized}</p><button className="text-button small" onClick={() => speakArabic(recognized)} type="button">Dengarkan hasil <span>▶</span></button></div>}<div className="manual-practice"><label htmlFor="typed-answer">Atau tulis kalimat yang kamu ucapkan</label><textarea id="typed-answer" value={typedAnswer} onChange={(event) => setTypedAnswer(event.target.value)} placeholder="اكتب هنا..." dir="auto" /><button className="secondary-button" onClick={() => { setRecognized(typedAnswer); setPracticeMessage(typedAnswer.trim() ? "Jawaban tersimpan. Cocokkan kembali tulisanmu dengan contoh kalimat." : "Silakan tulis jawaban terlebih dahulu."); }} type="button">Periksa jawaban</button></div><button className="complete-button" onClick={() => markComplete(selectedTheme.id)} type="button">✓ Tandai tema selesai</button></div>
              <aside className="practice-side-card"><span className="section-kicker">PANDUAN LATIHAN</span><h3>Latihan kecil, hasil berarti.</h3><p>Ikuti tiga langkah sederhana untuk membangun kebiasaan berbicara bahasa Arab.</p><div className="practice-steps"><div><span>1</span><section><strong>Dengarkan</strong><p>Perhatikan bunyi dan pelafalan kalimat.</p></section></div><div><span>2</span><section><strong>Ucapkan</strong><p>Tirukan kalimat dengan suara yang jelas.</p></section></div><div><span>3</span><section><strong>Ulangi</strong><p>Latih kembali sampai lebih lancar.</p></section></div></div><div className="encouragement"><span>✦</span><p>الْمُمَارَسَةُ تُؤَدِّي إِلَى الْإِتْقَانِ</p><small>Latihan membawa pada kemahiran.</small></div></aside>
            </div>
          </div>
        )}
        <footer className="main-footer"><span>© 2026 Kalamika</span><span>Belajar bahasa Arab, mulai dari percakapan sederhana.</span></footer>
      </main>
    </div>
  );
}

function VocabularyRow({ word, index }: { word: Vocabulary; index: number }) {
  return <div className="vocab-row"><span className="vocab-index">{String(index + 1).padStart(2, "0")}</span><div className="vocab-word"><strong dir="rtl">{word.arabic}</strong><span>{word.transliteration}</span></div><div className="vocab-meaning"><strong>{word.meaning}</strong><small>{word.exampleMeaning}</small></div><button className="tiny-audio" onClick={() => speakArabic(word.arabic)} type="button" aria-label={`Dengarkan ${word.arabic}`}>▶</button></div>;
}

function VocabularyCard({ word, themeTitle }: { word: Vocabulary & { themeTitle: string }; themeTitle: string }) {
  return <article className="vocab-card"><div className="vocab-card-top"><span className="vocab-theme-tag">{themeTitle}</span><button className="tiny-audio" onClick={() => speakArabic(word.arabic)} type="button" aria-label={`Dengarkan ${word.arabic}`}>▶</button></div><p className="vocab-card-arabic" dir="rtl">{word.arabic}</p><p className="vocab-card-latin">{word.transliteration}</p><h3>{word.meaning}</h3><div className="vocab-example"><span>CONTOH PENGGUNAAN</span><p dir="rtl">{word.example}</p><small>{word.exampleMeaning}</small></div></article>;
}
