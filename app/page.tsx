"use client";

import { useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, X,
  Zap, Users, Swords, Flag, Radio, Shield, Globe2, Sparkles
} from "lucide-react";

const chapters = [
  {
    number: "01",
    title: "A familiar divide.",
    copy: "Two colours. Two identities. Two very different visions of the country. REP vs DEM takes a rivalry everyone recognises and gives the community a new arena to tell its story.",
    tag: "THE SETUP",
  },
  {
    number: "02",
    title: "The crowd becomes the story.",
    copy: "This is bigger than watching from the sidelines. The culture is shaped by the people who show up, create, debate, share, and bring others into the conversation.",
    tag: "THE COMMUNITY",
  },
  {
    number: "03",
    title: "Play the moment. Own the narrative.",
    copy: "Every campaign has a story. Every community has a voice. REP vs DEM turns that energy into an ongoing, internet-native face-off—where participation keeps the conversation moving.",
    tag: "THE ARENA",
  },
];

const faqs = [
  ["What is REP vs DEM?", "REP vs DEM is a community-driven project built around the cultural rivalry between the Republican and Democratic sides of American politics. The site is the home for its story, community, and participation."],
  ["Is this an official political organisation?", "No. REP vs DEM is an independent internet-native community concept. It is not affiliated with, endorsed by, or operated by any political party, campaign, or government body."],
  ["Do I have to support a political party to participate?", "No. The concept is about the culture and conversation around the rivalry. You can follow the story, join the community, and decide how you want to participate."],
  ["Where can I find token and market information?", "Market information belongs in the dashboard, not at the centre of the story. Official token details and verified links should always be checked through the project's confirmed channels before taking action."],
  ["How do I get involved?", "Follow the project's official community channels, share the story, and take part in the conversation. Official social and token links will be published here once verified."],
];

function Mark({ side }: { side: "rep" | "dem" }) {
  return <span className={`mark mark-${side}`}>{side === "rep" ? "R" : "D"}</span>;
}

