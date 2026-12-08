import { useEffect, useRef, useState } from "react";

type IconName =
  | "arrow-left"
  | "arrow-right"
  | "close"
  | "expand"
  | "heart"
  | "menu"
  | "music"
  | "pause"
  | "play"
  | "volume";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    "arrow-left": (
      <>
        <path d="m15 18-6-6 6-6" />
      </>
    ),
    "arrow-right": (
      <>
        <path d="m9 18 6-6-6-6" />
      </>
    ),
    close: (
      <>
        <path d="M18 6 6 18M6 6l12 12" />
      </>
    ),
    expand: (
      <>
        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
      </>
    ),
    heart: (
      <>
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    music: (
      <>
        <path d="M9 18V5l11-2v13M9 9l11-2" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="17" cy="16" r="3" />
      </>
    ),
    pause: (
      <>
        <path d="M9 5v14M15 5v14" />
      </>
    ),
    play: (
      <>
        <path d="m8 5 11 7-11 7Z" />
      </>
    ),
    volume: (
      <>
        <path d="M11 5 6 9H2v6h4l5 4ZM15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" />
      </>
    ),
  };
  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
        {paths[name]}
      </g>
    </svg>
  );
}

function TulipRain({ welcome = false }: { welcome?: boolean }) {
  return (
    <div className={`tulip-rain ${welcome ? "welcome-tulips" : ""}`} aria-hidden="true">
      {Array.from({ length: welcome ? 9 : 16 }, (_, i) => (
        <span
          className={i % 3 === 0 ? "blue-tulip" : i % 3 === 1 ? "pink-tulip" : "cream-tulip"}
          key={i}
          style={
            {
              "--delay": `${i * -2.35}s`,
              "--duration": `${13 + (i % 6) * 2}s`,
              "--left": `${(i * 17 + 4) % 100}%`,
              "--size": `${22 + (i % 4) * 5}px`,
            } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 36 58">
            <path
              className="tulip-stem"
              d="M18 29c1 11 0 18-1 29M18 43c-7-1-10-5-12-10 7 0 11 3 12 10ZM18 48c6-1 10-5 12-10-7 0-10 4-12 10Z"
            />
            <path
              className="tulip-bloom"
              d="M18 30C8 30 3 22 5 10c5 2 8 5 10 9C14 11 16 6 18 2c3 4 5 9 4 17 2-4 5-7 10-9 2 12-4 20-14 20Z"
            />
            <path className="tulip-shine" d="M18 5c1 6 1 13 0 22" />
          </svg>
        </span>
      ))}
    </div>
  );
}

const photo = (name: string) => `${import.meta.env.BASE_URL}photos/${name}.jpg`;

const MUSIC_SRC = `${import.meta.env.BASE_URL}audio/you-and-me.mp3`;
const MUSIC_START = 30; // seconds into the song where playback begins

const memories = [
  {
    src: photo("mountain-viewpoint"),
    caption: "Above the clouds, right beside you.",
    note: "You leaned on my shoulder and suddenly the view was only the second-best thing up there.",
  },
  {
    src: photo("flower-park"),
    caption: "A garden full of flowers, and I only looked at you.",
    note: "A mountain wrapped in clouds behind us, and still my favorite sight was standing next to me.",
  },
  {
    src: photo("finger-heart-hills"),
    caption: "Your little finger heart.",
    note: "That scrunched-up smile gets me every single time.",
  },
  {
    src: photo("her-green-hills"),
    caption: "You, outshining the whole view.",
    note: "Blue skies, rolling green hills, and the prettiest smile in the frame.",
  },
  {
    src: photo("view-deck"),
    caption: "On top of the world with you.",
    note: "Cloudy skies never stood a chance against a day like this one.",
  },
  {
    src: photo("cheek-kiss"),
    caption: "One stolen kiss.",
    note: "I couldn't help it then, and honestly, I never will.",
  },
  {
    src: photo("ridge-selfie"),
    caption: "My wink, your smile.",
    note: "Proof that you are the photogenic one in this relationship.",
  },
  {
    src: photo("garden-path-selfie"),
    caption: "An afternoon walk with my favorite person.",
    note: "Nowhere special to be, and somehow that made it perfect.",
  },
  {
    src: photo("her-wink"),
    caption: "That mischievous little wink.",
    note: "The face you make right before you make me laugh.",
  },
  {
    src: photo("her-chin-rest"),
    caption: "The face I would do anything for.",
    note: "One look like this and I have already said yes.",
  },
  {
    src: photo("night-kiss"),
    caption: "A kiss to end the day.",
    note: "Thumbs up from me: best day, best girl.",
  },
  {
    src: photo("hut-pose"),
    caption: "You pose, I approve.",
    note: "A quiet little hut, a mountain view, and you being effortlessly cute.",
  },
  {
    src: photo("hut-thumbs-up"),
    caption: "Our official review: two thumbs up.",
    note: "Being with you comes highly recommended.",
  },
  {
    src: photo("fan-day-one"),
    caption: "Matching shirts, matching hearts.",
    note: "A hot day, one paper fan, and zero complaints as long as you were next to me.",
  },
  {
    src: photo("fan-day-two"),
    caption: "Striking a pose together.",
    note: "Even in a crowd, it always feels like it is just the two of us.",
  },
  {
    src: photo("flower-in-hair"),
    caption: "A flower for my flower.",
    note: "It suits you, but you were already the prettiest thing in the garden.",
  },
];

const memoryCount = String(memories.length).padStart(2, "0");

const letterParagraphs = [
  "Hiiiii loveeee, HAPPIEST birthday, my loveeee! It’s me, Marlon, imong uyab ang luckiest guy in the world because uyab tika hehe. Gusto lang nako ipafeel nimo kung unsa ka ka special og important sa akong kinabuhi.",
  "First of all love kay I want to thank God for your existence, for creating someone as wonderful, kind, genuine, cute and pretty as you, ug sa adlaw nga naila tika love. Every single day since niabot ka sa akoang life kay nay meaning love and again you really change my perspective love kay abi nako lonely nako all my life. I am so grateful and thankful to have you in my life, love. Bisan unsa pa ang mahitabo, ikaw gyud ang cute and pretty nga blessing nga nadawat nako gikan sa Ginoo.",
  "Even though sige kog overthink love and sometimes akong utok kay nay mga worries kay wala ka gikapoy sa akoa. Pero you showed endless patience, gentleness, and understanding, og grabe kaayo ko ka grateful and thankful ana love. Dili sayon sabton ang tawo nga sige ug overthink, pero gipafeel nimo nako nga safe ko ug dili ko nag-inusara and sorry love if sometimes naa koy ma-ask na mga questions na random. Pero thank you jud kayo for always reassuring me and calming my heart every single time love.",
  "Love, thank you so much for giving me kisses and hugs mao jud na akong pinaka favorite part every day kay kiss najud na tas hug pajud. And I am sorry love if gakiss ko in public sometimes, dili lang gyud nako mapugngan akong kaugalingon kay I want to kiss you jud every time love and every time we kiss jud love kay gusto nasad ko mokiss kay ganahan man kaayo ko love.",
  "Remember this love, na YOU ARE MY EVERYTHING, LOVE! You are the light in my darkness, my happiness in loneliness, akong kalinaw sa mga panahon nga gubot akong hunahuna, ug akong kusog kung kapoy na kaayo ko. Ikaw akong kalipay, akong pahulay, og IKAw AKONG TANAN love. No matter what happens, I will always be right here beside you na magcheer sa imoha, magsupport sa imong mga dreams, and loving you with everything I have love.",
  "My greatest wish and prayer for you on your birthday love is that you continue to be the person nga ako naila, the \"child or daughter of God.\" Remain faithful to Him love and keep your heart rooted in His grace and love kay kabalo ko nga Siya ang mag-guide nimo sa tanan. I pray for your constant safety wherever you go, a long, peaceful, and healthy life, ug apil sa akong pag-ampo ang safety, maayong panglawas, ug blessings sa imo pod na family, love.",
  "Happy, happy birthday again, my love! Enjoy your special day to the fullest. YOU ARE SO CUTE AND PRETTY, IN ALL WAYS AND ALWAYS, LOVE! I LOVE YOU SO MUCH, TODAY, TOMORROW, AND ALWAYS, LOVE!",
];

const loveReasons = [
  "A God-sent person in my life.",
  "So cute.",
  "So pretty.",
  "So gentle.",
  "So kind.",
  "So patient with me.",
  "The future mother of my children.",
  "My future good, pretty, and cute wife.",
  "So sweet.",
  "So caring.",
  "You have the most beautiful smile.",
  "You always make me laugh.",
  "So understanding.",
  "So strong.",
  "So smart.",
  "So funny.",
  "You have such a good heart.",
  "You always take care of me.",
  "You make me feel safe.",
  "You make me so happy.",
  "You make me want to be a better person.",
  "My answered prayer.",
];

const littleThings = [
  {
    number: "01",
    title: "Your cute face",
    text: "So cute, in all ways and always.",
  },
  {
    number: "02",
    title: "Your pretty smile",
    text: "The most beautiful smile I have ever seen.",
  },
  {
    number: "03",
    title: "Your gentle heart",
    text: "So gentle and so kind, to me and to everyone.",
  },
  {
    number: "04",
    title: "Your patience",
    text: "So patient and understanding with me, even when I overthink.",
  },
  {
    number: "05",
    title: "The way you make me laugh",
    text: "You always make me laugh, and you make me so happy.",
  },
  {
    number: "06",
    title: "The way you care",
    text: "You always take care of me and make me feel safe.",
  },
  {
    number: "07",
    title: "Just you",
    text: "God-sent, my answered prayer, and my future wife.",
  },
];

const birthdayWishes = [
  "Remain faithful to God.",
  "Remain the child or daughter of God.",
  "Keep your heart rooted in His grace and love, and may He guide you in everything.",
  "Constant safety wherever you go.",
  "A long, peaceful, and healthy life.",
  "Safety, good health, and blessings for your family too.",
  "That all your dreams come true, with me right beside you, cheering for you.",
  "That you always feel how loved you are, today, tomorrow, and always.",
  "That you kiss me every time we see each other in person. Yes, every single time.",
  "That you never run out of hugs for me, because I will keep asking for more.",
];

const navItems = [
  ["home", "Home"],
  ["memories", "Our Memories"],
  ["letter", "My Letter"],
  ["surprise", "Birthday Surprise"],
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span />
      <p>{children}</p>
      <span />
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <header className="section-heading">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      <p>{text}</p>
    </header>
  );
}

