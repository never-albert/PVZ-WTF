import { useState } from 'react';

type ShowcaseTab = 'menu' | 'almanac' | 'adventure';
type DifficultyMode = 'medium' | 'hard' | 'ultra';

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

const NEW_PLANTS = [
  {
    icon: './media/citron.png',
    name: 'Citron',
    desc: '350 солнца, заряжает плазму на 800 урона. Подкормка выносит ряд.',
  },
  {
    icon: './media/infinut.png',
    name: 'Infi-nut',
    desc: '75 солнца, сам восстанавливается за 15 с. Ульта ставит щит на все ряды.',
  },
  {
    icon: './media/pepperpult.png',
    name: 'Pepper-pult',
    desc: '200 солнца, бьёт по площади и топит лёд рядом с собой.',
  },
  {
    icon: './media/rotobaga.png',
    name: 'Rotobaga',
    desc: '150 солнца, стреляет по диагоналям и парит над водой.',
  },
  {
    icon: './media/tileturnip.png',
    name: 'Tile Turnip',
    desc: '0 / 250 / 500 солнца, связывает подкормку между плитками.',
  },
  {
    icon: './media/chardguard.png',
    name: 'Chard Guard',
    desc: '75 солнца, трижды отбрасывает зомби назад.',
  },
];

const DIFFICULTY_ROWS: {
  param: string;
  medium: string;
  hard: string;
  ultra: string;
}[] = [
  {
    param: 'Солнце (обычное / маленькое / большое)',
    medium: '50 / 25 / 75',
    hard: '25 / 15 / 50',
    ultra: '25 / 15 / 50',
  },
  {
    param: 'Размер волн зомби',
    medium: '+60% к базе',
    hard: '×1.5 поверх Среднего (~×2.4)',
    ultra: 'ещё ×4/3 поверх Хард (~×3.2)',
  },
  {
    param: 'Конусы и ведёрщики',
    medium: 'Обычный шанс',
    hard: 'Вес спавна ×2',
    ultra: 'Вес спавна ×2',
  },
  {
    param: 'Газетчик в ярости',
    medium: 'Обычный разгон',
    hard: '×1.45 к скорости',
    ultra: '×1.45 к скорости',
  },
  {
    param: 'Урон укуса зомби',
    medium: 'Стандартный',
    hard: '+50% (кроме I, Zombie)',
    ultra: '+150% (×2.5, кроме I, Zombie)',
  },
  {
    param: 'Платные кратеры (снимаются за солнце)',
    medium: 'Нет',
    hard: '1–5 шт. (по 50 солнца)',
    ultra: '3–8 шт. (по 100 солнца)',
  },
  {
    param: 'Подкормка (старт / шанс дропа)',
    medium: '1 на старте, обычный дроп',
    hard: '1 на старте, обычный дроп',
    ultra: '0 на старте, редкий дроп (1/60)',
  },
  {
    param: 'Ночной подсолнух и Grave Buster',
    medium: 'Подсолнух есть, могила +25 солнца',
    hard: 'Подсолнух есть, могила +25 солнца',
    ultra: 'Подсолнух скрыт, могила +0 солнца',
  },
  {
    param: 'Фьюзы растений',
    medium: 'Все (включая Орех + Орех)',
    hard: 'Орех + Орех есть; запрет Подсолнух + Подсолнух',
    ultra: 'Запрещены все фьюзы',
  },
  {
    param: 'Газонокосилки и скиллы',
    medium: 'Включены',
    hard: 'Включены',
    ultra: 'Полностью отключены',
  },
  {
    param: 'Хоткеи выбора семян (1–9, 0)',
    medium: 'Работают',
    hard: 'Работают',
    ultra: 'Отключены',
  },
];