export default function Home() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="announcement">
        <span className="live-dot" /> THE PEOPLE'S ARENA IS OPEN
        <span className="announcement-sep">/</span>
        <span className="announcement-muted">A STORY WRITTEN BY THE CROWD</span>
      </div>

      <header className="site-header">
        <a href="#top" className="brand" aria-label="REP vs DEM home">
          <span className="brand-mark"><b>R</b><i>×</i><b>D</b></span>
          <span className="brand-name">REP<span>vs</span>DEM</span>
        </a>
        <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#story" onClick={closeMenu}>The story</a>
          <a href="#arena" onClick={closeMenu}>The arena</a>
          <a href="#participate" onClick={closeMenu}>Get involved</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
          <a className="nav-cta" href="#participate" onClick={closeMenu}>Enter the arena <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-red" />
        <div className="hero-glow hero-glow-blue" />
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-line" /> AN INTERNET-NATIVE CULTURAL SHOWDOWN</div>
          <h1>ONE NATION.<br /><span className="split-word"><em> TWO SIDES.</em></span><br />ONE <span className="outline-word">ARENA.</span></h1>
          <p className="hero-copy">The rivalry is familiar. The arena is new. REP vs DEM brings the energy, identity, and conversation of the political divide into one community-powered story.</p>
          <div className="hero-actions">
            <a href="#story" className="button button-primary">Discover the story <ArrowRight size={17} /></a>
            <a href="#participate" className="button button-ghost">Find your place <ArrowDown size={16} /></a>
          </div>
          <div className="hero-footnote"><span className="footnote-icon"><Radio size={14} /></span> NOT A CAMPAIGN. NOT A PARTY. A COMMUNITY-POWERED ARENA.</div>
        </div>
        <div className="hero-emblem" aria-hidden="true">
          <div className="emblem-ring ring-one" /><div className="emblem-ring ring-two" />
          <div className="emblem-center"><span className="emblem-r">R</span><span className="emblem-vs">VS</span><span className="emblem-d">D</span></div>
          <div className="emblem-label label-top">EST. BY THE INTERNET</div>
          <div className="emblem-label label-bottom">THE PEOPLE'S ARENA</div>
          <span className="emblem-cross cross-a">+</span><span className="emblem-cross cross-b">+</span>
        </div>
        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span><span className="hero-bottom-line" /><span>01 — 05</span>
        </div>
      </section>

      <section className="ticker" aria-label="Project themes">
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, i) => <div className="ticker-set" key={i}>
            <span>THE STORY</span><i>✳</i><span>THE CULTURE</span><i>✳</i><span>THE COMMUNITY</span><i>✳</i><span>THE ARENA</span><i>✳</i><span>REP VS DEM</span><i>✳</i>
          </div>)}
        </div>
      </section>

      <section className="intro section-pad" id="story">
        <div className="section-kicker"><span>01 / THE BIG IDEA</span><span className="kicker-rule" /></div>
        <div className="intro-layout">
          <div><p className="overline">IT'S NOT JUST RED VS BLUE.</p><h2>A DIVIDE THAT<br />BECAME A <span className="serif-italic">STORY.</span></h2></div>
          <div className="intro-copy"><p>For generations, the Republican and Democratic identities have represented competing ideas, values, and visions. The symbols are instantly recognisable. The debates never stop. The culture keeps evolving.</p><p>REP vs DEM takes that familiar tension and reframes it for the internet: a living arena where community, creativity, and conversation are the main event.</p><a className="text-link" href="#chapters">Read the chapters <ArrowDown size={15} /></a></div>
        </div>
        <div className="versus-panel">
          <div className="side-panel side-rep"><div className="side-top"><span>01 / THE RED CORNER</span><span>REP</span></div><div className="side-symbol"><Mark side="rep" /></div><div className="side-bottom"><strong>REPUBLICAN</strong><span>ONE SIDE OF THE STORY</span></div></div>
          <div className="versus-center"><span>THE</span><b>VS</b><span>IS THE POINT</span></div>
          <div className="side-panel side-dem"><div className="side-top"><span>02 / THE BLUE CORNER</span><span>DEM</span></div><div className="side-symbol"><Mark side="dem" /></div><div className="side-bottom"><strong>DEMOCRAT</strong><span>THE OTHER SIDE OF THE STORY</span></div></div>
        </div>
        <p className="panel-caption">TWO IDENTITIES. ONE SHARED STAGE. THE STORY IS STILL BEING WRITTEN.</p>
      </section>

      <section className="chapters section-pad" id="chapters">
        <div className="section-kicker"><span>02 / THE NARRATIVE</span><span className="kicker-rule" /></div>
        <div className="chapters-heading"><h2>THREE CHAPTERS.<br /><span className="serif-italic">ONE ONGOING STORY.</span></h2><p>REP vs DEM isn't a finished story with a fixed ending. It's a format for the community to keep shaping.</p></div>
        <div className="chapter-layout">
          <div className="chapter-list">
            {chapters.map((chapter, index) => <button key={chapter.number} className={activeChapter === index ? "chapter-tab active" : "chapter-tab"} onClick={() => setActiveChapter(index)}>
              <span className="chapter-number">{chapter.number}</span><span className="chapter-title">{chapter.title}</span><ArrowUpRight size={18} className="chapter-arrow" />
            </button>)}
          </div>
          <div className="chapter-detail">
            <span className="detail-tag">{chapters[activeChapter].tag}</span><span className="detail-number">{chapters[activeChapter].number}</span>
            <h3>{chapters[activeChapter].title}</h3><p>{chapters[activeChapter].copy}</p>
            <div className="detail-progress"><span style={{ width: `${(activeChapter + 1) * 33.333}%` }} /></div>
            <div className="detail-footer"><span>CHAPTER {chapters[activeChapter].number} / 03</span><span>SELECT A CHAPTER TO EXPLORE</span></div>
          </div>
        </div>
      </section>

      <section className="manifesto">
        <div className="manifesto-inner"><span className="manifesto-mark">“</span><p>THE POINT ISN'T TO WATCH<br />THE STORY FROM THE OUTSIDE.<br /><em>IT'S TO BECOME PART OF IT.</em></p><span className="manifesto-credit">— THE REP VS DEM IDEA</span></div>
      </section>

      <section className="arena section-pad" id="arena">
        <div className="section-kicker"><span>03 / WHY THIS ARENA?</span><span className="kicker-rule" /></div>
        <div className="arena-heading"><h2>MORE THAN<br /><span className="serif-italic">A SCOREBOARD.</span></h2><p>Numbers can show activity. They can't explain why people care. The narrative comes first.</p></div>
        <div className="value-grid">
          <article className="value-card"><span className="value-icon"><Users size={22} /></span><span className="value-index">01 / PEOPLE</span><h3>COMMUNITY<br />OVER SPECTACLE.</h3><p>The people who participate give the project its voice. Every post, idea, and conversation adds another layer.</p></article>
          <article className="value-card"><span className="value-icon"><Swords size={22} /></span><span className="value-index">02 / CULTURE</span><h3>RIVALRY WITH<br />A NEW FORMAT.</h3><p>A familiar cultural divide becomes an internet-native experience built for sharing, remixing, and discussion.</p></article>
          <article className="value-card"><span className="value-icon"><Sparkles size={22} /></span><span className="value-index">03 / PARTICIPATION</span><h3>THE STORY<br />KEEPS MOVING.</h3><p>No one person owns the conversation. The community keeps the narrative alive by taking part.</p></article>
        </div>
      </section>

      <section className="participate section-pad" id="participate">
        <div className="participate-bg" />
        <div className="section-kicker"><span>04 / YOUR MOVE</span><span className="kicker-rule" /></div>
        <div className="participate-content"><div><p className="overline">THE ARENA IS NOTHING WITHOUT THE CROWD.</p><h2>DON'T JUST<br /><span className="serif-italic">WATCH.</span><br />TAKE PART.</h2></div><div className="participate-aside"><p>Follow the story. Bring your perspective. Share the culture. Find the community and help shape what REP vs DEM becomes next.</p><div className="join-note"><span className="join-note-icon"><Flag size={18} /></span><div><strong>OFFICIAL COMMUNITY LINKS</strong><span>Verified social and participation links will appear here as they are confirmed.</span></div></div><a className="button button-primary button-disabled" href="#faq" aria-label="See how to get involved">Explore how to join <ArrowRight size={17} /></a><small>Always verify official links before connecting a wallet or making a transaction.</small></div></div>
      </section>

      <section className="faq-section section-pad" id="faq">
        <div className="section-kicker"><span>05 / GOOD TO KNOW</span><span className="kicker-rule" /></div>
        <div className="faq-layout"><div><p className="overline">NO SIDE QUESTS.</p><h2>THE<br /><span className="serif-italic">QUESTIONS.</span></h2><p className="faq-intro">A few things worth knowing before you step into the arena.</p></div>
          <div className="faq-list">{faqs.map(([q, a], index) => <div className={openFaq === index ? "faq-item faq-open" : "faq-item"} key={q}><button onClick={() => setOpenFaq(openFaq === index ? null : index)}><span className="faq-index">0{index + 1}</span><strong>{q}</strong><ChevronDown size={18} /></button>{openFaq === index && <p>{a}</p>}</div>)}</div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top"><a href="#top" className="brand footer-brand"><span className="brand-mark"><b>R</b><i>×</i><b>D</b></span><span className="brand-name">REP<span>vs</span>DEM</span></a><p>TWO SIDES. ONE ARENA.<br />THE STORY IS YOURS TO SHAPE.</p><a href="#top" className="back-top">BACK TO TOP <ArrowUpRight size={15} /></a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} REP VS DEM. ALL RIGHTS RESERVED.</span><span>INDEPENDENT COMMUNITY PROJECT · NOT AFFILIATED WITH ANY POLITICAL PARTY.</span><span>BUILT FOR THE CONVERSATION.</span></div>
        <p className="disclaimer">REP vs DEM is an independent community project and is not affiliated with, endorsed by, or authorised by the Republican Party, Democratic Party, or any political campaign or government entity. Nothing on this website is financial, investment, or political advice. Verify all project links and details independently.</p>
      </footer>
    </main>
  );
}
