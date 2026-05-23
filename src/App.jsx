import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  UploadCloud,
  ScanLine,
  Factory,
  Flame,
  Wrench,
  Play,
  Phone,
  Mail,
  PackageSearch,
  Truck,
  Euro,
  MessageSquare,
  CircleOff,
  FileUp,
  Ruler,
  Cpu,
  Globe2,
  Layers3,
  Hammer,
  Zap,
  ShieldCheck,
  Route,
  CheckCircle2,
  Settings,
  Smartphone,
  Cuboid,
} from "lucide-react";

const brandLogoUrl = "https://chatgpt.com/backend-api/estuary/content?id=file_00000000805071f4850462dc3115d5f6&ts=494307&p=fs&cid=1&sig=ecc2aecb7c5ceb0e62ccbdf3a99498ad838e136d7ee3a4b724e7e271f05030b9&v=0";

const flow = [
  { icon: CircleOff, title: "Parça Kırıldı", text: "Makine durdu, üretim aksadı." },
  { icon: Smartphone, title: "Fotoğraf Gönderildi", text: "WhatsApp, form veya dosya yükleme." },
  { icon: ScanLine, title: "3D Tarama", text: "Parça dijital veriye dönüştürüldü." },
  { icon: Cuboid, title: "Modelleme", text: "Tersine mühendislik ile üretime hazırlandı." },
  { icon: Factory, title: "Döküm & Teslim", text: "Kalıp, döküm ve son işlem tamamlandı." },
];

const problems = [
  { icon: PackageSearch, title: "Yedeği bulunmuyor", text: "Üretimden kalkmış veya stokta olmayan parçalar için çözüm." },
  { icon: Truck, title: "Termin çok uzun", text: "Yurt dışı tedarik haftalar sürebilir, makine bekleyemez." },
  { icon: Euro, title: "Maliyet yüksek", text: "Küçük bir parça bile ithal yedekte çok pahalı olabilir." },
  { icon: MessageSquare, title: "İletişim zor", text: "Kullanıcı fabrikayı aramadan fotoğrafla süreci başlatır." },
];

const situations = [
  { icon: CircleOff, title: "Kırık parça" },
  { icon: Wrench, title: "Aşınmış parça" },
  { icon: FileUp, title: "Teknik çizim" },
  { icon: Ruler, title: "Numune parça" },
  { icon: Cpu, title: "Prototip ihtiyacı" },
  { icon: Globe2, title: "İthal parça alternatifi" },
];

const tech = [
  { icon: ScanLine, title: "3D Tarama", text: "Kırık veya aşınmış parça dijital ortama aktarılır." },
  { icon: Wrench, title: "Tersine Mühendislik", text: "Numuneden üretilebilir CAD modeli çıkarılır." },
  { icon: Layers3, title: "3D Kum Kalıp", text: "Kalıp ve maça hazırlığı hızlı üretim akışına alınır." },
  { icon: Flame, title: "Döküm", text: "Malzeme türüne göre döküm süreci planlanır." },
  { icon: Hammer, title: "Son İşlem", text: "Kesim, kumlama, işleme ve yüzey işlemleri uygulanır." },
  { icon: Factory, title: "Teslim", text: "Kontrol edilen parça teslim sürecine alınır." },
];

const why = [
  { icon: Zap, title: "Hızlı reaksiyon", text: "Acil parçalarda beklemeden ön değerlendirme." },
  { icon: ShieldCheck, title: "Teknik güven", text: "Parça kullanım yeri ve üretim yöntemi birlikte incelenir." },
  { icon: Route, title: "Net süreç", text: "Başvurudan teslimata kadar anlaşılır üretim akışı." },
];

const sectors = [
  "Tarım makineleri",
  "Maden tesisleri",
  "Çimento fabrikaları",
  "Demir çelik",
  "Gıda üretim hatları",
  "Pompa sistemleri",
  "Enerji tesisleri",
  "Savunma sanayi",
  "Özel makine üreticileri",
  "Bakım onarım ekipleri",
  "Satın alma birimleri",
  "Prototip geliştiren firmalar",
];

const faqs = [
  ["Kırık parça olmadan üretim yapılabilir mi?", "Fotoğraf, teknik çizim, 3D dosya veya çalışan numune ile ön değerlendirme yapılabilir."],
  ["Net fiyat nasıl belirlenir?", "Ölçü, malzeme, adet, karmaşıklık ve son işlem ihtiyacına göre teknik inceleme sonrası belirlenir."],
  ["Tek adet üretim yapılır mı?", "Uygun projelerde tek adet veya düşük adetli prototip/yeniden üretim yapılabilir."],
  ["Hangi dosyalar gönderilebilir?", "JPG, PNG, MP4, PDF, DWG, STEP, STL gibi dosyalar gönderilebilir."],
];

