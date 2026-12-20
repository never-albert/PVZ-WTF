import { useState } from 'react';

type ShowcaseTab = 'menu' | 'almanac' | 'adventure';
type DifficultyMode = 'medium' | 'hard';

const SHOWCASE_ITEMS: Record<
  ShowcaseTab,
  { label: string; title: string; description: string; image: string; alt: string }
> = {
  menu: {
    label: 'Главное меню',
    title: 'Честный widescreen 1066×600 с мягким ambilight',
    description:
      'По бокам вместо чёрных полос и дублированных краёв — размытое продолжение фона. Центр сцены 0..800 остаётся строгим 1:1.',
    image: './media/hero-menu.webp',
    alt: 'Главное меню PVZ-WTF в widescreen с размытыми краями',
  },
  almanac: {
    label: 'Альманах (2 стр.)',
    title: 'Все растения в 2 аккуратные страницы',
    description:
      'Классические 48 растений на первой странице, Imitater и все новые растения из PvZ 2 и Fusion — на второй. Листается кнопками < / > и стрелками клавиатуры.',
    image: './media/almanac-paged.webp',
    alt: 'Страница альманаха растений PVZ-WTF с новыми растениями из PvZ 2',
  },
  adventure: {
    label: 'Приключение 50/54',
    title: 'Все 50 уровней и 4 DLC-мира в одном меню',
    description:
      'Вместо кастомной заглушки — родное меню в стиле Survival/Puzzle с выбором любого уровня Adventure и четырёх миров: Night Roof, Forest, Rainy Forest и High Grounds.',
    image: './media/adventure-worlds.webp',
    alt: 'Меню выбора уровней Приключения 50/54 с четырьмя DLC-мирами',
  },
};

const DIFFICULTY_ROWS: {
  param: string;
  medium: string;
  hard: string;
}[] = [
  {
    param: 'Солнце (обычное / маленькое / большое)',
    medium: '50 / 25 / 75',
    hard: '25 / 15 / 50',
  },
  {
    param: 'Здоровье зомби',
    medium: '+30% к базе',
    hard: '+30% к базе',
  },
  {
    param: 'Скорость и размер волн',
    medium: '+15% скорость, +60% волны',
    hard: '+15% скорость, +60% волны',
  },
  {
    param: 'Газетчик в ярости',
    medium: 'Обычный разгон',
    hard: '×1.45 к скорости',
  },
  {
    param: 'Урон укуса зомби',
    medium: '+50% (кроме I, Zombie)',
    hard: '+50% (кроме I, Zombie)',
  },
];

const FEATURES = [
  {
    icon: './media/lightning-reed.png',
    title: 'Растения PvZ 2 и гибриды Fusion',
    body: 'Electric Peashooter, Laser Bean, Pea Pod, A.K.E.E., Fire Peashooter, Missile Toe, Durian, Tomb Tangler и гибриды вроде Peasunflower и Cherry Pea.',
  },
  {
    icon: './media/zombie-ra.png',
    title: 'Зомби из PvZ 2 OBB',
    body: 'Настоящие анимации из архива Android OBB, Plant Food, Power Ups и усиленные волны для тех, кому ваниль кажется слишком лёгкой.',
  },
  {
    icon: './media/daves-journal.png',
    title: 'Журнал Дейва в магазине',
    body: 'Новый предмет за $1500 на 2-й странице лавки Crazy Dave: навсегда отключает принудительный выбор 3 случайных растений на повторе уровней.',
  },
  {
    icon: './media/almanac-icon.png',
    title: 'Удобства и русский язык',
    body: 'Живое переключение RU/EN в настройках с 19 кириллическими шрифтами, автосбор солнц и монет, Penumbra-подсолнух на ночной локации.',
  },
];

