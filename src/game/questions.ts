import type { IdiomFlashcard, QuizQuestion } from './types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    roundNumber: 1,
    category: 'History & Basics',
    sceneId: 1,
    prompt:
      'In 1620, English settlers called the Pilgrims sailed across the Atlantic Ocean to North America. What was the name of their famous ship?',
    options: [
      'The Mayflower',
      'The Santa Maria',
      'The Golden Hind',
      'The Titanic',
    ],
    correctIndex: 0,
    hint: 'Think of a spring month and something that blooms in a garden!',
    factEn:
      'The Pilgrims crossed the Atlantic on the Mayflower in 1620 with 102 passengers looking for religious freedom. After a harsh first winter, the Wampanoag Native Americans taught them how to grow corn and survive, leading to the 1621 harvest feast.',
    factRu:
      'Пилигримы пересекли Атлантику на корабле «Мэйфлауэр» (Mayflower) в 1620 году: на борту было 102 пассажира, искавших религиозную свободу. После суровой первой зимы индейцы племени вампаноаг научили их выращивать кукурузу и выживать — так появился праздник урожая 1621 года.',
    barnabyPromptQuote: 'Quick! History first — keep me far away from that oven!',
    barnabyCorrectQuote: 'Smooth sailing! One giant waddle closer to the White House!',
    barnabyWrongQuote: 'Whoa! Wrong ship — and I can feel the oven preheating!',
    keyWords: [
      { word: 'settler', transcription: '/ˈsetlər/', ru: 'поселенец', example: 'Early settlers built small wooden homes.' },
      { word: 'Pilgrim', transcription: '/ˈpɪlɡrɪm/', ru: 'пилигрим, паломник' },
      { word: 'voyage', transcription: '/ˈvɔɪɪdʒ/', ru: 'морское путешествие' },
      { word: 'harvest', transcription: '/ˈhɑːrvɪst/', ru: 'урожай, сбор урожая' },
    ],
  },
  {
    id: 2,
    roundNumber: 2,
    category: 'History & Basics',
    sceneId: 2,
    prompt:
      'When do Americans celebrate Thanksgiving, and why does Canada celebrate it earlier in October?',
    options: [
      'The 4th Thursday of November; Canada’s northern harvest finishes earlier',
      'The 1st Monday of November; Canada celebrates right after Halloween',
      'Always on November 25th; Canada uses a different autumn calendar',
      'The last Sunday of November; Canada celebrates on its Independence Day',
    ],
    correctIndex: 0,
    hint: 'Think about geography: which country gets cold and snowy sooner in the autumn?',
    factEn:
      'In the United States, Thanksgiving has been celebrated on the fourth Thursday of November since President Franklin D. Roosevelt signed it into law in 1941. Canada celebrates on the second Monday of October because winter arrives earlier in the north, so the harvest ends sooner.',
    factRu:
      'В США День благодарения отмечают в четвёртый четверг ноября — эту дату официально закрепил президент Франклин Рузвельт в 1941 году. В Канаде праздник проходит раньше, во второй понедельник октября, потому что на севере холод наступает быстрее и урожай собирают раньше.',
    barnabyPromptQuote: 'Check the calendar! Every November Thursday makes my feathers nervous.',
    barnabyCorrectQuote: 'Spot on! Next year I am booking a vacation to Canada in November!',
    barnabyWrongQuote: 'Yikes! Wrong date — somebody just set the kitchen timer!',
    keyWords: [
      { word: 'gratitude', transcription: '/ˈɡrætɪtuːd/', ru: 'благодарность' },
      { word: 'harvest', transcription: '/ˈhɑːrvɪst/', ru: 'урожай' },
      { word: 'northern', transcription: '/ˈnɔːrðərn/', ru: 'северный' },
      { word: 'federal holiday', ru: 'государственный праздник' },
    ],
  },
  {
    id: 3,
    roundNumber: 3,
    category: 'Myth or Fact',
    sceneId: 3,
    prompt:
      'MYTH OR FACT? At the very first Thanksgiving feast in 1621, the Pilgrims and Wampanoag guests ate pumpkin pie and mashed potatoes.',
    options: [
      'MYTH — they had no sugar for pie and no potatoes in Plymouth yet!',
      'FACT — pumpkin pie was the star dessert of the 1621 dinner',
      'FACT — mashed potatoes were brought straight from London on the ship',
      'MYTH — they only ate roasted turkey and bread with nothing else',
    ],
    correctIndex: 0,
    hint: 'Did 17th-century settlers in a brand-new wooden village have baking ovens, butter, and white sugar?',
    factEn:
      'It is a myth! In 1621, there were no potatoes in Plymouth yet, and the Pilgrims had almost no flour, butter, or sugar to bake pies. Historical diaries mention deer meat (venison), wild birds, corn, and lots of local seafood like lobsters and clams.',
    factRu:
      'Это миф! В 1621 году в Плимуте ещё не было картофеля, а у пилигримов почти закончились мука, масло и сахар для пирогов. В исторических хрониках упоминаются оленина (venison), дикая птица, кукуруза и много местных морепродуктов — лобстеры и моллюски.',
    barnabyPromptQuote: 'Wait a second — lobster instead of turkey?! I fully support 1621!',
    barnabyCorrectQuote: 'Boom! Bring back the 1621 lobster menu immediately!',
    barnabyWrongQuote: 'Oof, fell for the myth! And now someone is peeling potatoes...',
    keyWords: [
      { word: 'feast', transcription: '/fiːst/', ru: 'пир, праздничный ужин' },
      { word: 'venison', transcription: '/ˈvenɪsən/', ru: 'оленина' },
      { word: 'mashed potatoes', ru: 'картофельное пюре' },
      { word: 'crops', transcription: '/krɒps/', ru: 'сельскохозяйственные культуры' },
    ],
  },
  {
    id: 4,
    roundNumber: 4,
    category: 'Myth or Fact',
    sceneId: 4,
    prompt:
      'MYTH OR FACT? The Pilgrims dressed only in plain black-and-white clothes with big shiny silver buckles on their hats and shoes.',
    options: [
      'FACT — shiny silver buckles were required by Plymouth law',
      'MYTH — buckles were a later Victorian stereotype; they wore colorful clothes!',
      'FACT — only the ship captain wore a silver buckle on his hat',
      'MYTH — Pilgrims actually wore bright red uniforms every day',
    ],
    correctIndex: 1,
    hint: 'Imagine 19th-century illustrators drawing Thanksgiving postcards 250 years later...',
    factEn:
      'Another famous myth! Real Pilgrims actually wore everyday earth-toned colors like forest green, rust red, brown, and violet, and they tied their shoes with leather laces. The shiny hat buckles were invented by artists in the 1800s to make them look "old-fashioned."',
    factRu:
      'Ещё один популярный миф! На самом деле пилигримы носили одежду природных оттенков — зелёного, кирпичного, коричневого и фиолетового, а обувь завязывали кожаными шнурками. Блестящие пряжки придумали художники в XIX веке, чтобы придать им «старинный» вид.',
    barnabyPromptQuote: 'Fashion police! Did those Pilgrims really wear shiny hat buckles?',
    barnabyCorrectQuote: 'Fashion myth busted! Even my feathers look more historic than those buckles!',
    barnabyWrongQuote: 'Oops! Don’t trust vintage postcards — I’m sliding closer to the roasting pan!',
    keyWords: [
      { word: 'buckle', transcription: '/ˈbʌkəl/', ru: 'пряжка' },
      { word: 'stereotype', transcription: '/ˈsteriətaɪp/', ru: 'стереотип' },
      { word: 'outfit', transcription: '/ˈaʊtfɪt/', ru: 'наряд, одежда' },
      { word: 'century', transcription: '/ˈsentʃəri/', ru: 'век, столетие' },
    ],
  },
  {
    id: 5,
    roundNumber: 5,
    category: 'Cultural Tradition',
    sceneId: 5,
    prompt:
      'After Thanksgiving dinner, two people hold opposite ends of a Y-shaped bone called the "wishbone" and pull until it snaps. What does the winner get?',
    options: [
      'The right to make a secret wish come true',
      'The chore of washing all the dinner dishes',
      'A free ticket to the next football match',
      'The duty to cook next year’s Thanksgiving meal',
    ],
    correctIndex: 0,
    hint: 'Look closely at the first four letters of the word "wishbone"!',
    factEn:
      'The person who ends up holding the larger piece of the snapped wishbone gets to make a secret wish. Surprisingly, this luck tradition goes back over 2,000 years to the ancient Etruscans and Romans, long before Thanksgiving existed in America.',
    factRu:
      'Тот, у кого в руках остался больший кусок сломанной косточки желаний (wishbone), загадывает желание. Удивительно, но этой примете больше двух тысяч лет — она пришла ещё от древних этрусков и римлян, задолго до американского Дня благодарения.',
    barnabyPromptQuote: 'Hey! Can we maybe wish on a piece of garlic bread instead of my bones?!',
    barnabyCorrectQuote: 'Nice! My secret wish is a first-class ticket to a sunny farm!',
    barnabyWrongQuote: 'Snap! Wrong answer — I am NOT volunteering my wishbone today!',
    keyWords: [
      { word: 'wishbone', transcription: '/ˈwɪʃboʊn/', ru: 'косточка желаний (вилочка)' },
      { word: 'snap', transcription: '/snæp/', ru: 'переломиться со щелчком' },
      { word: 'tradition', transcription: '/trəˈdɪʃən/', ru: 'традиция' },
      { word: 'luck', transcription: '/lʌk/', ru: 'удача' },
    ],
  },
  {
    id: 6,
    roundNumber: 6,
    category: 'Cultural Tradition',
    sceneId: 6,
    prompt:
      'Every Thanksgiving morning in New York City, over 50 million people watch the Macy’s Thanksgiving Day Parade. What is its most iconic sight?',
    options: [
      'A horse race through snowy Central Park',
      'A giant street cooking contest in Times Square',
      'Enormous helium balloons of cartoon characters floating between skyscrapers',
      'A midnight fireworks display over the Statue of Liberty',
    ],
    correctIndex: 2,
    hint: 'Look up! Dozens of handlers hold ropes to keep huge characters from flying into the clouds.',
    factEn:
      'Started by Macy’s department store employees in 1924, the parade features marching bands, Broadway performances, and giant character balloons — like Snoopy, Pikachu, and Spider-Man — floating down Manhattan. When Santa Claus arrives at the end, it marks the unofficial start of the Christmas season.',
    factRu:
      'Парад запустили сотрудники универмага Macy’s в 1924 году: по Манхэттену проходят оркестры, бродвейские артисты и гигантские надувные шары в виде известных персонажей (Снупи, Пикачу, Человек-паук). Появление Санта-Клауса в финале символизирует старт рождественского сезона.',
    barnabyPromptQuote: 'Wait — if I float above Manhattan as a giant balloon, nobody can roast me!',
    barnabyCorrectQuote: 'Floating high! Put a 50-foot Barnaby balloon in next year’s parade!',
    barnabyWrongQuote: 'Deflated! That miss just dragged me backward toward the kitchen!',
    keyWords: [
      { word: 'parade', transcription: '/pəˈreɪd/', ru: 'парад, шествие' },
      { word: 'helium balloon', ru: 'шар с гелием' },
      { word: 'skyscraper', transcription: '/ˈskaɪskreɪpər/', ru: 'небоскрёб' },
      { word: 'float', transcription: '/floʊt/', ru: 'плыть по воздуху / парадная платформа' },
    ],
  },
  {
    id: 7,
    roundNumber: 7,
    category: 'Cultural Tradition',
    sceneId: 7,
    prompt:
      'Right after eating a huge dinner, why do millions of American families gather around the TV to watch American football?',
    options: [
      'Because all other TV channels legally shut down on Thursday',
      'It is the final Super Bowl championship game of the whole season',
      'Thanksgiving football has been a tradition since 1876, with Detroit and Dallas playing every year',
      'Because the players wear funny turkey hats during the match',
    ],
    correctIndex: 2,
    hint: 'College teams started it in the 19th century, and two famous NFL teams never miss the holiday!',
    factEn:
      'Thanksgiving football began in 1876 with a college game between Yale and Princeton. Today, the NFL hosts three big holiday games every year — with the Detroit Lions (since 1934) and the Dallas Cowboys (since 1966) playing almost every Thanksgiving.',
    factRu:
      'Традиция играть в американский футбол на День благодарения началась ещё в 1876 году со студенческого матча Йеля и Принстона. Сегодня лига NFL проводит три праздничных матча каждый год, а команды Detroit Lions (с 1934) и Dallas Cowboys (с 1966) выходят на поле почти каждый праздник.',
    barnabyPromptQuote: 'Touchdown time! Pass me the answer — don’t drop the ball!',
    barnabyCorrectQuote: 'TOUCHDOWN! The crowd goes wild and Barnaby sprints forward!',
    barnabyWrongQuote: 'Fumble! Penalty flag on the play — five yards back toward the stove!',
    keyWords: [
      { word: 'kickoff', transcription: '/ˈkɪkɒf/', ru: 'начальный удар, старт матча' },
      { word: 'league', transcription: '/liːɡ/', ru: 'спортивная лига' },
      { word: 'broadcast', transcription: '/ˈbrɔːdkæst/', ru: 'телевизионная трансляция' },
      { word: 'gather', transcription: '/ˈɡæðər/', ru: 'собираться вместе' },
    ],
  },
  {
    id: 8,
    roundNumber: 8,
    category: 'Cultural Tradition',
    sceneId: 8,
    prompt:
      'Every November, the President of the United States holds a humorous ceremony called the National Thanksgiving Turkey Presentation. What happens to the pardoned turkey?',
    options: [
      'It moves into the Oval Office as the official White House pet',
      'It retires safely to a peaceful farm to live out its life instead of becoming dinner',
      'It is flown to London as a diplomatic gift to the King',
      'It becomes the mascot of the Macy’s Parade for five years',
    ],
    correctIndex: 1,
    hint: 'The whole goal of Barnaby’s mission today is a calm, delicious, oven-free retirement!',
    factEn:
      'President George H. W. Bush gave the first official Presidential Pardon in 1989. Since then, two turkeys — the main bird and an alternate — are pardoned every year and sent to a cozy university farm or sanctuary where they enjoy retirement.',
    factRu:
      'Первое официальное президентское помилование провёл Джордж Буш — старший в 1989 году. С тех пор каждый год милуют сразу двух индеек (основную и запасную), после чего их отправляют на спокойную ферму или в заповедник, где они беззаботно живут на пенсии.',
    barnabyPromptQuote: 'THIS IS MY MOMENT! Read carefully — my retirement plan depends on it!',
    barnabyCorrectQuote: 'YES! Pack my sunglasses — a luxury countryside farm awaits!',
    barnabyWrongQuote: 'NOOO! Don’t mess up the pardon paperwork! I can smell rosemary and garlic!',
    keyWords: [
      { word: 'pardon', transcription: '/ˈpɑːrdən/', ru: 'помилование, прощение' },
      { word: 'ceremony', transcription: '/ˈserəmoʊni/', ru: 'церемония' },
      { word: 'retire', transcription: '/rɪˈtaɪər/', ru: 'уходить на покой / пенсию' },
      { word: 'sanctuary', transcription: '/ˈsæŋktʃueri/', ru: 'заповедник, приют' },
    ],
  },
  {
    id: 9,
    roundNumber: 9,
    category: 'Living English Idioms',
    sceneId: 9,
    prompt:
      'Your friend says: "I quit drinking soda COLD TURKEY," and after dinner says: "Whoa, I’m completely STUFFED!" What do these two real English idioms mean?',
    options: [
      'Ate frozen meat / got trapped inside a suitcase',
      'Started a diet very slowly / feeling bored at the table',
      'Cooked a cold sandwich / feeling freezing in the dining room',
      'Stopped a habit suddenly all at once / completely full after eating a lot',
    ],
    correctIndex: 3,
    hint: 'Think of a turkey filled with bread stuffing — and stopping a bad habit with zero slow steps!',
    factEn:
      '"To quit cold turkey" means stopping a bad habit suddenly and completely instead of slowly cutting down. "To be stuffed" is the most common Thanksgiving phrase — it comes from turkey stuffing and means you have eaten so much you cannot eat another bite!',
    factRu:
      'Идиома «to quit cold turkey» означает резко, в один момент завязать с вредной привычкой. А выражение «to be stuffed» (от слова stuffing — начинка для индейки) используют, когда человек настолько объелся, что больше не влезет ни кусочка!',
    barnabyPromptQuote: 'Idiom time! Careful — I get nervous whenever people use the word "stuffed"!',
    barnabyCorrectQuote: 'Brilliant English! You are fluent, and I am still happily un-stuffed!',
    barnabyWrongQuote: 'Brrr! Wrong idiom — I got goosebumps, and I’m not even a goose!',
    keyWords: [
      { word: 'stuffing', transcription: '/ˈstʌfɪŋ/', ru: 'начинка (для птицы)' },
      { word: 'habit', transcription: '/ˈhæbɪt/', ru: 'привычка' },
      { word: 'suddenly', transcription: '/ˈsʌdənli/', ru: 'внезапно, резко' },
      { word: 'to be stuffed', ru: 'объесться до отвала' },
    ],
  },
  {
    id: 10,
    roundNumber: 10,
    category: 'Living English Idioms',
    isDoublePoints: true,
    sceneId: 10,
    prompt:
      'FINAL ROUND (×2 POINTS!): Your manager closes the laptop and says, "Alright team, let’s stop joking around and TALK TURKEY." What is she asking you to do?',
    options: [
      'Speak directly, honestly, and seriously about the real business',
      'Order Thanksgiving dinner for the whole office immediately',
      'Make funny bird noises to relax before a presentation',
      'Postpone the project meeting until late November',
    ],
    correctIndex: 0,
    hint: 'Look at the contrast in the sentence: "stop joking around and..."',
    factEn:
      '"To talk turkey" is a classic American idiom meaning to speak frankly and get straight to serious business or negotiations. It became popular in the 1800s from a humorous folk story about dividing a turkey fairly — no small talk, just real facts!',
    factRu:
      '«To talk turkey» — классическая американская идиома, которая означает «говорить начистоту, перейти к делу, без лишней болтовни». Она появилась в XIX веке из шутливой байки про честный делёж индейки и до сих пор активно звучит в живом английском!',
    barnabyPromptQuote: 'DOUBLE POINTS FINALE! Let’s talk turkey — bring me home to the White House!',
    barnabyCorrectQuote: 'WE DID IT! Straight business, pure genius — pardon incoming!',
    barnabyWrongQuote: 'Uh-oh! Time to check my emergency parachute straps...',
    keyWords: [
      { word: 'idiom', transcription: '/ˈɪdiəm/', ru: 'идиома, устойчивое выражение' },
      { word: 'frankly', transcription: '/ˈfræŋkli/', ru: 'откровенно, начистоту' },
      { word: 'negotiate', transcription: '/nɪˈɡoʊʃieɪt/', ru: 'вести переговоры' },
      { word: 'get down to business', ru: 'перейти к делу' },
    ],
  },
];

