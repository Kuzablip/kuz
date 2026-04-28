const months = ['января','февраля','марта','апреля','мая','июня',
                 'июля','августа','сентября','октября','ноября','декабря'];
const now = new Date();
document.getElementById('current-date').textContent =
  `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()} года`;

// ========================================
// ПЕРЕКЛЮЧЕНИЕ СЕКЦИЙ
// ========================================
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  // Подсвечиваем активную кнопку навигации
  const navMap = { home: 0, politics: 1, tech: 2, culture: 3, sport: 4 };
  const btns = document.querySelectorAll('.nav-btn');
  if (navMap[id] !== undefined) btns[navMap[id]].classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========================================
// ПОИСК
// ========================================
function toggleSearch() {
  const bar = document.getElementById('searchBar');
  bar.classList.toggle('open');
  if (bar.classList.contains('open')) {
    document.getElementById('searchInput').focus();
  } else {
    document.getElementById('searchInput').value = '';
    filterArticles();
  }
}

function filterArticles() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  document.querySelectorAll('.article-card').forEach(card => {
    const title = card.dataset.title.toLowerCase();
    const text = card.innerText.toLowerCase();
    card.style.display = (title.includes(query) || text.includes(query)) ? '' : 'none';
  });
}

// ========================================
// ДАННЫЕ МОДАЛЬНЫХ ОКОН
// ========================================
const articles = {
  featured: {
    category: '⭐ ГЛАВНАЯ НОВОСТЬ',
    title: 'Учёные открыли способ читать мысли через шляпу из фольги',
    image: 'https://via.placeholder.com/400x200?text=Шляпа+из+фольги',
    body: `Международная группа учёных из 14 стран после 30 лет исследований опубликовала сенсационную работу в журнале "Необычная Наука".

Оказывается, шляпы из фольги действительно взаимодействуют с мозговыми волнами — но не блокируют их, а усиливают. Профессор Карлос Рамирес из Буэнос-Айреса заявил: "Мы были поражены. Испытуемые в шляпах думали в 12% быстрее о бытовых вопросах."

Эксперимент прошёл на 3000 добровольцах в возрасте от 18 до 84 лет. Контрольная группа без шляп показала значительно худшие результаты в тестах на творческое мышление.

Министерства образования нескольких стран уже рассматривают введение шляп в школьную программу.`
  },
  robot: {
    category: '💻 ТЕХНОЛОГИИ',
    title: 'Робот научился готовить борщ лучше бабушки',
    image: 'https://via.placeholder.com/400x200?text=Робот+повар',
    body: `Стартап "КухняБот" представил третье поколение кулинарного робота Chef-3000, который прошёл слепое тестирование среди 500 домохозяек России и Украины.

Результат: 94% участников предпочли борщ от робота. Секрет — в алгоритме, который анализирует 847 параметров свёклы перед приготовлением и подбирает оптимальное время томления.

Бабушки не расстраиваются: "Пусть готовит, а мы отдыхаем," — прокомментировала 78-летняя Антонина Петровна из Киева.`
  },
  fashion: {
    category: '🎭 КУЛЬТУРА',
    title: 'Носки с сандалиями признаны высокой модой в Париже',    image: 'https://via.placeholder.com/400x200?text=Носки+с+сандалиями',    body: `На Парижской неделе моды дизайнер Жан-Пьер Дюбуа вышел на подиум в белых носках и сандалиях — и зал взорвался аплодисментами.

"Это революция," — заявил главный редактор Vogue France. — "Мы наконец-то освободились от тирании голых ног."

Коллекция "Носки Либерте" уже продаётся по цене от 450 евро за комплект. Носки из шёлка, сандалии из переработанной кожи.`
  },
  chess: {
    category: '⚽ СПОРТ',
    title: 'Чемпион по шахматам выиграл марафон, обдумывая ходы на бегу',
    image: 'https://via.placeholder.com/400x200?text=Шахматы+и+бег',
    body: `Гроссмейстер Алексей Воронов финишировал в городском марафоне с результатом 3:02:14, заняв 7-е место среди 4000 участников.

По его словам, весь маршрут он анализировал позицию из своего недавнего матча с компьютером Deep Blue Jr. "Мозг был занят, тело просто бежало," — объяснил Воронов.

Учёные из МГУ заинтересовались феноменом и пригласили шахматиста на исследование связи между когнитивной нагрузкой и физической выносливостью.`
  },
  monday: {
    category: '🏛️ ПОЛИТИКА',
    title: 'Мэр маленького города официально запретил понедельники',
    image: 'https://via.placeholder.com/400x200?text=Запрет+понедельников',
    body: `Мэр города Тихореченск Василий Громов подписал постановление №404 "Об отмене первого рабочего дня недели на территории муниципалитета."

Документ вступает в силу с 1 мая. Рабочая неделя теперь начинается со вторника. Все понедельничные дедлайны автоматически переносятся.

Жители проголосовали 89% "за" на местном референдуме. Губернатор области назвал решение "юридически спорным", но "по-человечески понятным".`
  },
  wifi: {
    category: '💻 ТЕХНОЛОГИИ',
    title: 'Инженеры создали WiFi, работающий на глубине 200 метров',
    image: 'https://via.placeholder.com/400x200?text=WiFi+под+водой',
    body: `Команда MIT разработала технологию AquaNet, позволяющую передавать данные со скоростью 50 Мбит/с на глубине до 200 метров под водой.

Технология использует модулированные акустические волны вместо радиоволн. Первыми пользователями стали водолазы нефтяной платформы в Северном море.

Морские биологи уже шутят, что акулы просят пароль. Серьёзно — учёные рассматривают возможность оснащения датчиками морских животных для онлайн-трансляции их перемещений.`
  },
  cat: {
    category: '🎭 КУЛЬТУРА',
    title: 'Кот официально назначен директором городской библиотеки',
    image: 'https://via.placeholder.com/400x200?text=Кот-директор',
    body: `Рыжий кот Мурзик живёт в Центральной городской библиотеке Воронежа уже три года. Сотрудники оформили его официальным директором по итогам читательского голосования.

За Мурзика проголосовали 2847 человек — абсолютный рекорд явки для муниципальных выборов. Его предвыборная программа: "Больше подоконников, тише ксероксы."

Мурзик уже провёл первое совещание — спал на протоколе. Посещаемость библиотеки выросла на 40%.`
  }
};

// ========================================
// МОДАЛЬНОЕ ОКНО
// ========================================
function openModal(key) {
  const data = articles[key];
  if (!data) return;
  document.getElementById('modalCategory').textContent = data.category;
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalImage').src = data.image;
  document.getElementById('modalBody').innerHTML =
    data.body.split('\n\n').map(p => `<p style="margin-bottom:14px">${p}</p>`).join('');
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Закрытие по Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ========================================
// КНОПКА НАВЕРХ
// ========================================
window.addEventListener('scroll', () => {
  const btn = document.getElementById('scrollTop');
  btn.classList.toggle('visible', window.scrollY > 400);
});