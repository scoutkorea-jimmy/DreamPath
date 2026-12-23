// Home.jsx
function Home({ go, lang, c }) {
  const isKo = lang === 'ko';
  const t = { hero: c.hero[lang], how: c.how[lang], programs: c.programs_section[lang], cta: c.cta_banner[lang] };
  const progHidden = !!(((c && c.programs_gate) || {}).hidden);   // 프로그램 비공개 스위치
  const intakeClosed = !!(((c && c.apply_gate) || {}).closed);    // 신규 모집 없음 스위치
  const hb = window.useHeroBg(c.hero);
  // Programs teaser shows 4 RANDOM programs each load (so the homepage feels
  // fresh and every track gets exposure), followed by a "view all" card that
  // routes to the full Programs page. Reshuffles only when the program set
  // changes (e.g. content load default→remote), not on every re-render/lang
  // toggle — keyed on the list reference. Math.random is fine client-side.
  const teaser = React.useMemo(() => {
    const arr = [...(c.programs || [])];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.slice(0, 4);
  }, [c.programs]);
  return (
    <div>
      {/* HERO */}
      <section className={('hero ' + hb.cls).trim()} style={hb.style} data-screen-label="Hero" aria-labelledby="hero-title">
        <div className="hero-dots" aria-hidden="true">
          {/* Hero accent stars (brand sparkle motif). Color cycles three brand
              tones via CSS .d1–.d4 classes — stored `c.hero.dots[i].color` is
              kept in schema for back-compat but no longer drives the visual
              so the page always renders in-palette. */}
          {c.hero.dots.map((_d, i) => (
            <span key={i} className={'d d' + (i+1)} />
          ))}
        </div>
        <div className="hero-inner">
          <p className="hero-kicker">{t.hero.kicker}</p>
          <h1 id="hero-title" className={'hero-title' + (isKo ? '' : ' en')}>
            {t.hero.title_l1}<br />{t.hero.title_l2}
          </h1>
          <p className="hero-sub">{t.hero.sub}</p>
          {/* 프로그램이 내려가 있으면 "프로그램 둘러보기" 는 안내 화면으로만
              이어진다. 그 버튼을 감추고 소개 버튼을 주 버튼으로 올린다.
              (c.programs_gate.hidden — 다시 공개하면 원래대로 돌아온다) */}
          <div className="hero-ctas">
            {!progHidden && (
              <button className="btn btn-lg btn-white" onClick={() => go('programs')} type="button">
                {t.hero.cta1} <i data-lucide={c.icons.cta_arrow} width="18" height="18" strokeWidth="2" aria-hidden="true"></i>
              </button>
            )}
            <button className={'btn btn-lg ' + (progHidden ? 'btn-white' : 'btn-outline')} onClick={() => go('about')} type="button">
              {t.hero.cta2}
            </button>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section" data-screen-label="How it works" aria-labelledby="how-title">
        <div className="container">
          <p className="sec-kicker">{t.how.kicker}</p>
          <h2 id="how-title" className={'sec-title' + (isKo ? '' : ' en')}>{t.how.title}</h2>
          <ol className="steps" style={{listStyle:'none',padding:0,margin:0}}>
            {c.how.steps.map((s, i) => (
              <li key={i} className="step">
                <div className="step-icon" aria-hidden="true">
                  <i data-lucide={s.icon} width="28" height="28" strokeWidth="1.75"></i>
                </div>
                <div className="step-n">{s.n}</div>
                <h3 className="step-t">{isKo ? s.t_ko : s.t_en}</h3>
                <p className="step-d">{isKo ? s.d_ko : s.d_en}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PARTNER STRIP — quiet trust band between "How" and "Programs".
          Each chip links to /partners. Logo image when available; stylized
          name fallback otherwise so the band stays present even before the
          operator uploads logos. */}
      {Array.isArray(c.partners) && c.partners.length > 0 && (
        <section className="partner-strip" aria-label={isKo ? '파트너' : 'Partners'}>
          <div className="container">
            <div className="partner-strip-kicker">{isKo ? '신뢰받는 파트너 네트워크' : 'TRUSTED PARTNER NETWORK'}</div>
            <div className="partner-strip-row">
              {c.partners.map((p, i) => {
                const inner = (
                  <>
                    {p.logo
                      ? <img src={p.logo} alt={p.name} loading="lazy" />
                      : <span className="partner-chip-text" style={{'--c': p.color || 'var(--scouting-purple)'}}>{p.name}</span>}
                    <span className="partner-chip-name">{p.name}</span>
                  </>
                );
                // With a website URL, the logo links out to the partner's site
                // in a new tab; otherwise it routes to the internal /partners page.
                return p.url
                  ? <a key={i} className="partner-chip" href={p.url} target="_blank" rel="noopener noreferrer"
                       title={p.full || p.name} aria-label={p.name}>{inner}</a>
                  : <button key={i} type="button" className="partner-chip" onClick={() => go('partners')}
                       title={p.full || p.name} aria-label={(isKo ? p.role_ko : p.role_en) || p.name}>{inner}</button>;
              })}
            </div>
          </div>
        </section>
      )}

      {/* PROGRAMS TEASER */}
      {/* 프로그램 공개 중단 시 티저 섹션을 통째로 뺀다 — 빈 그리드만 남으면
          "고장난 화면"으로 보인다 (c.programs_gate.hidden) */}
      {!((c && c.programs_gate) || {}).hidden && (
      <section className="section" style={{background:'var(--bg-muted)'}} data-screen-label="Programs teaser" aria-labelledby="programs-title">
        <div className="container">
          <p className="sec-kicker">{t.programs.kicker}</p>
          <h2 id="programs-title" className={'sec-title' + (isKo ? '' : ' en')}>{t.programs.title}</h2>
          <p className="sec-sub">{t.programs.sub}</p>
          <div className="prog-grid">
            {teaser.map(p => (
              <ProgramCard key={p.id} p={p} lang={lang} go={go} c={c} />
            ))}
            <ProgramMoreCard go={go} count={(c.programs || []).length} />
          </div>
        </div>
      </section>
      )}

      {/* CTA BANNER */}
      <section className="section-tight" aria-labelledby="cta-title">
        <div className="cta-banner">
          <div>
            <h2 id="cta-title">{t.cta.title}</h2>
            <p>{t.cta.sub}</p>
          </div>
          <div className="btn-wrap">
            {/* 신규 모집이 없을 때 이 버튼을 /apply 로 보내면 "모집 없음" 안내로
                끝난다. 실제로 답을 받을 수 있는 문의로 보낸다(재개 시 원복). */}
            <button className="btn btn-lg btn-white" onClick={() => go(intakeClosed ? 'contact' : 'apply')} type="button">
              {intakeClosed ? (isKo ? '문의하기' : 'Talk to us') : t.cta.cta} <i data-lucide={c.icons.cta_arrow} width="18" height="18" strokeWidth="2" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ProgramCard({ p, lang, go, c }) {
  const isKo = lang === 'ko';
  return (
    <article className="prog" onClick={() => go('program', p.id)}
      role="link" tabIndex="0"
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go('program', p.id); } }}
      aria-label={(isKo ? p.title_ko : p.title_en) + ' — ' + p.kicker}>
      <div className="prog-media" style={{'--c1': p.color, '--c2': shade(p.color, -20), '--accent': p.accent}} aria-hidden="true">
        <i data-lucide={p.icon} width="44" height="44" strokeWidth="1.5" className="prog-icon"></i>
        <div className="prog-chips">
          {p.meta.map((m, i) => <span key={i} className="pc">{m}</span>)}
        </div>
      </div>
      <p className="prog-kicker">{p.kicker}</p>
      <h3 className={'prog-title' + (isKo ? '' : ' en')}>{isKo ? p.title_ko : p.title_en}</h3>
      <p className="prog-sub">{isKo ? p.sub_ko : p.sub_en}</p>
      <div className="prog-arrow" aria-hidden="true">
        <i data-lucide={c.icons.card_arrow} width="20" height="20" strokeWidth="1.75"></i>
      </div>
    </article>
  );
}

// "See all programs" card that fills the last slot of the teaser grid and
// routes to the full Programs page. Public site is English-only.
function ProgramMoreCard({ go, count }) {
  return (
    <button type="button" className="prog prog-more" onClick={() => go('programs')}
      aria-label={'View all ' + (count || '') + ' programs'}>
      <div className="prog-more-text">
        <p className="prog-kicker">ALL PROGRAMS</p>
        <h3 className="prog-title en">{count ? ('Explore all ' + count + ' micro-degrees') : 'Explore all programs'}</h3>
        <p className="prog-sub">See the full curriculum, faculty, and how to apply for every track.</p>
      </div>
      <span className="prog-more-cta">View all programs
        <i data-lucide="arrow-right" width="20" height="20" strokeWidth="2" aria-hidden="true"></i>
      </span>
    </button>
  );
}

function shade(hex, percent) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, ((n >> 16) & 0xff) + percent));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 0xff) + percent));
  const b = Math.max(0, Math.min(255, (n & 0xff) + percent));
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}