const FEATURES = [
  {
    icon: './media/lightning-reed.png',
    title: 'Реальные Plant Food анимации из OBB + PvZ Fusion',
    body: '26 индивидуальных скелетных _PF-анимаций из PvZ 2 OBB (включая полный цикл Подсолнуха с постепенной выдачей солнца) и аутентичные спрайты с анимациями Вишнестрела и Солнцестрела из APK PvZ Fusion.',
  },
  {
    icon: './media/zombie-ra.png',
    title: 'Баланс, могилы, гибрид Ореха и 1-й уровень',
    body: 'Растения теперь разрушают могилы (400 HP, как в PvZ 2), добавлен фьюз Орех + Орех = Высокий орех (кроме Ультра харда), а на 1-м уровне есть шанс спавна Конуса, Ведра и зомби из PvZ 2.',
  },
  {
    icon: './media/daves-journal.png',
    title: 'Журнал Дейва, «Прошлые» и 2 страницы семян',
    body: 'Журнал за $1500 отключает выбор 3 случайных растений Дейвом, кнопка «Прошлые» возвращает набор в один клик, а выбор семян разделён на 2 страницы (1/2 ваниль, 2/2 кастом).',
  },
  {
    icon: './media/almanac-icon.png',
    title: 'Единый PlantConfig и русский Альманах',
    body: 'Характеристики всех растений вынесены в PlantConfig.cpp и автоматически подтягиваются в Альманах (HP и Урон). Канонические названия и лорные описания взяты с русской вики PvZ 2.',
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
            <a href="#plants">Растения</a>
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
                Кастомный мод на базе PvZ-Portable в широком экране 1066×600: 14 новых растений с
                анимациями из PvZ 2 OBB, 4 DLC-мира, Хард и Ультра хард режимы и русский язык в
                настройках.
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
              <span className="fact-value">+14</span>
              <span className="fact-label">новых растений со спрайтами OBB</span>
            </div>
            <div className="fact-item">
              <span className="fact-value">3</span>
              <span className="fact-label">режима: Средний, Хард, Ультра</span>
            </div>
            <div className="fact-item">
              <span className="fact-value">$1500</span>
              <span className="fact-label">цена Журнала Дейва</span>
            </div>
          </div>
        </section>

        {/* New PvZ 2 plants preview */}
        <section id="plants" className="band band-alt">
          <div className="wrap">
            <div className="section-head">
              <h2>Новые растения из PvZ 2</h2>
              <p>
                Всего добавлено 14 карточек с реальными покадровыми анимациями Idle, Attack и PF из
                Android OBB.
              </p>
            </div>

            <div className="plants-row">
              {NEW_PLANTS.map((plant) => (
                <article key={plant.name} className="plant-chip">
                  <div className="plant-chip-img">
                    <img src={plant.icon} alt={plant.name} />
                  </div>
                  <div>
                    <h3>{plant.name}</h3>
                    <p>{plant.desc}</p>
                  </div>
                </article>
              ))}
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
                В настройках доступны галочки «Сложный (25)» и «Ультра хард», выбор сохраняется
                между сессиями.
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
              <button
                type="button"
                className="diff-btn is-ultra"
                aria-pressed={difficulty === 'ultra'}
                onClick={() => setDifficulty('ultra')}
              >
                Ультра хард
              </button>
            </div>

            <table className="diff-table">
              <thead>
                <tr>
                  <th>Параметр</th>
                  <th>
                    {difficulty === 'ultra'
                      ? 'Ультра хард (активен)'
                      : difficulty === 'hard'
                        ? 'Сложный (активен)'
                        : 'Средний (активен)'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {DIFFICULTY_ROWS.map((row) => (
                  <tr key={row.param}>
                    <td>{row.param}</td>
                    <td
                      className={
                        difficulty === 'medium' ? 'diff-val-strong' : 'diff-val-hard'
                      }
                    >
                      {difficulty === 'ultra'
                        ? row.ultra
                        : difficulty === 'hard'
                          ? row.hard
                          : row.medium}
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
                    В настройках включи «Русский», «Авто солнце», «Авто монеты» и выбери «Сложный
                    (25)» или «Ультра хард».
                  </li>
                </ol>
              </div>

              <div className="download-actions">
                <a
                  className="btn-stock btn-sun"
                  href="https://pixeldrain.com/u/i5ScN97z"
                  target="_blank"
                  rel="noreferrer"
                >
                  Скачать с Pixeldrain
                </a>
                <p className="download-meta">
                  Windows 10/11 x64, архив 163 MB, сохранения совместимы с PvZ-Portable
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
            <a href="#plants">Растения</a>
            <a href="#screens">Скриншоты</a>
            <a href="#difficulty">Сложность</a>
            <a href="#download">Скачать</a>
          </div>
        </div>
      </footer>
    </>
  );
}