export const IDIOM_FLASHCARDS: IdiomFlashcard[] = [
  {
    id: 'talk-turkey',
    idiom: 'To talk turkey',
    literalJoke: 'Sounds like: chatting with a bird',
    meaningEn: 'To speak honestly, directly, and get straight to serious business.',
    meaningRu: 'Говорить по делу, начистоту, без лишних слов',
    exampleEn: '"We’ve talked about the weather enough — let’s talk turkey about the budget."',
  },
  {
    id: 'cold-turkey',
    idiom: 'To quit cold turkey',
    literalJoke: 'Sounds like: leaving a chilled bird behind',
    meaningEn: 'To stop a habit completely and suddenly, with no gradual step-down.',
    meaningRu: 'Резко и полностью бросить привычку в один день',
    exampleEn: '"He quit checking his phone at midnight cold turkey and sleeps much better."',
  },
  {
    id: 'be-stuffed',
    idiom: 'To be stuffed',
    literalJoke: 'Sounds like: being filled with bread & herbs',
    meaningEn: 'To be completely full after eating a very big meal.',
    meaningRu: 'Объесться до отвала, быть абсолютно сытым',
    exampleEn: '"Thanks for the apple pie, Grandma, but I’m completely stuffed!"',
  },
  {
    id: 'count-blessings',
    idiom: 'To count your blessings',
    literalJoke: 'Thanksgiving bonus expression',
    meaningEn: 'To appreciate the good things, friends, and luck you already have in life.',
    meaningRu: 'Ценить то хорошее, что у тебя уже есть; быть благодарным судьбе',
    exampleEn: '"Thanksgiving is a great reminder to slow down and count your blessings."',
  },
];
