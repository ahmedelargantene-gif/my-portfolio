"use client"; 
import { motion } from "framer-motion";

const PROJECTS_DATA = [
  {
    id: 1,
    title: "Inventors Syndicate Platform",
    description: "منصة تعليمية متكاملة لنقابة المخترعين بأسوان، تدعم البث المباشر (Zoom Integration) وإدارة جداول الكورسات التعليمية للمدربين والطلاب.",
    tags: ["Next.js", "Tailwind CSS", "Zoom API", "Responsive Design"],
    link: "https://nqabt-el-mokhatreen.netlify.app/"
  },
  {
    id: 2,
    title: "Al-Salam Real Estate",
    description: "موقع استثماري لشركة السلام للتنمية العقارية، يعرض الوحدات والمشاريع الاستثمارية مع واجهة مستخدم فاخرة وتجربة تصفح سلسة.",
    tags: ["React", "Framermotion", "UI/UX", "Real Estate Tech"],
    link: "https://put-your-link-here.com", // ضيف لينك شركة السلام هنا
  },
  {
    id: 3,
    title: "University Admission System",
    description: "نظام أتمتة تسجيل الطلاب بالجامعات، يشمل نماذج تسجيل معقدة، التحقق من البيانات، وإدارة الملفات الشخصية للطلاب (Under Development).",
    tags: ["JavaScript", "Full-Stack", "Forms Handling", "Database"],
    link: "#", // ضيف لينك موقع الجامعة هنا
  }
];