function Navbar({
  active,
  musicPlaying,
  onMusic,
}: {
  active: string;
  musicPlaying: boolean;
  onMusic: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <nav className="navbar" aria-label="Main navigation">
      <a className="brand" href="#home" onClick={() => setOpen(false)}>
        <span className="brand-mark">
          <Icon name="heart" size={16} />
        </span>
        <span>For My Love</span>
      </a>
      <button
        className="mobile-menu"
        aria-expanded={open}
        aria-label="Toggle menu"
        onClick={() => setOpen(!open)}
      >
        <Icon name={open ? "close" : "menu"} />
      </button>
      <div className={`nav-links ${open ? "open" : ""}`}>
        {navItems.map(([id, label]) => (
          <a
            className={active === id ? "active" : ""}
            href={`#${id}`}
            key={id}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
        <button
          className={`nav-music ${musicPlaying ? "playing" : ""}`}
          aria-label={musicPlaying ? "Pause music" : "Play music"}
          onClick={onMusic}
        >
          <Icon name="music" size={17} />
        </button>
      </div>
    </nav>
  );
}

function Welcome({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="welcome">
      <TulipRain welcome />
      <div className="welcome-orb one" />
      <div className="welcome-orb two" />
      <div className="floaties" aria-hidden="true">
        {["♡", "✦", "❀", "♡", "✧", "♡", "❀", "✦"].map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
      <div className="welcome-card">
        <p className="mini-note">A little something, made with all my heart</p>
        <div className="hero-heart">
          <Icon name="heart" size={45} />
          <span className="heart-pulse" />
        </div>
        <h1>
          Happy Birthday,
          <br />
          <em>My Love!</em> <small>♡</small>
        </h1>
        <div className="flourish">
          <span />
          <b>✦</b>
          <span />
        </div>
        <p className="welcome-copy">
          Today is a celebration of the most beautiful person in my world. I made something special
          just for you.
        </p>
        <button className="primary-button" onClick={onOpen}>
          Open Your Surprise <span>♡</span>
        </button>
        <p className="sound-hint">
          <Icon name="music" size={14} /> best enjoyed with sound
        </p>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero page-section" id="home">
      <div className="hero-copy reveal">
        <p className="script-note">For the one who makes everything brighter</p>
        <h1>
          You are my favorite
          <br />
          <em>beautiful thing.</em>
        </h1>
        <p>
          Today is all about you—the warmth you bring, the joy you share, and the thousand little
          ways you make life feel magical.
        </p>
        <a className="primary-button" href="#memories">
          Follow our story <span>↓</span>
        </a>
      </div>
      <div className="hero-collage reveal">
        <div className="photo-polaroid main-photo">
          <img alt="The two of us in a flower garden with a mountain behind" src={photo("flower-park")} />
          <p>you & me, always ♡</p>
        </div>
        <div className="photo-polaroid tiny-photo">
          <img alt="You with a flower in your hair" src={photo("flower-in-hair")} />
        </div>
        <span className="doodle-heart">♡</span>
        <span className="handwritten">
          my favorite
          <br />
          place is with you
        </span>
      </div>
      <div className="scroll-prompt">
        <span>Scroll to begin</span>
        <i />
      </div>
    </section>
  );
}

function PhotoCarousel() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [lightbox, setLightbox] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % memories.length), 5000);
    return () => window.clearInterval(timer);
  }, [playing]);
  const move = (amount: number) => setIndex((index + amount + memories.length) % memories.length);

  return (
    <section className="page-section memories-section" id="memories">
      <SectionHeading
        eyebrow="Our memories"
        title="Every Picture Tells Our Story"
        text="A little collection of the smiles, adventures, and quiet moments that made us, us."
      />
      <div className="carousel-wrap reveal">
        <div className="carousel-frame">
          <button
            className="image-button"
            aria-label="Open full-size image"
            onClick={() => setLightbox(true)}
          >
            {memories.map((memory, i) => (
              <span className={`slide ${i === index ? "active" : ""}`} key={memory.src}>
                <img alt="" className="slide-backdrop" loading={i ? "lazy" : "eager"} src={memory.src} />
                <img
                  alt={memory.caption}
                  className="slide-photo"
                  loading={i ? "lazy" : "eager"}
                  src={memory.src}
                />
              </span>
            ))}
            <span className="expand-hint">
              <Icon name="expand" size={17} /> View full memory
            </span>
          </button>
          <button
            className="carousel-arrow prev"
            aria-label="Previous memory"
            onClick={() => move(-1)}
          >
            <Icon name="arrow-left" />
          </button>
          <button className="carousel-arrow next" aria-label="Next memory" onClick={() => move(1)}>
            <Icon name="arrow-right" />
          </button>
          <span className="tape tape-one" />
          <span className="tape tape-two" />
        </div>
        <div className="carousel-caption">
          <div>
            <span className="memory-number">
              {String(index + 1).padStart(2, "0")} / {memoryCount}
            </span>
            <h3>{memories[index].caption}</h3>
            <p>{memories[index].note}</p>
          </div>
          <button
            className="circle-button"
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setPlaying(!playing)}
          >
            <Icon name={playing ? "pause" : "play"} size={18} />
          </button>
        </div>
        <div className="pagination" aria-label="Choose a memory">
          {memories.map((_, i) => (
            <button
              aria-label={`Show memory ${i + 1}`}
              className={i === index ? "active" : ""}
              key={i}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Full-size memory">
          <button aria-label="Close image" onClick={() => setLightbox(false)}>
            <Icon name="close" size={28} />
          </button>
          <img alt={memories[index].caption} src={memories[index].src} />
          <p>{memories[index].caption}</p>
        </div>
      )}
    </section>
  );
}