function Label({ children }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-300">
      <span className="h-1.5 w-1.5 rounded-full bg-zinc-200 shadow-[0_0_18px_rgba(255,255,255,0.45)]" />
      {children}
    </div>
  );
}

function Card({ children, className = "" }) {
  return (
    <div className={`rounded-3xl border border-white/10 bg-white/[0.045] shadow-2xl shadow-black/30 backdrop-blur-xl ${className}`}>
      {children}
    </div>
  );
}

function IconBox({ icon: Icon }) {
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-zinc-200">
      <Icon className="h-5 w-5" />
    </div>
  );
}

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] text-white" style={{ fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@500;600;700&display=swap');
        h1, h2, h3, .font-display { font-family: 'Space Grotesk', Inter, ui-sans-serif, system-ui, sans-serif; }
        h1, h2 { letter-spacing: -0.065em; }
        h3 { letter-spacing: -0.035em; }
        .premium-text { text-wrap: balance; }
        @keyframes scanMove {
          0% { transform: translateY(-110%); opacity: 0; }
          18% { opacity: 0.75; }
          50% { opacity: 0.2; }
          100% { transform: translateY(110%); opacity: 0; }
        }
        @keyframes softPulse {
          0%, 100% { opacity: 0.35; transform: scale(0.96); }
          50% { opacity: 0.9; transform: scale(1.04); }
        }
        .scan-sweep { animation: scanMove 2.8s ease-in-out infinite; }
        .soft-pulse { animation: softPulse 2.6s ease-in-out infinite; }
      `}</style>
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute left-1/2 top-[-240px] h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-white/[0.06] blur-[130px]" />
        <div className="absolute right-[-220px] top-[480px] h-[520px] w-[520px] rounded-full bg-zinc-500/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.028)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.028)_1px,transparent_1px)] bg-[size:72px_72px] opacity-25" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,transparent_0%,#050505_68%)]" />
      </div>

      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-black/55 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white/[0.07] p-2 shadow-[0_0_40px_rgba(255,255,255,0.06)]">
              <img src={brandLogoUrl} alt="VICAST RAPID logo" className="h-full w-full object-contain" />
              <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-zinc-200 shadow-[0_0_18px_rgba(255,255,255,0.55)]" />
            </div>
            <div className="leading-none">
              <div className="font-display text-base font-bold tracking-[0.24em]">VICAST</div>
              <div className="mt-1 text-[11px] font-semibold tracking-[0.38em] text-zinc-300">RAPID</div>
            </div>
          </div>
          <nav className="hidden items-center gap-7 text-sm text-zinc-300 lg:flex">
            <a href="#sorun" className="hover:text-white">Sorun</a>
            <a href="#surec" className="hover:text-white">Süreç</a>
            <a href="#teknoloji" className="hover:text-white">Teknoloji</a>
            <a href="#teklif" className="rounded-full bg-white px-5 py-2.5 font-semibold text-black hover:bg-zinc-300">Hızlı Teklif</a>
          </nav>
        </div>
      </header>

      <section className="relative z-10 mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 pb-16 pt-32 lg:grid-cols-[1fr_1fr] lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <Label>Acil endüstriyel parça çözümü</Label>
          <h1 className="premium-text mt-7 max-w-4xl text-5xl font-bold leading-[0.9] md:text-7xl lg:text-8xl">
            Parçanız kırıldıysa makineniz durmasın.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 md:text-xl">
            Yedeği bulunmayan, tedarik süresi uzun veya üretim hattınızı durduran parçalar için 3D tarama, tersine mühendislik, 3D kum kalıp ve döküm teknolojisiyle hızlı üretim süreci.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#teklif" className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-black hover:bg-zinc-300">
              Hızlı Teklif Al <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a href="#surec" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/12 bg-white/[0.05] px-7 py-4 font-semibold text-white hover:bg-white/[0.09]">
              <Play className="h-4 w-4" /> Süreci İzle
            </a>
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
            <Card className="p-4"><div className="text-2xl font-bold">2-3 Gün</div><div className="mt-1 text-xs text-zinc-400">Hızlı üretim hedefi</div></Card>
            <Card className="p-4"><div className="text-2xl font-bold">3D</div><div className="mt-1 text-xs text-zinc-400">Tarama & modelleme</div></Card>
            <Card className="p-4"><div className="text-2xl font-bold">Tek Nokta</div><div className="mt-1 text-xs text-zinc-400">Analizden teslimata</div></Card>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <Card className="relative overflow-hidden p-5 md:p-6">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.10),transparent_36%)]" />
            <div className="absolute right-6 top-6 h-16 w-16 rounded-2xl border border-white/10 bg-white/[0.04] p-3 opacity-70">
              <img src={brandLogoUrl} alt="VICAST RAPID" className="h-full w-full object-contain" />
            </div>
            <div className="relative">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.3em] text-zinc-300">Rapid Flow</div>
                  <h3 className="font-display mt-2 text-2xl font-bold">Kırık parçadan üretime</h3>
                </div>
                <div className="rounded-full border border-white/15 bg-white/[0.08] px-3 py-1.5 text-xs font-semibold text-zinc-100">Canlı Akış</div>
              </div>
              <div className="mt-7 grid gap-3">
                {flow.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: 28, scale: 0.96 }}
                      animate={{
                        opacity: 1,
                        x: 0,
                        scale: [1, 1.018, 1],
                        borderColor: ["rgba(255,255,255,0.10)", "rgba(255,255,255,0.28)", "rgba(255,255,255,0.10)"],
                        backgroundColor: ["rgba(0,0,0,0.45)", "rgba(255,255,255,0.07)", "rgba(0,0,0,0.45)"],
                      }}
                      transition={{
                        opacity: { duration: 0.45, delay: 0.2 + index * 0.12 },
                        x: { duration: 0.45, delay: 0.2 + index * 0.12 },
                        scale: { duration: 2.8, repeat: Infinity, delay: index * 0.55, ease: "easeInOut" },
                        borderColor: { duration: 2.8, repeat: Infinity, delay: index * 0.55, ease: "easeInOut" },
                        backgroundColor: { duration: 2.8, repeat: Infinity, delay: index * 0.55, ease: "easeInOut" },
                      }}
                      whileHover={{ y: -3, scale: 1.025 }}
                      className="relative flex items-center gap-4 overflow-hidden rounded-3xl border border-white/10 bg-black/45 p-4"
                    >
                      <div className="pointer-events-none absolute inset-0 opacity-60">
                        <div className="scan-sweep absolute left-0 right-0 top-0 h-14 bg-gradient-to-b from-transparent via-white/10 to-transparent" style={{ animationDelay: `${index * 0.35}s` }} />
                      </div>

                      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] text-zinc-100">
                        <motion.div
                          className="absolute inset-0 rounded-2xl bg-white/10 blur-xl"
                          animate={{ opacity: [0.12, 0.55, 0.12], scale: [0.9, 1.18, 0.9] }}
                          transition={{ duration: 2.4, repeat: Infinity, delay: index * 0.45 }}
                        />
                        <motion.div
                          animate={{ rotate: index === 2 ? 360 : 0, y: index === 1 ? [0, -2, 0] : 0 }}
                          transition={{ rotate: { duration: 6, repeat: Infinity, ease: "linear" }, y: { duration: 1.8, repeat: Infinity } }}
                          className="relative z-10"
                        >
                          <Icon className="h-5 w-5" />
                        </motion.div>
                      </div>

                      <div className="relative z-10 flex-1">
                        <div className="font-semibold text-zinc-100">{item.title}</div>
                        <div className="mt-1 text-sm text-zinc-500">{item.text}</div>
                      </div>

                      <motion.span
                        animate={{ opacity: [0.35, 1, 0.35] }}
                        transition={{ duration: 2.8, repeat: Infinity, delay: index * 0.55 }}
                        className="relative z-10 text-xs font-bold text-zinc-500"
                      >
                        0{index + 1}
                      </motion.span>

                      {index < flow.length - 1 && (
                        <div className="absolute -bottom-3 left-[42px] h-3 w-px overflow-hidden bg-white/15">
                          <motion.div
                            className="h-full w-px bg-white"
                            animate={{ y: ["-100%", "100%"] }}
                            transition={{ duration: 1.2, repeat: Infinity, delay: index * 0.35, ease: "linear" }}
                          />
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.05, duration: 0.55 }}
                className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-5"
              >
                <div className="flex items-center gap-2 text-sm text-zinc-300">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                  </motion.div>
                  Ön değerlendirme formu hazır
                </div>
                <p className="mt-2 text-sm leading-6 text-zinc-500">Fotoğraf, ölçü, malzeme, adet ve aciliyet bilgisiyle süreç başlatılır.</p>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    className="h-full rounded-full bg-white/70"
                    animate={{ x: ["-100%", "0%", "100%"] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                    style={{ width: "45%" }}
                  />
                </div>
              </motion.div>
            </div>
          </Card>
        </motion.div>
      </section>

      <section id="sorun" className="relative z-10 mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="max-w-3xl">
          <Label>Problemi net anlat</Label>
          <h2 className="premium-text mt-6 text-4xl font-bold leading-[0.95] md:text-6xl">Parça kırıldığında asıl kayıp zaman olur.</h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {problems.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="p-6">
                <IconBox icon={Icon} />
                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{item.text}</p>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <Card className="grid gap-8 p-6 md:p-9 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Label>Hangi durumda?</Label>
            <h2 className="premium-text mt-6 text-4xl font-bold leading-[0.98] md:text-5xl">Sadece kırık parça değil, üretim fikri de değerlendirilebilir.</h2>
            <p className="mt-5 leading-7 text-zinc-400">Kullanıcı kendini bu kartlardan birinde görürse hızlı teklif formuna daha kolay ilerler.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {situations.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 p-4 text-sm font-medium text-zinc-200">
                  <Icon className="h-5 w-5 text-zinc-200" /> {item.title}
                </div>
              );
            })}
          </div>
        </Card>
      </section>

      <section id="surec" className="relative z-10 mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="max-w-4xl">
          <Label>Görsel süreç anlatımı</Label>
          <h2 className="premium-text mt-6 text-4xl font-bold leading-[0.95] md:text-6xl">Kırık parçadan teslimata kadar net yol haritası.</h2>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-5">
          {flow.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="relative p-5">
                <div className="mb-6 flex items-center justify-between">
                  <IconBox icon={Icon} />
                  <span className="text-xs font-bold text-zinc-600">0{index + 1}</span>
                </div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{item.text}</p>
              </Card>
            );
          })}
        </div>
      </section>

      <section id="teknoloji" className="relative z-10 mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Label>Teknoloji</Label>
            <h2 className="premium-text mt-6 text-4xl font-bold leading-[0.95] md:text-6xl">Hızın arkasında güçlü üretim zinciri var.</h2>
            <p className="mt-5 leading-7 text-zinc-400">Tarama, modelleme, kalıp, döküm ve son işlem tek akışta düşünülür.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {tech.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="p-6">
                  <IconBox icon={Icon} />
                  <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">{item.text}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {why.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="p-6">
                <IconBox icon={Icon} />
                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{item.text}</p>
              </Card>
            );
          })}
        </div>
      </section>

      <section id="teklif" className="relative z-10 mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <Card className="grid gap-8 p-6 md:p-10 lg:grid-cols-[0.88fr_1.12fr]">
          <div>
            <Label>Hızlı ön değerlendirme</Label>
            <h2 className="premium-text mt-6 text-4xl font-bold leading-[0.98] md:text-5xl">Parçanızı bize anlatın, hızlıca değerlendirelim.</h2>
            <p className="mt-5 leading-7 text-zinc-400">Bu form net fiyat değil, teknik ön değerlendirme içindir. Fotoğraf ya da dosya yoksa kısa açıklama ile de başvuru yapılabilir.</p>
            <div className="mt-7 space-y-3">
              {["Firma ve iletişim bilgisi", "Ölçü, ağırlık, malzeme ve adet", "Fotoğraf, video veya teknik dosya", "Ek işlem ihtiyacı"].map((x, i) => (
                <div key={x} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 p-4 text-sm text-zinc-300">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-200 text-xs font-black text-black">0{i + 1}</span>{x}
                </div>
              ))}
            </div>
          </div>
          <form className="grid gap-4 rounded-[28px] border border-white/10 bg-black/35 p-5 md:p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <input placeholder="Ad Soyad" className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3.5 text-sm outline-none placeholder:text-zinc-500 focus:border-white/40" />
              <input placeholder="Firma Adı" className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3.5 text-sm outline-none placeholder:text-zinc-500 focus:border-white/40" />
              <input placeholder="Telefon / WhatsApp" className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3.5 text-sm outline-none placeholder:text-zinc-500 focus:border-white/40" />
              <input placeholder="E-posta" className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3.5 text-sm outline-none placeholder:text-zinc-500 focus:border-white/40" />
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <input placeholder="Ölçü" className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3.5 text-sm outline-none placeholder:text-zinc-500 focus:border-white/40" />
              <input placeholder="Ağırlık" className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3.5 text-sm outline-none placeholder:text-zinc-500 focus:border-white/40" />
              <input placeholder="Adet" className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3.5 text-sm outline-none placeholder:text-zinc-500 focus:border-white/40" />
            </div>
            <textarea placeholder="Parçanın nerede kullanıldığını, arızayı ve beklentinizi yazın..." rows={4} className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3.5 text-sm outline-none placeholder:text-zinc-500 focus:border-white/40" />
            <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.035] p-5 text-center">
              <UploadCloud className="mx-auto h-7 w-7 text-zinc-200" />
              <div className="mt-3 font-semibold">Fotoğraf / Video / Teknik Dosya Yükle</div>
              <div className="mt-1 text-xs text-zinc-500">STEP, STL, PDF, DWG, JPG, PNG, MP4</div>
            </div>
            <button type="button" className="group inline-flex items-center justify-center gap-3 rounded-full bg-zinc-200 px-6 py-4 font-bold text-black hover:bg-white">
              Ön Değerlendirme Gönder <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
          </form>
        </Card>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <Card className="p-6 md:p-10">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <Label>Sektörler</Label>
              <h2 className="premium-text mt-6 text-4xl font-bold leading-[0.95] md:text-6xl">Makinesi duran her sektör için hızlı çözüm.</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sectors.map((sector) => (
                <div key={sector} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-4 text-sm font-medium text-zinc-200">
                  <span className="h-2 w-2 rounded-full bg-zinc-200" /> {sector}
                </div>
              ))}
            </div>
          </div>
        </Card>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="max-w-3xl">
          <Label>Sık sorulan sorular</Label>
          <h2 className="premium-text mt-6 text-4xl font-bold leading-[0.95] md:text-6xl">Kafadaki ilk soruları site içinde cevapla.</h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {faqs.map(([q, a]) => (
            <Card key={q} className="p-6">
              <div className="flex items-start gap-4">
                <IconBox icon={Settings} />
                <div>
                  <h3 className="text-lg font-semibold">{q}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">{a}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <Card className="p-7 md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <Label>İletişim kolaylığı</Label>
              <h2 className="premium-text mt-6 text-4xl font-bold leading-[0.95] md:text-6xl">Bize ulaşmak zor değil. Fotoğraf gönderin, birlikte netleştirelim.</h2>
              <p className="mt-5 max-w-2xl leading-7 text-zinc-400">WhatsApp, form, e-posta ve dosya yükleme seçenekleriyle süreci hızlı başlatın.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:w-[360px]">
              <a href="#teklif" className="rounded-full bg-white px-5 py-4 text-center text-sm font-bold text-black hover:bg-zinc-300">Hızlı Teklif Al</a>
              <a href="#teklif" className="rounded-full bg-zinc-200 px-5 py-4 text-center text-sm font-bold text-black hover:bg-white">Fotoğraf Gönder</a>
              <a href="tel:+905000000000" className="rounded-full border border-white/10 bg-white/[0.05] px-5 py-4 text-center text-sm font-semibold text-white">Hemen Ara</a>
              <a href="mailto:info@vicastrapid.com" className="rounded-full border border-white/10 bg-white/[0.05] px-5 py-4 text-center text-sm font-semibold text-white">E-posta Gönder</a>
            </div>
          </div>
        </Card>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-5 py-10 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] p-2">
              <img src={brandLogoUrl} alt="VICAST RAPID logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="font-display text-sm font-bold tracking-[0.32em]">VICAST RAPID</div>
              <p className="mt-2 text-sm text-zinc-500">Kırık, aşınmış ve tedarik edilemeyen parçalar için hızlı üretim çözümü.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="tel:+905000000000" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300"><Phone className="h-4 w-4" /> WhatsApp</a>
            <a href="mailto:info@vicastrapid.com" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300"><Mail className="h-4 w-4" /> E-posta</a>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-4 left-4 right-4 z-50 grid grid-cols-3 gap-2 lg:hidden">
        <a href="#teklif" className="rounded-full bg-white px-3 py-3 text-center text-xs font-bold text-black shadow-2xl shadow-black/40">Teklif Al</a>
        <a href="#teklif" className="rounded-full bg-zinc-200 px-3 py-3 text-center text-xs font-bold text-black shadow-2xl shadow-black/40">Fotoğraf Gönder</a>
        <a href="tel:+905000000000" className="rounded-full border border-white/10 bg-black/80 px-3 py-3 text-center text-xs font-bold text-white shadow-2xl shadow-black/40 backdrop-blur">Ara</a>
      </div>
    </main>
  );
}
