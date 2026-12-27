import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Lenis from 'lenis';
import DayScene from './DayScene.jsx';
import { Animal } from './animals.jsx';
import { animals, care, notes, practice, questions, steps } from './content.js';

const links = [['/care', 'Care'], ['/first-visit', 'First visit'], ['/notes', 'Notes']];

function useSmoothScroll() {
  const reduced = useReducedMotion();
  const { pathname } = useLocation();
  useEffect(() => {
    if (reduced) return undefined;
    const lenis = new Lenis({ autoRaf: true });
    window.__lenis = lenis;
    return () => { lenis.destroy(); window.__lenis = undefined; };
  }, [reduced]);
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [pathname]);
}

function usePageTitle(title) {
  useEffect(() => { document.title = title ? `${title} · Nettlewick Vets` : 'Nettlewick Vets'; }, [title]);
}

function Rise({ children, className }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className={className} initial={reduced ? false : { y: 36 }} whileInView={{ y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const close = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  return (
    <header className="header">
      <div className="wrap header-row">
        <Link className="brand" to="/"><img src="/favicon.svg" alt="" width="30" height="30" />Nettlewick</Link>
        <button className="menu" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="nav" className={open ? 'is-open' : ''}>
          {links.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
          <a href={`tel:${practice.tel}`}>{practice.phone}</a>
          <Link className="button" to="/book">Book a visit</Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <p className="footer-phone">Worried right now?<br /><a href={`tel:${practice.tel}`}>{practice.phone}</a></p>
        <address>{practice.address}<br />{practice.hours}<br /><a href={`mailto:${practice.email}`}>{practice.email}</a></address>
        <nav aria-label="Footer">
          {links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
          <Link to="/book">Book a visit</Link>
        </nav>
      </div>
    </footer>
  );
}

function AnimalPicker() {
  const [id, setId] = useState('cat');
  const reduced = useReducedMotion();
  const animal = animals.find((a) => a.id === id);
  return (
    <section className={`picker tone-${id}`}>
      <div className="wrap picker-grid">
        <div>
          <h2>Who are you bringing?</h2>
          <fieldset className="choices">
            <legend className="sr">Choose an animal</legend>
            {animals.map((a) => (
              <label key={a.id}>
                <input type="radio" name="picker" value={a.id} checked={a.id === id} onChange={() => setId(a.id)} />
                <span>{a.label}</span>
              </label>
            ))}
          </fieldset>
        </div>
        <div className="picker-art">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={id} initial={reduced ? false : { y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
              exit={reduced ? undefined : { y: 30, opacity: 0 }} transition={{ duration: 0.22 }}>
              <Animal id={id} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="picker-facts" aria-live="polite">
          <p className="lead">{animal.text}</p>
          <dl>
            <div><dt>Appointment</dt><dd>{animal.length}</dd></div>
            <div><dt>Check-ups</dt><dd>{animal.often}</dd></div>
            <div><dt>Please bring</dt><dd>{animal.bring}</dd></div>
          </dl>
          <Link className="button" to={`/book?animal=${id}`}>Book for a {animal.label.toLowerCase()}</Link>
        </div>
      </div>
    </section>
  );
}

function CareRows({ items }) {
  return (
    <ul className="care-rows">
      {items.map((c) => (
        <li key={c.name}><Rise className="care-row"><h3>{c.name}</h3><p>{c.text}</p><span>{c.time}</span></Rise></li>
      ))}
    </ul>
  );
}

function NoteCards({ items }) {
  return (
    <div className="note-cards">
      {items.map((n) => (
        <Link key={n.slug} to={`/notes/${n.slug}`} className={`note-card tone-${n.animal}`}>
          <Animal id={n.animal} />
          <h3>{n.title}</h3>
          <p>{n.intro}</p>
        </Link>
      ))}
    </div>
  );
}

function Home() {
  usePageTitle();
  return (
    <>
      <DayScene />
      <AnimalPicker />
      <section className="wrap section">
        <div className="section-head"><h2>What we do</h2><Link to="/care">See all care</Link></div>
        <CareRows items={care.slice(0, 5)} />
      </section>
      <section className="wrap section">
        <div className="section-head"><h2>Worth knowing at home</h2><Link to="/notes">Read the notes</Link></div>
        <NoteCards items={notes} />
      </section>
    </>
  );
}

function PageHead({ title, children, animal }) {
  return (
    <div className={`page-head tone-${animal}`}>
      <div className="wrap page-head-row">
        <div><h1>{title}</h1><p className="lead">{children}</p></div>
        <Animal id={animal} />
      </div>
    </div>
  );
}

function Care() {
  usePageTitle('Care');
  return (
    <>
      <PageHead title="Care, from first jab to old age" animal="rabbit">The time beside each one is what we set aside, so nobody is rushed.</PageHead>
      <section className="wrap section"><CareRows items={care} /></section>
    </>
  );
}

function FirstVisit() {
  usePageTitle('First visit');
  return (
    <>
      <PageHead title="Your first visit" animal="dog">Nervous animals are normal here. So are nervous owners.</PageHead>
      <section className="wrap section">
        <ol className="steps">
          {steps.map((s) => <li key={s.title}><Rise><h2>{s.title}</h2><p>{s.text}</p></Rise></li>)}
        </ol>
      </section>
      <section className="wrap section questions">
        <h2>Before you ask</h2>
        <div>{questions.map((item) => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div>
      </section>
    </>
  );
}

function Notes() {
  usePageTitle('Notes');
  return (
    <>
      <PageHead title="Notes for home" animal="bird">Short reading that saves a trip, or tells you when to make one.</PageHead>
      <section className="wrap section"><NoteCards items={notes} /></section>
    </>
  );
}

function Note() {
  const { slug } = useParams();
  const note = notes.find((n) => n.slug === slug);
  usePageTitle(note?.title ?? 'Not found');
  if (!note) return <NotFound />;
  return (
    <article>
      <PageHead title={note.title} animal={note.animal}>{note.intro}</PageHead>
      <div className="wrap section prose">
        {note.body.map(([h, p]) => <section key={h}><h2>{h}</h2><p>{p}</p></section>)}
        <p className="small">This is general information. If you are worried about your own animal, <a href={`tel:${practice.tel}`}>phone a vet</a>.</p>
      </div>
    </article>
  );
}

function Book() {
  usePageTitle('Book a visit');
  const { search } = useLocation();
  const wanted = new URLSearchParams(search).get('animal');
  const [animal, setAnimal] = useState(animals.some((a) => a.id === wanted) ? wanted : 'dog');
  const [done, setDone] = useState(false);
  return (
    <>
      <PageHead title="Book a visit" animal={animal}>For anything urgent, phone {practice.phone} instead.</PageHead>
      <section className="wrap section book">
        <form onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
          <fieldset className="choices">
            <legend>Who is coming?</legend>
            {animals.map((a) => (
              <label key={a.id}>
                <input type="radio" name="animal" value={a.id} checked={a.id === animal} onChange={() => setAnimal(a.id)} />
                <span>{a.label}</span>
              </label>
            ))}
          </fieldset>
          <label>Their name<input name="pet" required autoComplete="off" /></label>
          <label>Your name<input name="owner" required autoComplete="name" /></label>
          <label>Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
          <label>Best time<select name="time"><option>Morning</option><option>Afternoon</option><option>Any time</option></select></label>
          <label className="wide">What is going on?<textarea name="reason" rows="4" /></label>
          <button className="button" type="submit">Request a visit</button>
          <p role="status" className="wide">{done && 'This form is not connected yet, so nothing was sent. Please phone to book.'}</p>
        </form>
        <aside><h2>Find us</h2><p>{practice.address}</p><p>{practice.hours}</p><p><a href={`mailto:${practice.email}`}>{practice.email}</a></p></aside>
      </section>
    </>
  );
}

function NotFound() {
  usePageTitle('Page not found');
  return <PageHead title="This page has wandered off" animal="tortoise">It can’t have gone far. <Link to="/">Go back to the start</Link>.</PageHead>;
}

export default function App() {
  useSmoothScroll();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/care" element={<Care />} />
          <Route path="/first-visit" element={<FirstVisit />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/notes/:slug" element={<Note />} />
          <Route path="/book" element={<Book />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