function LoveLetter() {
  const [open, setOpen] = useState(false);
  return (
    <section className="page-section letter-section" id="letter">
      <div className="letter-layout">
        <div className={`envelope-scene reveal ${open ? "opened" : ""}`}>
          <div className="botanical-stem" />
          <div className="envelope">
            <div className="envelope-back" />
            <div className="letter-paper">
              <span>To my love,</span>
              <b>Happy birthday ♡</b>
            </div>
            <div className="envelope-front" />
            <div className="envelope-flap" />
            <div className="wax-seal">
              <Icon name="heart" size={17} />
            </div>
          </div>
        </div>
        <div className="letter-intro reveal">
          <Eyebrow>From my heart to yours</Eyebrow>
          <h2>
            A Little Letter
            <br />
            Just for You
          </h2>
          {!open ? (
            <>
              <p>
                There are so many things I want to tell you today. So I tucked a few of them into
                this little letter, just for you.
              </p>
              <button className="primary-button" onClick={() => setOpen(true)}>
                Read My Letter <span>♡</span>
              </button>
            </>
          ) : (
            <div className="letter-message">
              {letterParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="letter-signoff">
                Always yours,
                <br />
                <em>Marlon ♡</em>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ReasonsGarden() {
  const [opened, setOpened] = useState<number[]>([]);
  const [activeReason, setActiveReason] = useState<number | null>(null);

  const openFlower = (index: number) => {
    setActiveReason(index);
    setOpened((current) => (current.includes(index) ? current : [...current, index]));
  };

  return (
    <section className="page-section reasons-section" id="reasons">
      <SectionHeading
        eyebrow="Pick a flower"
        title="A Garden of Reasons I Love You"
        text="Every flower is holding one little truth from my heart. Tap each tulip to let it bloom."
      />
      <div className="reason-progress reveal">
        <span>
          {opened.length} of {loveReasons.length} reasons discovered
        </span>
        <div>
          <i style={{ width: `${(opened.length / loveReasons.length) * 100}%` }} />
        </div>
      </div>
      <div className="love-garden reveal">
        <div className="garden-cloud cloud-one" />
        <div className="garden-cloud cloud-two" />
        <div className="garden-message" aria-live="polite">
          {activeReason === null ? (
            <>
              <span>♡</span>
              <p>Choose a tulip to discover a reason</p>
            </>
          ) : (
            <div key={activeReason} className="reason-note">
              <small>Reason no. {activeReason + 1}</small>
              <p>{loveReasons[activeReason]}</p>
              <span>♡</span>
            </div>
          )}
        </div>
        <div className="garden-flowers">
          {loveReasons.map((reason, i) => (
            <button
              aria-label={`Reveal reason ${i + 1}: ${reason}`}
              className={`garden-tulip flower-${i + 1} ${opened.includes(i) ? "bloomed" : ""}`}
              key={reason}
              onClick={() => openFlower(i)}
            >
              <svg viewBox="0 0 70 150">
                <path
                  className="garden-stem"
                  d="M35 68c2 27 0 53-1 80M35 104C19 99 13 87 11 75c16 2 23 13 24 29ZM35 117c15-4 22-15 24-29-15 3-22 14-24 29Z"
                />
                <path
                  className="garden-bloom"
                  d="M35 72C13 72 3 53 8 22c11 4 19 13 23 24-3-21 0-34 4-43 8 11 11 25 6 43 5-12 12-20 23-24 5 31-7 50-29 50Z"
                />
                <path className="garden-highlight" d="M35 10c3 18 3 36 0 56" />
              </svg>
              <span>{opened.includes(i) ? "Discovered" : `Reason ${i + 1}`}</span>
            </button>
          ))}
        </div>
        <div className="garden-ground" />
      </div>
      {opened.length === loveReasons.length && (
        <p className="garden-complete">
          And these are only twenty-two of the countless reasons I choose you. ♡
        </p>
      )}
    </section>
  );
}

function LittleThings() {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <section className="page-section little-things-section" id="little-things">
      <SectionHeading
        eyebrow="The details I keep"
        title="The Little Things That Are So You"
        text="Love lives in the details—in all the tiny things you may not notice, but I always do."
      />
      <div className="little-things-grid">
        {littleThings.map((item, i) => (
          <button
            aria-expanded={selected === i}
            className={`little-thing-card reveal ${selected === i ? "selected" : ""}`}
            key={item.title}
            onClick={() => setSelected(selected === i ? null : i)}
          >
            <span className="thing-number">{item.number}</span>
            <span className="thing-heart">♡</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <i>{selected === i ? "Close note" : "Open note"}</i>
          </button>
        ))}
      </div>
    </section>
  );
}

function BirthdayWishJar() {
  const [wish, setWish] = useState<number | null>(null);
  const drawWish = () => {
    setWish((current) => (current === null ? 0 : (current + 1) % birthdayWishes.length));
  };

  return (
    <section className="page-section wishes-section" id="wishes">
      <div className="wishes-layout">
        <div className="wish-copy reveal">
          <Eyebrow>For your year ahead</Eyebrow>
          <h2>A Little Jar of Birthday Wishes</h2>
          <p>
            I filled this jar with wishes for your next trip around the sun. Pick one whenever you
            need a little reminder of all I hope life brings you.
          </p>
          <button className="primary-button" onClick={drawWish}>
            {wish === null ? "Pick a Birthday Wish" : "Pick Another Wish"} <span>♡</span>
          </button>
        </div>
        <div className="wish-jar-scene reveal">
          <div className="wish-sparkles" aria-hidden="true">
            <i>✦</i>
            <i>♡</i>
            <i>✧</i>
            <i>♡</i>
          </div>
          <div className="wish-jar">
            <div className="jar-lid" />
            <div className="jar-glass">
              {birthdayWishes.map((_, i) => (
                <span className={`paper-wish paper-${i + 1}`} key={i} />
              ))}
              <div className="jar-label">
                wishes
                <br />
                <small>for you</small>
              </div>
            </div>
            <div className="jar-bow" />
          </div>
          {wish !== null && (
            <div className="drawn-wish" key={wish}>
              <small>Birthday wish no. {wish + 1}</small>
              <p>{birthdayWishes[wish]}</p>
              <span>with all my love ♡</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function BirthdaySurprise() {
  const [open, setOpen] = useState(false);
  return (
    <section className={`page-section surprise-section ${open ? "celebrating" : ""}`} id="surprise">
      {open && (
        <div className="confetti" aria-hidden="true">
          {Array.from({ length: 42 }, (_, i) => (
            <i key={i} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </div>
      )}
      <div className="surprise-content reveal">
        <Eyebrow>Before you go</Eyebrow>
        <h2>
          One More Thing,
          <br />
          <em>My Love...</em>
        </h2>
        <div className={`gift ${open ? "open" : ""}`} aria-hidden="true">
          <div className="gift-glow" />
          <div className="gift-lid">
            <span />
            <i className="bow left" />
            <i className="bow right" />
          </div>
          <div className="gift-box">
            <span />
          </div>
          {open && (
            <div className="gift-hearts">
              ♡ <b>♡</b> <i>♡</i>
            </div>
          )}
        </div>
        {!open ? (
          <>
            <p>There’s one last little surprise waiting for you.</p>
            <button className="primary-button" onClick={() => setOpen(true)}>
              Open Your Gift <span>♡</span>
            </button>
          </>
        ) : (
          <div className="final-message">
            <p>
              No matter how many birthdays come and go, I hope I always get to celebrate them with
              you. You are one of the most beautiful parts of my life.
            </p>
            <h3>Happy Birthday, my love. ♡</h3>
          </div>
        )}
      </div>
      <footer>
        <span>Made with</span> <Icon name="heart" size={15} /> <span>just for you</span>
      </footer>
    </section>
  );
}

function MusicControl({
  playing,
  volume,
  onPlay,
  onVolume,
}: {
  playing: boolean;
  volume: number;
  onPlay: () => void;
  onVolume: (value: number) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className={`music-control ${expanded ? "expanded" : ""}`}>
      <button
        aria-label={playing ? "Pause background music" : "Play background music"}
        onClick={onPlay}
      >
        <span className={playing ? "music-bars active" : "music-bars"}>
          <i />
          <i />
          <i />
        </span>
        <Icon name={playing ? "pause" : "music"} size={18} />
      </button>
      <button
        className="volume-toggle"
        aria-label="Show volume control"
        onClick={() => setExpanded(!expanded)}
      >
        <Icon name="volume" size={18} />
      </button>
      <input
        aria-label="Music volume"
        max="1"
        min="0"
        onChange={(e) => onVolume(Number(e.target.value))}
        step=".05"
        type="range"
        value={volume}
      />
    </div>
  );
}

export default function App() {
  const [entered, setEntered] = useState(false);
  const [active, setActive] = useState("home");
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(0.35);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(".page-section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
      },
      { rootMargin: "-35% 0px -55%", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [entered]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [entered]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) audio.pause();
    else {
      try {
        await audio.play();
      } catch {
        // Playback was blocked; the play/pause events keep the button state correct.
      }
    }
  };

  // Starts the song from MUSIC_START seconds in (also used when the song ends and repeats).
  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.currentTime = MUSIC_START;
    audio.play().catch(() => {});
  };

  const changeVolume = (next: number) => {
    setVolume(next);
    if (audioRef.current) audioRef.current.volume = next;
  };

  const enter = () => {
    setEntered(true);
    startMusic();
    window.setTimeout(() => document.getElementById("home")?.scrollIntoView(), 50);
  };

  return (
    <>
      <audio
        ref={audioRef}
        onEnded={startMusic}
        onLoadedMetadata={(e) => {
          // If the browser ignored the early seek, jump to the start point once it can.
          if (e.currentTarget.currentTime < MUSIC_START) e.currentTarget.currentTime = MUSIC_START;
        }}
        onPause={() => setMusicPlaying(false)}
        onPlay={() => setMusicPlaying(true)}
        preload="auto"
        src={MUSIC_SRC}
      />
      {!entered && <Welcome onOpen={enter} />}
      <div className={`site ${entered ? "entered" : "waiting"}`}>
        <div className="site-background" aria-hidden="true" />
        <TulipRain />
        <Navbar active={active} musicPlaying={musicPlaying} onMusic={toggleMusic} />
        <main>
          <Hero />
          <PhotoCarousel />
          <LoveLetter />
          <ReasonsGarden />
          <LittleThings />
          <BirthdayWishJar />
          <BirthdaySurprise />
        </main>
        <MusicControl
          playing={musicPlaying}
          volume={volume}
          onPlay={toggleMusic}
          onVolume={changeVolume}
        />
      </div>
    </>
  );
}