window.Home = Home;
window.ProgramCard = ProgramCard;

// Public company pages use the same content snapshot as the legacy program.
window.companyContact = c => {
  const address = String(c.company.email || '').trim();
  return /^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(address)
    ? address : window.DreamPathContent.DEFAULT.company.email;
};
function companyUrl(value) {
  try {
    const url = new URL(value, location.origin);
    if (value && (url.protocol === 'https:' || url.origin === location.origin) && !url.username && !url.password) return url.href;
  } catch {}
  return '';
}
function CompanyPage({c, lang, go, view}) {
  const ko = lang === 'ko';
  const data = c.company;
  const copy = data[lang];
  const email = window.companyContact(c);
  const service = companyUrl(data.trial);
  const destination = service ? new URL(service) : null;
  if (['koreadreampath.com','jimmypark.net'].includes(destination?.hostname) && /^\/setukor\/?$/.test(destination.pathname)) {
    destination.searchParams.set('lang',lang);
  }
  const trial = destination?.href;
  const Preview = trial ? 'a' : 'div';
  const home = view === 'home';
  const pilot = view === 'pilot';
  const media = (key, alt='') => companyUrl(data[key]) && <img src={companyUrl(data[key])} alt={alt} loading={key === 'illustration' ? 'eager' : 'lazy'} />;
  const contact = <a className="kdp-mail" href={'mailto:' + email}>{email}</a>;
  const overview = <div className="kdp-split container">
    <Preview className="kdp-devices" href={trial} aria-label={trial ? copy.openService : undefined}>
      <div className="kdp-tablet">{media(ko?'tabletKo':'tabletEn',ko?'태블릿에서 예문 듣기':'Listen to an example on a tablet')}</div>
      <div className="kdp-mobile">{media(ko?'koreanScreen':'englishScreen',ko?'모바일에서 발음 확인하기':'Review the lesson on mobile')}</div>
    </Preview>
    <div>
      <p className="sec-kicker">SetuKOR</p>
      <h2>{home ? copy.pilot : copy.lesson}</h2>
      {home ? <>
        <p>{copy.terms}</p><ol><li>{copy.setup}</li><li>{copy.report}</li></ol>
        <button className="btn btn-primary" onClick={()=>go('pilot')}>{data.accepting ? copy.apply : copy.partner} →</button>
        {contact}
      </> : <>
        <p>{copy.lessonText}</p>
        {trial && <a className="btn btn-primary" href={trial}>{copy.tryLink} ↗</a>}
      </>}
    </div>
  </div>;
  if (pilot) return <div className="kdp kdp-application container">
    <div>
      <p className="sec-kicker">SetuKOR · {copy.partner}</p>
      <h1>{copy.pilot}</h1>
      <p>{copy.terms}</p><ol><li>{copy.setup}</li><li>{copy.report}</li></ol>
      {contact}
      <button className="btn btn-secondary" onClick={()=>go('setukor')}>{copy.setuLink}</button>
    </div>
    {data.accepting ? <window.InquiryForm lang={lang} c={c} pilot /> : <p role="status">{copy.closed}</p>}
  </div>;
  return <div className="kdp">
    <section className="kdp-hero"><div className="container kdp-split">
      <div>
        <p className="sec-kicker">{home ? 'KoreaDreamPath' : 'SetuKOR'}</p>
        <h1>{home ? <>{copy.title}<br/><span>{copy.accent}</span></> : copy.setuTitle}</h1>
        <p>{home ? copy.intro : copy.setuText}</p>
        <div className="kdp-actions">
          {home ? <a className="btn btn-white" href="#kdp-work">{copy.browse} ↓</a> :
            trial && <a className="btn btn-white" href={trial}>{copy.tryLink} ↗</a>}
          <button className="btn btn-outline" onClick={()=>go('pilot')}>{copy.partner} →</button>
        </div>
      </div>
      {media(home?'illustration':'setuArt')}
    </div></section>
    {!home && overview}
    <section id="kdp-work" className="container kdp-work">
      <p className="sec-kicker">{home?'Programs':copy.partner}</p>
      <h2>{home ? copy.programs : copy.pilot}</h2>
      {!home && <p>{copy.terms}</p>}
      <div className="kdp-grid">
        {['dream','setu'].map((key,i)=>{
          const org = i ? 'center' : 'university';
          const pdf = companyUrl(data[org]);
          return <article key={key}>
            {home && media(key+'Art')}
            <h3>{home ? (i ? 'SetuKOR':'Dream Path') : copy[org]}</h3>
            {home && <strong>{copy[key+'Title']}</strong>}
            <p>{copy[home ? key+'Text' : i?'centerText':'campusText']}</p>
            {home ? <div className="kdp-actions">
              <button className="btn btn-secondary" onClick={()=>go(i?'setukor':'dream')}>{copy[key+'Link']} →</button>
              {i===1 && trial && <a className="btn btn-primary" href={trial}>{copy.openService} ↗</a>}
            </div> :
              pdf && <a className="btn btn-secondary" href={pdf} download>{ko?'소개서 내려받기 (PDF)':'Brochure in Korean (PDF)'} ↓</a>}
          </article>;
        })}
      </div>
    </section>
    {home ? <section className="kdp-band">{overview}</section> :
      <div className="kdp-band"><div className="container kdp-work">
        <p>{copy.setup} {copy.report}</p>
        {data.accepting ? <button className="btn btn-primary" onClick={()=>go('pilot')}>{copy.apply} →</button> : <p>{copy.closed}</p>}
        {contact}
      </div></div>}
  </div>;
}
window.CompanyPage = CompanyPage;

// Keep the selected example and scroll position when changing language.
window.CompanyStory = function CompanyStory({c, lang, go, view}) {
  const host = React.useRef(null);
  const state = React.useRef({});
  React.useLayoutEffect(() => {
    const el = host.current;
    const old = state.current;
    const stay = old.view === view && view === 'home';
    const position = old.y || 0;
    old.view = view;
    const dispose = window.mountCompanyStory(el,{c,lang,go,view},old);
    if (stay) {
      const restore = () => window.scrollTo({top:position,behavior:'instant'});
      restore();
      el.shadowRoot.querySelector('link').addEventListener('load',restore,{once:true});
    }
    return () => {
      old.y = window.scrollY;
      dispose();
    };
  }, [view,lang,c]);
  return <div ref={host} lang={lang} className="company-story"/>;
};
