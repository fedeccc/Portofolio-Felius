import { useCallback, useEffect, useState } from "react";

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
  window.setTimeout(() => el.removeAttribute("tabindex"), 250);
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [formNote, setFormNote] = useState({ text: "", variant: "" });

  const closeNav = useCallback(() => setNavOpen(false), []);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setNavOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    function onDocClick(e) {
      const t = e.target;
      if (!(t instanceof Node)) return;
      const header = document.querySelector(".site-header");
      if (header && !header.contains(t)) setNavOpen(false);
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  function handleNavClick(e, id) {
    e.preventDefault();
    scrollToId(id);
    closeNav();
  }

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      setFormNote({ text: "Mohon isi nama, email, dan pesan.", variant: "error" });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormNote({ text: "Format email belum benar.", variant: "error" });
      return;
    }
    setFormNote({
      text: "Terkirim (simulasi). Terima kasih sudah menghubungi!",
      variant: "success",
    });
    form.reset();
  }

  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip-link" href="#konten">
        Lewati ke konten
      </a>

      <header className="site-header" id="beranda">
        <div className="container header-inner">
          <a
            className="brand"
            href="#beranda"
            aria-label="Kembali ke beranda"
            onClick={(e) => handleNavClick(e, "beranda")}
          >

            <span className="brand-text">Portofolio Felius</span>
          </a>
    

          <nav
            className={`site-nav${navOpen ? " is-open" : ""}`}
            id="nav"
            aria-label="Navigasi utama"
          >
            <a href="#tentang" onClick={(e) => handleNavClick(e, "tentang")}>
              Tentang
            </a>
            <a href="#skill" onClick={(e) => handleNavClick(e, "skill")}>
              Skill
            </a>
            <a href="#pendidikan" onClick={(e) => handleNavClick(e, "pendidikan")}>
              Pendidikan
            </a>
            <a href="#proyek" onClick={(e) => handleNavClick(e, "proyek")}>
              Proyek
            </a>
            <a
              className="btn btn-small"
              href="#kontak"
              onClick={(e) => handleNavClick(e, "kontak")}
            >
              Kontak
            </a>
          </nav>
        </div>
      </header>

      <main id="konten">
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-inner">
            <div className="hero-text">
              <p className="badge">Siswa RPL XI-4</p>
              <h1 id="hero-title">
                Halo, saya <span className="text-accent">Felius Devin Chandra</span>.
                <br />
                Saya belajar membuat web yang rapi dan responsif.
              </h1>
              <p className="lead">
                Ini adalah landing page portofolio untuk menampilkan profil, skill, riwayat
                pendidikan, dan proyek yang pernah saya kerjakan.
              </p>

              <div className="hero-cta">
                <a
                  className="btn"
                  href="#proyek"
                  onClick={(e) => handleNavClick(e, "proyek")}
                >
                  Lihat Proyek
                </a>
                <a
                  className="btn btn-ghost"
                  href="#kontak"
                  onClick={(e) => handleNavClick(e, "kontak")}
                >
                  Hubungi Saya
                </a>
              </div>

              <ul className="hero-meta" aria-label="Info singkat">
                <li>
                  <strong>Domisili</strong>: Kota Bogor 
                </li>
                <li>
                  <strong>Minat</strong>: Web Dev, UI/UX, Database
                </li>
                <li>
                  <strong>Email</strong>: feliusdevinchandra@smkwikrama.sch.id
                </li>
              </ul>
            </div>

            <aside className="hero-card" aria-label="Kartu profil">
              <div className="hero-card-body">
                <h2 className="hero-card-title">Felius Devin Chandra</h2>
                <p className="hero-card-subtitle">13 PPLG XI - 4</p>
                <div className="chip-row" aria-label="Highlight">
                  <span className="chip">HTML</span>
                  <span className="chip">CSS</span>
                  <span className="chip">UI/UX</span>
                  <span className="chip">React</span>
                </div>
                <div className="link-row" aria-label="Tautan">
                  <a href="https://github.com/fedeccc" target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  <a href="#kontak" onClick={(e) => handleNavClick(e, "kontak")}>
                    Kontak 
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="section" id="tentang" aria-labelledby="tentang-title">
          <div className="container">
            <div className="section-head">
              <h2 id="tentang-title">Tentang Saya</h2>
              <p>
                Halo nama saya felius devin chandra saya sedang bersekolah di SMK Wikrama Kota Bogor , Jurusan RPL
                Kelas PPLG XI-4 Saya Senang sekolah di sini
              </p>
            </div>

            <div className="grid grid-2">
              <article className="card">
                <h3>Profil Singkat</h3>
                <p>
                  Saya siswa RPL kelas XI yang tertarik membuat aplikasi web sederhana dengan
                  desain bersih dan responsif. Saya suka belajar hal baru, terbuka pada
                  masukan, dan berusaha menulis kode yang rapi.
                </p>
                <ul className="list">
                  <li>
                    <strong>Nama</strong>: FELIUS DEVIN CHANDRA
                  </li>
                  <li>
                    <strong>Kelas</strong>: PPLG XI-4
                  </li>
                  <li>
                    <strong>Sekolah</strong>: SMK Wikrama Kota Bogor
                  </li>
                </ul>
              </article>

              <article className="card">
                <h3>Yang Sedang Dipelajari</h3>
                <p>
                  Fokus pembelajaran saya saat ini adalah fundamental front-end (termasuk
                  React) dan dasar back-end untuk membuat project end-to-end.
                </p>
                <ul className="list">
                  <li>Layout responsif (Flexbox, Grid)</li>
                  <li>React komponen & state sederhana</li>
                  <li>Dasar database (MySQL)</li>
                  <li>UI/UX</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section alt" id="skill" aria-labelledby="skill-title">
          <div className="container">
            <div className="section-head">
              <h2 id="skill-title">Skill</h2>
            </div>

            <div className="grid grid-2">
              <article className="card">
                <h3>Hard Skills</h3>
                <SkillBar label="HTML Semantik" value={80} />
                <SkillBar label="CSS Responsif" value={75} />
                <SkillBar label="JavaScript Dasar" value={68} />
                <SkillBar label="React Dasar" value={57} />
              </article>

              <article className="card">
                <h3>Soft Skills</h3>
                <div className="chip-row" aria-label="Daftar soft skills">
                  <span className="chip">Komunikasi</span>
                  <span className="chip">Kerja Tim</span>
                  <span className="chip">Disiplin</span>
                  <span className="chip">Manajemen Waktu</span>
                  <span className="chip">Problem Solving</span>
                  <span className="chip">Teliti</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="pendidikan" aria-labelledby="pendidikan-title">
          <div className="container">
            <div className="section-head">
              <h2 id="pendidikan-title">Riwayat Pendidikan</h2>
            </div>

            <div className="timeline" role="list">
              <div className="timeline-item" role="listitem">
                <div className="dot" aria-hidden="true" />
                <div className="timeline-content">
                  <h3>SMK Wikrama Kota Bogor — Rekayasa Perangkat Lunak</h3>
                  <p className="muted">2024 – Sekarang</p>
                  <p>Fokus: pemrograman web, basis data, dan rekayasa perangkat lunak.</p>
                </div>
              </div>
              <div className="timeline-item" role="listitem">
                <div className="dot" aria-hidden="true" />
                <div className="timeline-content">
                  <h3>SMP Mardi Waluya Kota Bogor</h3>
                  <p className="muted">2021 – 2024</p>
                  <p>Kegiatan: ekskul/organisasi.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section alt" id="proyek" aria-labelledby="proyek-title">
          <div className="container">
            <div className="section-head">
              <h2 id="proyek-title">Galeri Proyek</h2>
            </div>

            <div className="grid grid-3">
              <ProjectCard
                thumb="Certificate 01"
                title="Certificate K3"
                desc="Sertifikat ini digunakan untuk keselamatan kerja."
              />
              <ProjectCard
                thumb="Certificate 02"
                title="International Bussines Competition (MonSonSim) "
                desc="Certificate Ini di dapat dari Perlombaan MonSonSim Yang di adakan Universitas Pakuan Bogor"
              />
              <ProjectCard
                thumb="Certificate 03"
                title="National Bussines Competition"
                desc="Certificate Ini di dapat dari Perlombaan MonSonSim Yang di adakan Universitas Pakuan Bogor  "
              />
            </div>
          </div>
        </section>

        <section className="section" id="kontak" aria-labelledby="kontak-title">
          <div className="container">
            <div className="section-head">
              <h2 id="kontak-title">Kontak</h2>
            </div>

            <div className="grid grid-2">
              <article className="card">
                <h3>Info Kontak</h3>
                <ul className="list">
                  <li>
                    <strong>Email</strong>: felius@gmail.com
                  </li>
                  <li>
                    <strong>WhatsApp</strong>: 087831166585
                  </li>
                  <li>
                    <strong>Alamat</strong>: Ciapus , Kota Batu 
                  </li>
                </ul>
                <div className="callout">
                </div>
              </article>

              <article className="card">
                <h3>Kirim Pesan</h3>
                <form className="form" id="contactForm" noValidate onSubmit={handleSubmit}>
                  <label>
                    Nama
                    <input name="name" type="text" placeholder="Nama kamu" required />
                  </label>
                  <label>
                    Email
                    <input
                      name="email"
                      type="email"
                      placeholder="nama@email.com"
                      required
                    />
                  </label>
                  <label>
                    Pesan
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Tulis pesan singkat..."
                      required
                    />
                  </label>
                  <button className="btn" type="submit">
                    Kirim
                  </button>
                  <p
                    className={`form-note muted form-note--${formNote.variant}`}
                    id="formNote"
                    role="status"
                    aria-live="polite"
                  >
                    {formNote.text}
                  </p>
                </form>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            @ {year} Felius Devin Chandra. Dibuat untuk Praktikum RPL XI.
          </p>
          <a
            href="#beranda"
            className="to-top"
            onClick={(e) => handleNavClick(e, "beranda")}
          >
            Kembali ke atas
          </a>
        </div>
      </footer>
    </>
  );
}

function SkillBar({ label, value }) {
  return (
    <div className="skill">
      <div className="skill-top">
        <span>{label}</span>
        <span className="muted">{value}%</span>
      </div>
      <div
        className="bar"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <span style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function ProjectCard({ thumb, title, tags, desc }) {
  return (
    <article className="card project">
      <div className="project-thumb" aria-hidden="true">
        {thumb}
      </div>
      <div className="project-body">
        <h3>{title}</h3>
        <p className="muted">{tags}</p>
        <p>{desc}</p>
        <div className="link-row">

        </div>
      </div>
    </article>
  );
}