export default function Home() {
  return (
    /* تحسين لون الخلفية الأساسي ليكون أعمق قليلاً */
    <main className="bg-[#030712] min-h-screen text-slate-200 font-sans text-right selection:bg-cyan-500/30 relative overflow-hidden" dir="rtl">
      
      {/* --- بداية تأثيرات الخلفية المتحركة (Matrix Rain & Grids) --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        
        {/* تأثير الكود المتساقط (Matrix Rain Effect) */}
        <div className="absolute inset-0 opacity-[0.05] flex justify-around">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: -500 }}
              animate={{ y: 1000 }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 5
              }}
              className="text-cyan-500 text-xs font-mono writing-mode-vertical select-none"
              style={{ writingMode: 'vertical-rl' }}
            >
              {"01101001011100101011010101101".split("").join("\n")}
            </motion.div>
          ))}
        </div>

        {/* شبكة برمجية ثابتة (Grid) */}
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
        </div>

        {/* كرات ضوئية متحركة (Floating Code Nodes) */}
        <motion.div 
          animate={{ x: [0, 50, 0], y: [0, 100, 0], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-10 left-[10%] w-[400px] h-[400px] bg-cyan-500/10 blur-[100px] rounded-full"
        />
        <motion.div 
          animate={{ x: [0, -80, 0], y: [0, -50, 0], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-[5%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full"
        />
      </div>
      {/* --- نهاية تأثيرات الخلفية المتحركة --- */}

      <div className="relative z-10">
        {/* Navbar - Glassmorphism Effect */}
        <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl py-4 px-10 flex justify-between items-center">
          <div className="text-xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent tracking-tighter uppercase">
            Eng Ahmed
          </div>
          <div className="flex gap-6 text-sm font-semibold text-slate-400">
            <a href="#projects" className="hover:text-cyan-400 transition-all duration-300">مشاريعي</a>
            <a href="#skills" className="hover:text-cyan-400 transition-all duration-300">مهاراتي</a>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
          {/* خلفية ضوئية ثابتة (Spotlight) */}
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full"></div>

          {/* الصورة الشخصية */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 relative group"
          >
            {/* حواف مضيئة خفيفة */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full blur opacity-20 group-hover:opacity-60 transition duration-1000"></div>
            <div className="relative w-32 h-32 md:w-56 md:h-56 border-2 border-white/10 rounded-full overflow-hidden shadow-2xl">
              <img src="/me.jpg" alt="Eng Ahmed Ragab" className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700" />
            </div>
          </motion.div>

          {/* الاسم والمسمى الوظيفي */}
          <div className="relative z-10 text-center px-6">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-black mb-4 tracking-tighter text-white uppercase"
            >
              Eng <span className="bg-gradient-to-b from-slate-100 to-slate-500 bg-clip-text text-transparent italic">Ahmed Ragab</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center gap-2"
            >
              <h2 className="text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 via-slate-100 to-blue-500 bg-clip-text text-transparent tracking-tight uppercase">
                Software Engineer
              </h2>
              <p className="text-slate-400 text-lg md:text-xl font-medium tracking-wide">
                Full-Stack Developer | Specialist in building integrated systems
              </p>

              {/* توافر العمل */}
              <div className="mt-4 flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/5 border border-green-500/20">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
                <span className="text-green-500 text-[10px] font-bold uppercase tracking-widest">Available for work</span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-10 flex flex-wrap gap-4 justify-center items-center"
            >
              <a 
                href="#projects" 
                className="bg-white text-black px-10 py-4 rounded-full text-sm font-black hover:bg-cyan-500 hover:text-white transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] uppercase cursor-pointer"
              >
                View My Work
              </a>

              <a 
                href="mailto:ahmoed912@gmail.com" 
                className="bg-white/5 border border-white/10 px-10 py-4 rounded-full text-sm font-bold hover:bg-white/10 transition-all uppercase cursor-pointer"
              >
                Contact Me
              </a>

              <div className="flex gap-3">
                <a 
                  href="https://wa.me/201207178123" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[#25D366]/10 border border-[#25D366]/20 px-6 py-3.5 rounded-full text-xs font-bold text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all cursor-pointer shadow-lg shadow-[#25D366]/5"
                >
                  WA 1
                </a>

                <a 
                  href="https://wa.me/201550477395" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[#25D366]/10 border border-[#25D366]/20 px-6 py-3.5 rounded-full text-xs font-bold text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all cursor-pointer shadow-lg shadow-[#25D366]/5"
                >
                  WA 2
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* قسم المهارات */}
        <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black mb-4 tracking-tight text-white uppercase">الخبرات التقنية</h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Front-End */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-white/5 p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group hover:border-cyan-500/30 transition-all"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-[50px]"></div>
              <div className="text-4xl mb-6">💻</div>
              <h3 className="text-2xl font-bold text-cyan-400 mb-6 border-b border-white/5 pb-4 uppercase">تطوير واجهات المستخدم</h3>
              <ul className="space-y-4 text-slate-400">
                <li className="flex items-center gap-3 font-medium text-lg">
                  <span className="text-cyan-500">✔</span> Responsive & Mobile-first Design
                </li>
                <li className="flex items-center gap-3 font-medium text-lg">
                  <span className="text-cyan-500">✔</span> JavaScript & Next.js Development
                </li>
                <li className="flex items-center gap-3 font-medium text-lg">
                  <span className="text-cyan-500">✔</span> UI/UX Interactive Animations
                </li>
              </ul>
            </motion.div>

            {/* Back-End */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-white/5 p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group hover:border-blue-500/30 transition-all"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-[50px]"></div>
              <div className="text-4xl mb-6">🖥</div>
              <h3 className="text-2xl font-bold text-blue-400 mb-6 border-b border-white/5 pb-4 uppercase">تطوير الأنظمة الخلفية</h3>
              <ul className="space-y-4 text-slate-400">
                <li className="flex items-center gap-3 font-medium text-lg">
                  <span className="text-blue-500">✔</span> API Development & Database Security
                </li>
                <li className="flex items-center gap-3 font-medium text-lg">
                  <span className="text-blue-500">✔</span> PHP & MySQL Systems
                </li>
                <li className="flex items-center gap-3 font-medium text-lg">
                  <span className="text-blue-500">✔</span> Server Performance & Debugging
                </li>
              </ul>
            </motion.div>
          </div>
        </section>

        {/* قسم المشاريع */}
        <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
          <h2 className="text-4xl font-black mb-16 text-center text-white tracking-tight uppercase">أبرز مشاريعي</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {PROJECTS_DATA.map((project) => (
              <motion.div 
                key={project.id} 
                whileHover={{ y: -10 }}
                className="bg-[#0f1115] border border-white/5 p-10 rounded-[2.5rem] hover:border-cyan-500/40 transition-all cursor-pointer group shadow-2xl"
              >
                <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-400 transition-colors uppercase">{project.title}</h3>
                <p className="text-slate-400 leading-relaxed mb-8 text-lg">{project.description}</p>
                <div className="flex gap-3">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] bg-cyan-500/5 border border-cyan-500/10 text-cyan-400 px-4 py-1.5 rounded-full uppercase tracking-widest font-bold">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* الفوتر */}
        <footer className="py-16 text-center text-slate-500 text-xs border-t border-white/5 bg-black/20">
          © 2026 Crafted with ❤️ by <span className="text-cyan-500 font-bold uppercase">Software Engineer Ahmed Ragab</span>
        </footer>
      </div>

    </main>
  );
}