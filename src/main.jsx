import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import {
  profile,
  projects as allProjects,
  notes,
  skills,
  experience as allExperience,
  contributions,
} from '../data/content.js';
import { essays } from '../data/essays.js';
import Garden, { useJourney } from './Garden.jsx';
import './style.css';

const chapters = [
  ['home', '首页'],
  ['about', '经历'],
  ['skills', '技术'],
  ['work', '项目作品'],
  ['blog', '博客'],
  ['essays', '随笔'],
];
const projects = allProjects.filter((project) => !project.hidden);
const find = (id) => projects.find((p) => p.id === id);
const experience = allExperience.filter((item) => !item.project || find(item.project));
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const path = {
  arrow: 'M3 12h17m-7-7 7 7-7 7',
  out: 'M5 19 19 5M6 5h13v13',
  down: 'M12 3v17m-7-7 7 7 7-7',
  pause: 'M8 5v14m8-14v14',
  play: 'M6 4v16l14-8Z',
  menu: 'M2 8h20M2 16h20',
  close: 'm5 5 14 14M5 19 19 5',
  copy: 'M8 8h13v13H8zM4 16H3V3h13v1',
  expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
};
function Icon({ name = 'out' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`icon-${name}`}>
      <path d={path[name]} />
    </svg>
  );
}
function Link({ url, children }) {
  return (
    <a className="line-link" href={url} target="_blank" rel="noreferrer">
      {children}
      <Icon />
    </a>
  );
}
function Navigation({ current, still, toggle, show }) {
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    if (!menu) return;
    const close = (e) => {
      if (e.key === 'Escape' || !e.target.closest('header')) setMenu(false);
    };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', close);
    return () => {
      document.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', close);
    };
  }, [menu]);
  return (
    <>
      <header className={menu ? 'opened' : ''}>
        <button
          className="menu"
          aria-label={menu ? '关闭导航' : '打开导航'}
          aria-expanded={menu}
          aria-controls="nav"
          onClick={() => setMenu(!menu)}
        >
          <Icon name={menu ? 'close' : 'menu'} />
          {chapters[current][1]}
        </button>
        <nav id="nav" aria-label="章节">
          {chapters.map(([id, title], i) => (
            <a
              key={id}
              aria-current={i === current ? 'location' : undefined}
              onClick={() => setMenu(false)}
              href={`#${id}`}
            >
              {title}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button
            className="pause-btn"
            aria-label={still ? '开启动效' : '暂停动效'}
            title={still ? '开启动效' : '暂停动效'}
            onClick={toggle}
          >
            <Icon name={still ? 'play' : 'pause'} />
          </button>
          <button
            className="contact"
            onClick={() => {
              setMenu(false);
              show({ contact: true });
            }}
          >
            联系我 <Icon />
          </button>
        </div>
      </header>
      <footer>
        <a className="scroll" href={'#' + chapters[(current + 1) % 6][0]}>
          <i className="mouse" />
          {current === 5 ? '回到开头' : '向下探索'}
        </a>
        <div className="progress" aria-label="阅读进度">
          <span>0{current + 1}</span>
          <div className="rail">
            {chapters.map(([id, title], i) => (
              <a
                key={id}
                title={title}
                aria-label={`跳至${title}`}
                href={'#' + id}
                aria-current={current === i ? 'step' : undefined}
              >
                <i />
              </a>
            ))}
          </div>
          <span>06</span>
        </div>
      </footer>
    </>
  );
}
function Home() {
  return (
    <div className="intro">
      <h1 aria-label="天生我材必有用">
        {'天生我材必有用'.split('').map((char, i) => (
          <span key={char} aria-hidden="true" style={{ '--i': i }}>
            <img draggable="false" alt="" src={`assets/garden/ink${i}.webp`} />
          </span>
        ))}
        <i className="spark" />
        <i className="spark second" />
        <i className="spark third" />
      </h1>
      <p className="hello">
        你好，我是 <strong>{profile.name}</strong>。
      </p>
      <p className="intro-line">{profile.intro}</p>
      <div className="ctas">
        <a className="primary" href="#work">
          查看作品 <Icon name="arrow" />
        </a>
        <a className="line-link" href="#about">
          我的经历 <Icon name="down" />
        </a>
      </div>
    </div>
  );
}
function About({ show }) {
  return (
    <div className="log">
      <h2>比赛与开源</h2>
      <div className="events">
        {experience.map((item) => (
          <button key={item.title} onClick={() => show(item.project ? find(item.project) : item)}>
            <time>{item.year}</time>
            <b>{item.title}</b>
            <small>{item.detail}</small>
            <Icon name="arrow" />
          </button>
        ))}
      </div>
      <h3>开源贡献</h3>
      <div className="contributions">
        {contributions.map((p) => (
          <a key={p.num} href={p.url} target="_blank" rel="noreferrer">
            <div>
              <b>{p.title}</b>
              <small>{p.detail}</small>
            </div>
            <span>#{p.num} 已合入</span>
            <Icon />
          </a>
        ))}
      </div>
    </div>
  );
}
function Related({ list, show }) {
  const related = list.map(find).filter(Boolean);
  if (!related.length) return null;
  return (
    <div className="related">
      {related.map((project) => (
        <button key={project.id} className="line-link" onClick={() => show(project)}>
          {project.title}
          <Icon name="arrow" />
        </button>
      ))}
    </div>
  );
}
function Lab({ show }) {
  const [selected, select] = useState(0),
    group = skills[selected];
  return (
    <div className="lab">
      <h2>技术栈</h2>
      <div className="tab-row" role="group" aria-label="选择技术方向">
        {skills.map(({ name }, i) => (
          <button key={name} aria-pressed={i === selected} onClick={() => select(i)}>
            {name}
          </button>
        ))}
      </div>
      <div key={selected} className="lab-note" aria-live="polite">
        <p className="tools">
          {group.tools.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </p>
        <p className="body-text">{group.text}</p>
        <Related list={group.projects} show={show} />
      </div>
    </div>
  );
}
function Gallery({ show }) {
  const [active, setActive] = useState(0),
    p = projects[active];
  function shift(step) {
    setActive((active + step + projects.length) % projects.length);
  }
  const touch = useRef(null);
  return (
    <div className="gallery">
      <div className="gallery-top">
        <h2>精选作品</h2>
        <div className="picker">
          <button aria-label="上一个作品" onClick={() => shift(-1)}>
            <Icon name="arrow" />
          </button>
          <span>
            {active + 1} / {projects.length}
          </span>
          <button aria-label="下一个作品" onClick={() => shift(1)}>
            <Icon name="arrow" />
          </button>
        </div>
      </div>
      <div
        className="exhibit"
        key={p.id}
        aria-live="polite"
        onTouchStart={(e) => (touch.current = e.touches[0])}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touch.current.clientX,
            dy = e.changedTouches[0].clientY - touch.current.clientY;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.6) shift(dx > 0 ? -1 : 1);
        }}
      >
        <button className={'frame ' + p.id} aria-label={`查看${p.title}详情`} onClick={() => show(p)}>
          {p.cover ? (
            <img loading="lazy" src={'assets/poster/' + p.cover} alt={p.title} />
          ) : (
            <ProjectPrint id={p.id} />
          )}
          <span>
            <Icon name={p.video ? 'play' : 'expand'} />
          </span>
        </button>
        <div>
          <h3>{p.title}</h3>
          <p className="subtitle">{p.subtitle}</p>
          <p className="body-text">{p.desc}</p>
          <button className="line-link" onClick={() => show(p)}>
            项目详情 <Icon name="arrow" />
          </button>
          {p.promo && (
            <button className="line-link promo" onClick={() => show(p.promo)}>
              宣传片《象形运动》 <Icon name="play" />
            </button>
          )}
        </div>
      </div>
      <div className="exhibit-index">
        {projects.map((p, i) => (
          <button key={p.id} onClick={() => setActive(i)} aria-pressed={active === i}>
            {p.id === 'signbridge' ? 'SignBridge' : p.title}
          </button>
        ))}
      </div>
    </div>
  );
}
function ProjectPrint({ id }) {
  return id === 'mclottery' ? (
    <div className="mcd-print">
      <img src="assets/poster/mcd-challenge-banner.webp" alt="麦当劳程序员创意开发大赛主视觉" />
      <strong>McLottery<br />Alchemist</strong>
    </div>
  ) : id === 'mycoder' ? (
    <div className="terminal">
      <span>~/mycoder</span>
      <br />$ plan
      <br />↳ search
      <br />↳ edit
      <br />↳ test
      <br />
      <span>✓ diff ready</span>
    </div>
  ) : (
    <div className="mall-art">
      <svg viewBox="0 0 200 160">
        <path d="m20 55 80-40 80 40-80 40Zm0 25 80 40 80-40M20 105l80 40 80-40M60 35l80 40m0-40L60 75" />
      </svg>
      NovaMall
    </div>
  );
}
function Posts({ items, show }) {
  return (
    <div className="posts">
      {items.map((n) => (
        <button key={n.title} onClick={() => show(n)}>
          <small>{n.tag || n.date}</small>
          <span>{n.title}</span>
          <Icon name="arrow" />
        </button>
      ))}
    </div>
  );
}
function Blog({ show }) {
  return (
    <div className="notebook">
      <h2>开发笔记</h2>
      <p className="summary">在 CSDN 和小红书写了 60 多篇技术笔记，累计阅读 4.2 万次。</p>
      <Posts items={notes} show={show} />
    </div>
  );
}
function Letters({ show }) {
  return (
    <div className="letters">
      <h2>个人随笔</h2>
      {essays.length ? (
        <Posts items={essays} show={show} />
      ) : (
        <p className="empty">第一篇随笔，还在酝酿中。</p>
      )}
      <div className="ctas">
        <button className="primary" onClick={() => show({ contact: true })}>
          写信给我 <Icon />
        </button>
        <a className="line-link" href="#home">
          回到开头 ↑
        </a>
      </div>
    </div>
  );
}
function Contact() {
  const [label, setLabel] = useState('复制邮箱');
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setLabel('已复制');
    } catch {
      setLabel('请长按邮箱复制');
    }
  }
  return (
    <>
      <h2>联系我</h2>
      <p>{profile.status}</p>
      <div className="email">
        <a href={'mailto:' + profile.email}>{profile.email}</a>
        <button className="line-link" onClick={copy}>
          <Icon name="copy" />
          {label}
        </button>
      </div>
      <Link url={profile.github}>GitHub · Bryce-border</Link>
    </>
  );
}
function Reader({ item, show, close, autoplay }) {
  const ref = useRef(null),
    [zoom, setZoom] = useState(false);
  useLayoutEffect(() => {
    const d = ref.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      className={item.contact ? 'contact-sheet' : ''}
      aria-label={item.title || '联系我'}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <article>
        <button className="dismiss" aria-label="关闭" onClick={close}>
          <Icon name="close" />
        </button>
        {item.contact ? (
          <Contact />
        ) : (
          <>
            {item.video ? (
              <video
                aria-label={item.title}
                autoPlay={autoplay}
                playsInline
                controls
                src={'assets/video/' + item.video}
                poster={'assets/poster/' + item.cover}
              />
            ) : (
              item.cover && (
                <button
                  className={'photo' + (zoom ? ' zoom' : '')}
                  onClick={() => setZoom(!zoom)}
                  aria-label={zoom ? '收起照片' : '放大照片'}
                >
                  <img src={'assets/poster/' + item.cover} alt={item.coverAlt ?? item.title} />
                  <Icon name="expand" />
                </button>
              )
            )}
            <div className="reading">
              <small>{item.subtitle || item.tag || item.date || item.year}</small>
              <h2>{item.title}</h2>
              {item.promo && (
                <button className="line-link promo" onClick={() => show(item.promo)}>
                  <Icon name="play" />
                  播放 COOKer 宣传片《象形运动》
                </button>
              )}
              {item.links && (
                <div className="related">
                  {item.links.map(([title, url]) => (
                    <Link key={url} url={url}>
                      {title}
                    </Link>
                  ))}
                </div>
              )}
              {item.proof && (
                <figure className="proof">
                  <img src={'assets/poster/' + item.proof} alt="麦当劳程序员创意开发大赛获奖通知，邮箱授权链接已模糊处理" />
                  <figcaption>赛事获奖通知，邮箱授权链接已模糊处理。</figcaption>
                </figure>
              )}
              {(item.story || item.body)?.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {item.projects && <Related list={item.projects} show={show} />}
            </div>
          </>
        )}
      </article>
    </dialog>
  );
}
const pages = [Home, About, Lab, Gallery, Blog, Letters];
function App() {
  const root = useRef(null),
    progress = useRef(0);
  const [still, pause] = useState(motion.matches),
    [current, setCurrent] = useState(0),
    [history, setHistory] = useState([]);
  const item = history.at(-1);
  const [returning, setReturning] = useState(false);
  const show = (next) => {
    setReturning(false);
    setHistory((stack) => [...stack, next]);
  };
  const back = () => {
    setReturning(true);
    setHistory((stack) => stack.slice(0, -1));
  };
  useJourney(root, progress, still, setCurrent);
  useEffect(() => {
    const sync = (e) => pause(e.matches);
    motion.addEventListener('change', sync);
    return () => motion.removeEventListener('change', sync);
  }, []);
  return (
    <div className={'book' + (still ? ' still' : '')} data-current={current} ref={root}>
      <Garden {...{ progress, still, current }} reading={!!item} />
      <Navigation {...{ current, still, show }} toggle={() => pause(!still)} />
      <main>
        {pages.map((Page, i) => (
          <section key={chapters[i][0]} id={chapters[i][0]} className="page" aria-label={chapters[i][1]}>
            <div className="sheet">
              <Page show={show} />
            </div>
          </section>
        ))}
      </main>
      {item && (
        <Reader key={item.title || 'contact'} item={item} show={show} autoplay={!returning} close={back} />
      )}
    </div>
  );
}
createRoot(document.getElementById('root')).render(<App />);