export function App() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('menu');
  const [difficulty, setDifficulty] = useState<DifficultyMode>('hard');

  const currentShot = SHOWCASE_ITEMS[activeTab];

  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <a className="brand" href="#top">
            <span className="brand-mark">
              <img src="./media/lightning-reed.png" alt="" />
            </span>
            <span>PVZ-WTF</span>
          </a>

          <nav className="nav-links" aria-label="Навигация">
            <a href="#screens">Скриншоты</a>
            <a href="#difficulty">Сложность</a>
            <a href="#features">Что нового</a>
            <a href="#download">Скачать</a>
          </nav>

          <a className="btn-stock btn-sun btn-compact" href="#download">
            Скачать билд
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 className="hero-title">Классический PvZ, разогнанный до PVZ-WTF</h1>
              <p className="hero-lead">
                Кастомный мод на базе PvZ-Portable в широком экране 1066×600: растения и зомби из
                PvZ 2, четыре DLC-мира, хардмод на 25 солнца и русский язык прямо в настройках.
              </p>
              <div className="hero-actions">
                <a className="btn-stock btn-sun" href="#download">
                  Скачать PvZ-Mod
                </a>
                <a className="btn-stock" href="#screens">
                  Посмотреть экраны
                </a>
              </div>
              <p className="hero-note">
                Windows x64, статическая сборка, запуск через Play.bat
              </p>
            </div>

            <div className="hero-frame">
              <img
                src="./media/hero-menu.webp"
                alt="Главное меню PVZ-WTF с размытыми ambilight-краями"
              />
              <div className="sprite-sticker" aria-hidden="true">
                <img src="./media/zombie-explorer.png" alt="" />
              </div>
            </div>
          </div>
        </section>

        {/* Real facts strip */}
        <section className="band band-sun" aria-label="Цифры мода">
          <div className="wrap facts-grid">
            <div className="fact-item">
              <span className="fact-value">54</span>
              <span className="fact-label">уровня (50 + 4 DLC-мира)</span>
            </div>
            <div className="fact-item">
              <span className="fact-value">1066×600</span>
              <span className="fact-label">widescreen без чёрных полос</span>
            </div>
            <div className="fact-item">
              <span className="fact-value">25 / 50</span>
              <span className="fact-label">солнца в Hard / Medium</span>
            </div>
            <div className="fact-item">
              <span className="fact-value">$1500</span>
              <span className="fact-label">цена Журнала Дейва</span>
            </div>
          </div>
        </section>

        {/* Screenshot showcase */}
        <section id="screens" className="band">
          <div className="wrap">
            <div className="section-head">
              <h2>Живые экраны из сборки</h2>
              <p>Переключай вкладки — это реальные скриншоты работающего клиента.</p>
            </div>

            <div className="tab-row" role="tablist" aria-label="Экраны мода">
              {(Object.keys(SHOWCASE_ITEMS) as ShowcaseTab[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === key}
                  className="tab-pill"
                  onClick={() => setActiveTab(key)}
                >
                  {SHOWCASE_ITEMS[key].label}
                </button>
              ))}
            </div>

            <div className="showcase-stage">
              <div className="shot-card">
                <img
                  key={activeTab}
                  src={currentShot.image}
                  alt={currentShot.alt}
                />
              </div>
              <div className="shot-caption">
                <h3>{currentShot.title}</h3>
                <p>{currentShot.description}</p>
                <div>
                  <a className="btn-stock btn-lawn btn-compact" href="#download">
                    Попробовать сборку
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive difficulty comparison */}
        <section id="difficulty" className="band band-alt">
          <div className="wrap">
            <div className="section-head">
              <h2>Переключатель сложности</h2>
              <p>
                Меняется прямо в настройках игры галочкой «Сложный (25)» и сохраняется между
                сессиями.
              </p>
            </div>

            <div className="diff-switch" role="group" aria-label="Режим сложности">
              <button
                type="button"
                className="diff-btn"
                aria-pressed={difficulty === 'medium'}
                onClick={() => setDifficulty('medium')}
              >
                Средний (50)
              </button>
              <button
                type="button"
                className="diff-btn is-hard"
                aria-pressed={difficulty === 'hard'}
                onClick={() => setDifficulty('hard')}
              >
                Сложный (25)
              </button>
            </div>

            <table className="diff-table">
              <thead>
                <tr>
                  <th>Параметр</th>
                  <th>{difficulty === 'hard' ? 'Сложный (активен)' : 'Средний (активен)'}</th>
                </tr>
              </thead>
              <tbody>
                {DIFFICULTY_ROWS.map((row) => (
                  <tr key={row.param}>
                    <td>{row.param}</td>
                    <td className={difficulty === 'hard' ? 'diff-val-hard' : 'diff-val-strong'}>
                      {difficulty === 'hard' ? row.hard : row.medium}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Feature list */}
        <section id="features" className="band">
          <div className="wrap">
            <div className="section-head">
              <h2>Что внутри PVZ-WTF</h2>
              <p>Собрано поверх C++20 форка PvZ-Portable с акцентом на стабильность и контент.</p>
            </div>

            <div className="feature-grid">
              {FEATURES.map((item) => (
                <article key={item.title} className="feature-row">
                  <div className="feature-icon">
                    <img src={item.icon} alt="" />
                  </div>
                  <div className="feature-body">
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Download */}
        <section id="download" className="band band-alt">
          <div className="wrap">
            <div className="download-box">
              <div>
                <h2 style={{ fontSize: 'clamp(1.65rem, 3vw, 2.15rem)', marginBottom: 14 }}>
                  Как запустить за минуту
                </h2>
                <ol className="steps-list">
                  <li>Скачай архив последнего релиза по ссылке на Pixeldrain.</li>
                  <li>Распакуй папку <code>PvZ-Mod</code> в любое место на диске.</li>
                  <li>Запусти <code>Play.bat</code> — игра откроется сразу с нужными ресурсами.</li>
                  <li>
                    В настройках включи «Русский», «Авто солнце», «Авто монеты» и при желании
                    «Сложный (25)».
                  </li>
                </ol>
              </div>

              <div className="download-actions">
                <a
                  className="btn-stock btn-sun"
                  href="https://pixeldrain.com/u/DXyZr4Za"
                  target="_blank"
                  rel="noreferrer"
                >
                  Скачать с Pixeldrain
                </a>
                <p className="download-meta">
                  Windows 10/11 x64, архив 149 MB, сохранения совместимы с PvZ-Portable
                </p>
                <p className="download-meta">
                  Примечание: на сайте может быть не последняя версия сборки.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>
            PVZ-WTF — фанатский мод на базе PvZ-Portable (LGPL-3.0). На сайте может быть не последняя версия.
          </span>
          <div className="footer-links">
            <a href="#screens">Скриншоты</a>
            <a href="#difficulty">Сложность</a>
            <a href="#download">Скачать</a>
          </div>
        </div>
      </footer>
    </>
  );
}
