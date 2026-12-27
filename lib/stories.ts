import { LEO_COVER, LEO_PAGES } from './leos-images';
import { JOURNEY_COVER, JOURNEY_PAGES } from './journey-images';
import { BENTO_COVER, BENTO_PAGES } from './bento-images';
import { TOM_COVER, TOM_PAGES } from './tom-images';
import { PIZZA_COVER, PIZZA_PAGES } from './pizza-images';
import { LIBRARY_COVER, LIBRARY_PAGES } from './library-images';
export type GlossaryWord = {
  id: string;
  word: string;
  definition: string;
  example: string;
  pronunciation?: string;
};

export type TextSegment = {
  text: string;
  isWord?: boolean;
  wordId?: string;
};

export type PageData = {
  id: number;
  imageUrl: string;
  imageAlt: string;
  content: TextSegment[];
  rawText: string;
};

export type BookData = {
  id: string;
  title: string;
  description: string;
  author: string;
  coverImage: string;
  pages: PageData[];
  glossary: Record<string, GlossaryWord>;
};

export const stories: BookData[] = [
  {
    id: 'language-journey',
    title: 'The Language Journey',
    description: "Discover how learning a new language can open doors and connect you to people from all over the world.",
    author: 'Diego Danner',
    coverImage: JOURNEY_COVER,
    glossary: {
      baffled: {
        id: 'baffled',
        word: 'baffled',
        definition: 'Totally confused or puzzled.',
        example: 'Leo was baffled by the strange letters in the book.',
        pronunciation: '/ˈbæf.əld/',
      },
      intriguing: {
        id: 'intriguing',
        word: 'intriguing',
        definition: "Arousing one's curiosity or interest; fascinating.",
        example: 'The old dictionary was very intriguing to him.',
        pronunciation: '/ɪnˈtriː.ɡɪŋ/',
      },
      decipher: {
        id: 'decipher',
        word: 'decipher',
        definition: 'Succeed in understanding, interpreting, or identifying (something).',
        example: 'He tried to decipher the secret code of the new language.',
        pronunciation: '/dɪˈsaɪ.fər/',
      },
      hesitant: {
        id: 'hesitant',
        word: 'hesitant',
        definition: 'Tentative, unsure, or slow in acting or speaking.',
        example: 'Leo was hesitant to speak the new words at first.',
        pronunciation: '/ˈhez.ɪ.tənt/',
      },
      connection: {
        id: 'connection',
        word: 'connection',
        definition: 'A relationship in which a person, thing, or idea is linked or associated with something else.',
        example: 'They formed a strong connection despite speaking different native languages.',
        pronunciation: '/kəˈnek.ʃən/',
      },
      boundless: {
        id: 'boundless',
        word: 'boundless',
        definition: 'Unlimited; immense.',
        example: 'The world felt boundless to Leo now that he could communicate with more people.',
        pronunciation: '/ˈbaʊnd.ləs/',
      },
    },
    pages: [
      {
        id: 1,
        imageUrl: JOURNEY_PAGES[0],
        imageAlt: 'A young boy reading a book in a cozy room',
        content: [
          { text: "Leo lived in a small town. He loved reading, but sometimes he found books in languages he couldn't understand. He felt " },
          { text: 'baffled', isWord: true, wordId: 'baffled' },
          { text: ' by the strange words.' },
        ],
        rawText: "Leo lived in a small town. He loved reading, but sometimes he found books in languages he couldn't understand. He felt baffled by the strange words.",
      },
      {
        id: 2,
        imageUrl: JOURNEY_PAGES[1],
        imageAlt: 'A dusty old dictionary in an attic',
        content: [
          { text: 'One day, he found a dusty old dictionary in the attic. It was filled with strange symbols and letters. It was highly ' },
          { text: 'intriguing', isWord: true, wordId: 'intriguing' },
          { text: '.' },
        ],
        rawText: 'One day, he found a dusty old dictionary in the attic. It was filled with strange symbols and letters. It was highly intriguing.',
      },
      {
        id: 3,
        imageUrl: JOURNEY_PAGES[2],
        imageAlt: 'Boy writing down words in a notebook',
        content: [
          { text: 'He started learning a few words every day. "Hola", "Bonjour", "Ciao". It felt like a secret code he had to ' },
          { text: 'decipher', isWord: true, wordId: 'decipher' },
          { text: '.' },
        ],
        rawText: 'He started learning a few words every day. "Hola", "Bonjour", "Ciao". It felt like a secret code he had to decipher.',
      },
      {
        id: 4,
        imageUrl: JOURNEY_PAGES[3],
        imageAlt: 'A new family moving in next door',
        content: [
          { text: 'When a new family moved next door, they spoke a different language. Leo was ' },
          { text: 'hesitant', isWord: true, wordId: 'hesitant' },
          { text: ' at first, but he used his new words to say hello.' },
        ],
        rawText: 'When a new family moved next door, they spoke a different language. Leo was hesitant at first, but he used his new words to say hello.',
      },
      {
        id: 5,
        imageUrl: JOURNEY_PAGES[4],
        imageAlt: 'Kids laughing and sharing food',
        content: [
          { text: 'Their faces lit up! They shared food, stories, and laughter. Leo realized that language was a bridge, creating a beautiful ' },
          { text: 'connection', isWord: true, wordId: 'connection' },
          { text: '.' },
        ],
        rawText: 'Their faces lit up! They shared food, stories, and laughter. Leo realized that language was a bridge, creating a beautiful connection.',
      },
      {
        id: 6,
        imageUrl: JOURNEY_PAGES[5],
        imageAlt: 'A boy looking at a globe',
        content: [
          { text: 'From that day on, Leo knew that every new word he learned was a key to a new adventure. The world felt ' },
          { text: 'boundless', isWord: true, wordId: 'boundless' },
          { text: '.' },
        ],
        rawText: 'From that day on, Leo knew that every new word he learned was a key to a new adventure. The world felt boundless.',
      },
    ],
  },
  {
    id: 'leos-world',
    title: "Leo's Night of Star-Dust and Stories",
    description: "An interactive storybook about a boy discovering the magic of Grammy's house, featuring interactive vocabulary and text-to-speech.",
    author: 'Diego Danner',
    coverImage: LEO_COVER,
    glossary: {
      clutching: {
        id: 'clutching',
        word: 'clutching',
        definition: 'Grasping or holding tightly.',
        example: 'Leo stood on the front porch, clutching his blue suitcase.',
        pronunciation: '/ˈklʌtʃ.ɪŋ/',
      },
      swaying: {
        id: 'swaying',
        word: 'swaying',
        definition: 'Moving slowly or rhythmically backward and forward or from side to side.',
        example: 'The tall trees were swaying like giant hands in the wind.',
        pronunciation: '/ˈsweɪ.ɪŋ/',
      },
      creaked: {
        id: 'creaked',
        word: 'creaked',
        definition: 'Made a harsh, high-pitched sound when being moved.',
        example: 'Suddenly, the front door creaked open.',
        pronunciation: '/kriːkt/',
      },
      winking: {
        id: 'winking',
        word: 'winking',
        definition: 'Closing and opening one eye quickly, typically to indicate that something is a joke or a secret.',
        example: '"We aren\'t just making dessert," she whispered, winking at him.',
        pronunciation: '/ˈwɪŋ.kɪŋ/',
      },
      puffed: {
        id: 'puffed',
        word: 'puffed',
        definition: 'Moved or burst out in a small cloud.',
        example: 'A cloud of flour puffed up into the air.',
        pronunciation: '/pʌft/',
      },
      giggle: {
        id: 'giggle',
        word: 'giggle',
        definition: 'A light, silly, or nervous laugh.',
        example: 'He couldn\'t help it—he let out a giant giggle.',
        pronunciation: '/ˈɡɪɡ.əl/',
      },
      crackled: {
        id: 'crackled',
        word: 'crackled',
        definition: 'Made a series of slight snapping noises.',
        example: 'Its cover was worn and crackled when she opened it.',
        pronunciation: '/ˈkræk.əld/',
      },
      explorer: {
        id: 'explorer',
        word: 'explorer',
        definition: 'A person who travels in search of new places or to discover new things.',
        example: 'The house was a kingdom waiting for an explorer.',
        pronunciation: '/ɪkˈsplɔːr.ər/',
      },
      flicked: {
        id: 'flicked',
        word: 'flicked',
        definition: 'Turned something on or off with a quick movement.',
        example: 'When she flicked the switch, it glowed with a soft, amber light.',
        pronunciation: '/flɪkt/',
      },
    },
    pages: [
      {
        id: 1,
        imageUrl: LEO_PAGES[0],
        imageAlt: 'Leo standing on the porch with his blue suitcase',
        content: [
          { text: 'Leo stood on the front porch, ' },
          { text: 'clutching', isWord: true, wordId: 'clutching' },
          { text: ' his blue suitcase so hard his knuckles turned white. The night air felt big and chilly. "What if I miss my own bed?" he whispered to his shadow. Grammy\'s house always looked different at night, with the tall trees ' },
          { text: 'swaying', isWord: true, wordId: 'swaying' },
          { text: ' like giant hands.' },
        ],
        rawText: 'Leo stood on the front porch, clutching his blue suitcase so hard his knuckles turned white. The night air felt big and chilly. "What if I miss my own bed?" he whispered to his shadow. Grammy\'s house always looked different at night, with the tall trees swaying like giant hands.',
      },
      {
        id: 2,
        imageUrl: LEO_PAGES[1],
        imageAlt: 'Grammy Elspeth opening the door for Leo',
        content: [
          { text: 'Suddenly, the front door ' },
          { text: 'creaked', isWord: true, wordId: 'creaked' },
          { text: ' open, spilling a river of golden light onto the porch. There stood Grammy Elspeth, wearing her favorite fuzzy cardigan and a smile that looked like a warm hug. "Leo!" she cried joyfully. "You\'ve arrived just in time. The magic is about to start!"' },
        ],
        rawText: 'Suddenly, the front door creaked open, spilling a river of golden light onto the porch. There stood Grammy Elspeth, wearing her favorite fuzzy cardigan and a smile that looked like a warm hug. "Leo!" she cried joyfully. "You\'ve arrived just in time. The magic is about to start!"',
      },
      {
        id: 3,
        imageUrl: LEO_PAGES[2],
        imageAlt: 'Grammy handing Leo a wooden spoon in the kitchen',
        content: [
          { text: 'Inside, the kitchen smelled like cinnamon and secrets. Grammy Elspeth handed Leo a wooden spoon that was almost as long as his arm. "We aren\'t just making dessert," she whispered, ' },
          { text: 'winking', isWord: true, wordId: 'winking' },
          { text: ' at him. "We are baking Moon-Dusted Cookies. They only taste sweet if you bake them when the sun goes down."' },
        ],
        rawText: 'Inside, the kitchen smelled like cinnamon and secrets. Grammy Elspeth handed Leo a wooden spoon that was almost as long as his arm. "We aren\'t just making dessert," she whispered, winking at him. "We are baking Moon-Dusted Cookies. They only taste sweet if you bake them when the sun goes down."',
      },
      {
        id: 4,
        imageUrl: LEO_PAGES[3],
        imageAlt: 'Leo laughing as flour puffs into the air',
        content: [
          { text: 'Leo stirred the dough until his arms felt like jelly. When he tipped the jar of silver sugar, a cloud of flour ' },
          { text: 'puffed', isWord: true, wordId: 'puffed' },
          { text: ' up into the air, landing on his nose like snow. He couldn\'t help it—he let out a giant ' },
          { text: 'giggle', isWord: true, wordId: 'giggle' },
          { text: '. For a moment, he forgot all about his quiet bedroom back home.' },
        ],
        rawText: 'Leo stirred the dough until his arms felt like jelly. When he tipped the jar of silver sugar, a cloud of flour puffed up into the air, landing on his nose like snow. He couldn\'t help it—he let out a giant giggle. For a moment, he forgot all about his quiet bedroom back home.',
      },
      {
        id: 5,
        imageUrl: LEO_PAGES[4],
        imageAlt: 'Grammy and Leo reading a book in a velvet armchair',
        content: [
          { text: 'While the cookies baked, they moved to the living room and climbed into a big, velvet armchair. Grammy Elspeth pulled a heavy book from the shelf. Its cover was worn and ' },
          { text: 'crackled', isWord: true, wordId: 'crackled' },
          { text: ' when she opened it. "This," she said in a low, mysterious voice, "is the map to the Land of Whispers."' },
        ],
        rawText: 'While the cookies baked, they moved to the living room and climbed into a big, velvet armchair. Grammy Elspeth pulled a heavy book from the shelf. Its cover was worn and crackled when she opened it. "This," she said in a low, mysterious voice, "is the map to the Land of Whispers."',
      },
      {
        id: 6,
        imageUrl: LEO_PAGES[5],
        imageAlt: 'Leo looking at dragon shadows on the wall',
        content: [
          { text: 'As Grammy read, the shadows on the wall seemed to change. They didn\'t look like scary shapes anymore; they looked like the tall, friendly kings and dancing dragons from the story. Leo realized that Grammy\'s house wasn\'t just a house—it was a kingdom waiting for an ' },
          { text: 'explorer', isWord: true, wordId: 'explorer' },
          { text: '.' },
        ],
        rawText: 'As Grammy read, the shadows on the wall seemed to change. They didn\'t look like scary shapes anymore; they looked like the tall, friendly kings and dancing dragons from the story. Leo realized that Grammy\'s house wasn\'t just a house—it was a kingdom waiting for an explorer.',
      },
      {
        id: 7,
        imageUrl: LEO_PAGES[6],
        imageAlt: 'Leo hugging his bear in the dark hallway',
        content: [
          { text: 'But when the clock chimed for bedtime, the hallway looked very long and very dark. Leo hugged his stuffed bear, Barnaby, against his chest. "Grammy," he asked softly, "what if the dark is too big in the guest room?"' },
        ],
        rawText: 'But when the clock chimed for bedtime, the hallway looked very long and very dark. Leo hugged his stuffed bear, Barnaby, against his chest. "Grammy," he asked softly, "what if the dark is too big in the guest room?"',
      },
      {
        id: 8,
        imageUrl: LEO_PAGES[7],
        imageAlt: 'Grammy showing Leo a Star-Light Lantern',
        content: [
          { text: 'Grammy Elspeth reached into a wooden trunk and pulled out a small, glass lantern. When she ' },
          { text: 'flicked', isWord: true, wordId: 'flicked' },
          { text: ' the switch, it glowed with a soft, amber light. "This is a Star-Light Lantern," she explained. "It catches all the brave dreams and keeps them right by your pillow."' },
        ],
        rawText: 'Grammy Elspeth reached into a wooden trunk and pulled out a small, glass lantern. When she flicked the switch, it glowed with a soft, amber light. "This is a Star-Light Lantern," she explained. "It catches all the brave dreams and keeps them right by your pillow."',
      },
      {
        id: 9,
        imageUrl: LEO_PAGES[8],
        imageAlt: 'Leo sleeping peacefully with his bear and the lantern',
        content: [
          { text: 'Leo watched the golden light of the lantern dance on the ceiling. He felt like a knight resting after a great adventure. He wasn\'t nervous anymore; he was excited for the morning and the pancakes Grammy had promised. Before he knew it, he was fast asleep, dreaming of silver sugar and stars.' },
        ],
        rawText: 'Leo watched the golden light of the lantern dance on the ceiling. He felt like a knight resting after a great adventure. He wasn\'t nervous anymore; he was excited for the morning and the pancakes Grammy had promised. Before he knew it, he was fast asleep, dreaming of silver sugar and stars.',
      },
    ],
  },

  {
    id: 'bento-rainy-day',
    title: 'Bento and the Rainy Day Raft',
    description: 'Bento the capybara and his friend Lila turn a rainy day into a river adventure, rescuing a baby bird along the way.',
    author: 'Diego Danner',
    coverImage: BENTO_COVER,
    glossary: {
      riverbank: { id: 'riverbank', word: 'riverbank', definition: 'The land at the side of a river.', example: 'Bento lived on the riverbank, under a big tree.', pronunciation: '/ˈrɪv.ər.bæŋk/' },
      gathered: { id: 'gathered', word: 'gathered', definition: 'Came together in one place.', example: 'Dark clouds gathered over the river.', pronunciation: '/ˈɡæð.ərd/' },
      umbrella: { id: 'umbrella', word: 'umbrella', definition: 'A thing you hold over your head to stay dry in the rain.', example: 'Lila arrived with a big yellow umbrella.', pronunciation: '/ʌmˈbrel.ə/' },
      raft: { id: 'raft', word: 'raft', definition: 'A flat boat made of logs tied together.', example: 'They built a little raft from logs and rope.', pronunciation: '/ræft/' },
      floating: { id: 'floating', word: 'floating', definition: 'Moving gently on top of the water.', example: 'Soon they were floating down the river.', pronunciation: '/ˈfloʊ.tɪŋ/' },
      stranded: { id: 'stranded', word: 'stranded', definition: 'Stuck in a place and unable to leave.', example: 'A baby bird was stranded on a branch.', pronunciation: '/ˈstræn.dɪd/' },
      rainbow: { id: 'rainbow', word: 'rainbow', definition: 'A colorful arc in the sky after rain.', example: 'A rainbow appeared over the river.', pronunciation: '/ˈreɪn.boʊ/' },
      fireflies: { id: 'fireflies', word: 'fireflies', definition: 'Small insects that glow at night.', example: 'Fireflies began to glow around them.', pronunciation: '/ˈfaɪər.flaɪz/' },
    },
    pages: [
      {
        id: 1, imageUrl: BENTO_PAGES[0], imageAlt: 'Bento the capybara waking up by the river',
        content: [
          { text: 'Bento the capybara lived on the ' },
          { text: 'riverbank', isWord: true, wordId: 'riverbank' },
          { text: ', under a big, friendly tree. Every morning, the birds sang him awake. "What a perfect day!" he said, stretching his little legs.' },
        ],
        rawText: 'Bento the capybara lived on the riverbank, under a big, friendly tree. Every morning, the birds sang him awake. "What a perfect day!" he said, stretching his little legs.',
      },
      {
        id: 2, imageUrl: BENTO_PAGES[1], imageAlt: 'Dark clouds gathering over the river',
        content: [
          { text: 'But soon, dark clouds ' },
          { text: 'gathered', isWord: true, wordId: 'gathered' },
          { text: ' over the river. Plip! Plop! The first raindrops fell on Bento\'s nose. "Oh no," he whispered. "The river is rising!"' },
        ],
        rawText: 'But soon, dark clouds gathered over the river. Plip! Plop! The first raindrops fell on Bento\'s nose. "Oh no," he whispered. "The river is rising!"',
      },
      {
        id: 3, imageUrl: BENTO_PAGES[2], imageAlt: 'Lila arriving with a yellow umbrella',
        content: [
          { text: '"Bento!" called a happy voice. It was Lila, his best friend, splashing through the puddles in her yellow boots. She held a big ' },
          { text: 'umbrella', isWord: true, wordId: 'umbrella' },
          { text: ' over them both. "Rainy days are adventure days!" she laughed.' },
        ],
        rawText: '"Bento!" called a happy voice. It was Lila, his best friend, splashing through the puddles in her yellow boots. She held a big umbrella over them both. "Rainy days are adventure days!" she laughed.',
      },
      {
        id: 4, imageUrl: BENTO_PAGES[3], imageAlt: 'Bento and Lila building a raft',
        content: [
          { text: 'Together, they tied logs with rope and built a little ' },
          { text: 'raft', isWord: true, wordId: 'raft' },
          { text: '. Bento pushed with his strong legs. Lila pulled the rope tight. "Ready, Captain Bento?" she asked.' },
        ],
        rawText: 'Together, they tied logs with rope and built a little raft. Bento pushed with his strong legs. Lila pulled the rope tight. "Ready, Captain Bento?" she asked.',
      },
      {
        id: 5, imageUrl: BENTO_PAGES[4], imageAlt: 'Floating on the raft in gentle rain',
        content: [
          { text: 'Soon they were ' },
          { text: 'floating', isWord: true, wordId: 'floating' },
          { text: ' down the river, laughing in the gentle rain. The ducks swam beside them like a parade. "Faster, faster!" giggled Lila.' },
        ],
        rawText: 'Soon they were floating down the river, laughing in the gentle rain. The ducks swam beside them like a parade. "Faster, faster!" giggled Lila.',
      },
      {
        id: 6, imageUrl: BENTO_PAGES[5], imageAlt: 'Rescuing a baby bird',
        content: [
          { text: 'Suddenly, Bento heard a tiny cry. A baby bird was ' },
          { text: 'stranded', isWord: true, wordId: 'stranded' },
          { text: ' on a branch in the water. "Don\'t worry, little one," said Lila softly, reaching out her hand. "We\'ve got you."' },
        ],
        rawText: 'Suddenly, Bento heard a tiny cry. A baby bird was stranded on a branch in the water. "Don\'t worry, little one," said Lila softly, reaching out her hand. "We\'ve got you."',
      },
      {
        id: 7, imageUrl: BENTO_PAGES[6], imageAlt: 'Rainbow over the river',
        content: [
          { text: 'The rain stopped, and a beautiful ' },
          { text: 'rainbow', isWord: true, wordId: 'rainbow' },
          { text: ' appeared over the river. The baby bird flew up to its mother in the tree. "You did it!" cheered Lila, clapping her hands.' },
        ],
        rawText: 'The rain stopped, and a beautiful rainbow appeared over the river. The baby bird flew up to its mother in the tree. "You did it!" cheered Lila, clapping her hands.',
      },
      {
        id: 8, imageUrl: BENTO_PAGES[7], imageAlt: 'Sunset picnic with fireflies',
        content: [
          { text: 'That evening, they shared sweet oranges under the big tree while ' },
          { text: 'fireflies', isWord: true, wordId: 'fireflies' },
          { text: ' began to glow. "See?" smiled Lila. "A rainy day can be the best day of all."' },
        ],
        rawText: 'That evening, they shared sweet oranges under the big tree while fireflies began to glow. "See?" smiled Lila. "A rainy day can be the best day of all."',
      },
    ],
  },

  {
    id: 'toms-first-day',
    title: "Tom's First Day at Creamy Goodness",
    description: "Tom starts his first job at an ice cream shop called Creamy Goodness — nervous, excited, and ready to scoop!",
    author: 'Diego Danner',
    coverImage: TOM_COVER,
    glossary: {
      hired: { id: 'hired', word: 'hired', definition: 'Given a job.', example: 'Tom just got hired at the ice cream shop.', pronunciation: '/ˈhaɪərd/' },
      nervous: { id: 'nervous', word: 'nervous', definition: 'Worried and a little afraid.', example: 'Tom was nervous on his first day.', pronunciation: '/ˈnɜːr.vəs/' },
      task: { id: 'task', word: 'task', definition: 'A job you have to do.', example: 'His first task was to open the shop.', pronunciation: '/tæsk/' },
      prepare: { id: 'prepare', word: 'prepare', definition: 'To get something ready.', example: 'He had to prepare the ice cream.', pronunciation: '/prɪˈpeər/' },
      customers: { id: 'customers', word: 'customers', definition: 'People who buy things in a shop.', example: 'He set up the tables for the customers.', pronunciation: '/ˈkʌs.tə.mərz/' },
      equipment: { id: 'equipment', word: 'equipment', definition: 'The tools and machines you use for a job.', example: 'Tom cleaned all the equipment.', pronunciation: '/ɪˈkwɪp.mənt/' },
      coworkers: { id: 'coworkers', word: 'coworkers', definition: 'People who work with you.', example: 'His coworkers helped him get ready.', pronunciation: '/ˈkoʊˌwɜːr.kərz/' },
      scooped: { id: 'scooped', word: 'scooped', definition: 'Picked up with a spoon-like tool.', example: 'Tom scooped the ice cream for the customers.', pronunciation: '/skuːpt/' },
    },
    pages: [
      { id: 1, imageUrl: TOM_PAGES[0], imageAlt: 'Tom walking to the ice cream shop',
        content: [
          { text: 'Tom just got ' },
          { text: 'hired', isWord: true, wordId: 'hired' },
          { text: ' at the ice cream shop. It was called Creamy Goodness, and it was only a five-minute walk from his house. Today was his first day on the job!' },
        ],
        rawText: 'Tom just got hired at the ice cream shop. It was called Creamy Goodness, and it was only a five-minute walk from his house. Today was his first day on the job!',
      },
      { id: 2, imageUrl: TOM_PAGES[1], imageAlt: 'Tom arriving early, nervous and excited',
        content: [
          { text: 'Tom was ' },
          { text: 'nervous', isWord: true, wordId: 'nervous' },
          { text: '. He was also excited! He showed up in his new uniform, and he was early. He wanted to make a good impression.' },
        ],
        rawText: 'Tom was nervous. He was also excited! He showed up in his new uniform, and he was early. He wanted to make a good impression.',
      },
      { id: 3, imageUrl: TOM_PAGES[2], imageAlt: 'Tom opening the shop',
        content: [
          { text: 'His first ' },
          { text: 'task', isWord: true, wordId: 'task' },
          { text: ' was to open the shop. Tom unlocked the door, turned on the lights, and flipped the sign. The little shop woke up with the morning sun.' },
        ],
        rawText: 'His first task was to open the shop. Tom unlocked the door, turned on the lights, and flipped the sign. The little shop woke up with the morning sun.',
      },
      { id: 4, imageUrl: TOM_PAGES[3], imageAlt: 'Tom preparing the ice cream',
        content: [
          { text: 'Next, he had to ' },
          { text: 'prepare', isWord: true, wordId: 'prepare' },
          { text: ' the ice cream. Strawberry, chocolate, mint, and mango — so many colors! Tom lined up every flavor, ready for the customers.' },
        ],
        rawText: 'Next, he had to prepare the ice cream. Strawberry, chocolate, mint, and mango — so many colors! Tom lined up every flavor, ready for the customers.',
      },
      { id: 5, imageUrl: TOM_PAGES[4], imageAlt: 'Tom setting up tables and chairs',
        content: [
          { text: 'Then Tom set up the tables and the chairs for the ' },
          { text: 'customers', isWord: true, wordId: 'customers' },
          { text: '. One, two, three, four tables — all clean, all straight, all waiting for happy families.' },
        ],
        rawText: 'Then Tom set up the tables and the chairs for the customers. One, two, three, four tables — all clean, all straight, all waiting for happy families.',
      },
      { id: 6, imageUrl: TOM_PAGES[5], imageAlt: 'Tom cleaning the equipment',
        content: [
          { text: 'He also had to clean all the ' },
          { text: 'equipment', isWord: true, wordId: 'equipment' },
          { text: '. Tom wiped the counter until it sparkled. He had to make sure everything was ready.' },
        ],
        rawText: 'He also had to clean all the equipment. Tom wiped the counter until it sparkled. He had to make sure everything was ready.',
      },
      { id: 7, imageUrl: TOM_PAGES[6], imageAlt: 'The manager and coworkers helping Tom',
        content: [
          { text: 'His manager helped him get ready, and his ' },
          { text: 'coworkers', isWord: true, wordId: 'coworkers' },
          { text: ' helped too. "You are doing great, Tom!" they said. Tom smiled. He was not alone.' },
        ],
        rawText: 'His manager helped him get ready, and his coworkers helped too. "You are doing great, Tom!" they said. Tom smiled. He was not alone.',
      },
      { id: 8, imageUrl: TOM_PAGES[7], imageAlt: 'Tom scooping ice cream as cashier',
        content: [
          { text: 'All day, Tom worked as a cashier and ' },
          { text: 'scooped', isWord: true, wordId: 'scooped' },
          { text: ' the ice cream. Scoop, smile, scoop, smile! At the end of the day, Tom knew one thing for sure: he loved his job.' },
        ],
        rawText: 'All day, Tom worked as a cashier and scooped the ice cream. Scoop, smile, scoop, smile! At the end of the day, Tom knew one thing for sure: he loved his job.',
      },
    ],
  },

  {
    id: 'pizza-delivery',
    title: 'Pizza Delivery',
    description: "Tom is hungry — and very lazy. So he orders a pizza and waits... and waits... on the couch.",
    author: 'Diego Danner',
    coverImage: PIZZA_COVER,
    glossary: {
      hungry: { id: 'hungry', word: 'hungry', definition: 'Wanting to eat.', example: 'Tom was hungry, but lazy too.', pronunciation: '/ˈhʌŋ.ɡri/' },
      leftovers: { id: 'leftovers', word: 'leftovers', definition: 'Food that remains from an earlier meal.', example: 'He didn\'t want to heat up leftovers.', pronunciation: '/ˈleftˌoʊ.vərz/' },
      ordered: { id: 'ordered', word: 'ordered', definition: 'Asked for something to be brought or made.', example: 'He ordered a small pizza.', pronunciation: '/ˈɔːr.dərd/' },
      waited: { id: 'waited', word: 'waited', definition: 'Stayed until something happened.', example: 'He waited for the pizza to arrive.', pronunciation: '/ˈweɪ.tɪd/' },
      doorbell: { id: 'doorbell', word: 'doorbell', definition: 'A bell at the door that visitors ring.', example: 'He heard the doorbell ring.', pronunciation: '/ˈdɔːr.bel/' },
      smelled: { id: 'smelled', word: 'smelled', definition: 'Had a particular odor.', example: 'The pizza smelled so good.', pronunciation: '/smeld/' },
      tip: { id: 'tip', word: 'tip', definition: 'Extra money you give for good service.', example: 'He gave him a good tip.', pronunciation: '/tɪp/' },
      full: { id: 'full', word: 'full', definition: 'Having eaten enough.', example: 'He was full and happy.', pronunciation: '/fʊl/' },
    },
    pages: [
      { id: 1, imageUrl: PIZZA_PAGES[0], imageAlt: 'Tom hungry and lazy on the couch',
        content: [
          { text: 'Tom was ' },
          { text: 'hungry', isWord: true, wordId: 'hungry' },
          { text: ', but he was lazy too. His stomach went rumble, rumble, rumble. "I want pizza," he said to the ceiling.' },
        ],
        rawText: 'Tom was hungry, but he was lazy too. His stomach went rumble, rumble, rumble. "I want pizza," he said to the ceiling.',
      },
      { id: 2, imageUrl: PIZZA_PAGES[1], imageAlt: 'Tom too lazy to cook',
        content: [
          { text: 'He didn\'t want to cook. He didn\'t want to go to a restaurant. He didn\'t even want to heat up ' },
          { text: 'leftovers', isWord: true, wordId: 'leftovers' },
          { text: '! Cooking was too much work.' },
        ],
        rawText: 'He didn\'t want to cook. He didn\'t want to go to a restaurant. He didn\'t even want to heat up leftovers! Cooking was too much work.',
      },
      { id: 3, imageUrl: PIZZA_PAGES[2], imageAlt: 'Tom ordering pizza online',
        content: [
          { text: 'Then Tom had a great idea. He decided to have a pizza delivered to him. He went on a pizza website and ' },
          { text: 'ordered', isWord: true, wordId: 'ordered' },
          { text: ' a small pizza. Click! Done!' },
        ],
        rawText: 'Then Tom had a great idea. He decided to have a pizza delivered to him. He went on a pizza website and ordered a small pizza. Click! Done!',
      },
      { id: 4, imageUrl: PIZZA_PAGES[3], imageAlt: 'Tom waiting for the pizza',
        content: [
          { text: 'Then Tom ' },
          { text: 'waited', isWord: true, wordId: 'waited' },
          { text: ' for the pizza to arrive. He waited on the couch. He waited and waited. His stomach rumbled louder and louder.' },
        ],
        rawText: 'Then Tom waited for the pizza to arrive. He waited on the couch. He waited and waited. His stomach rumbled louder and louder.',
      },
      { id: 5, imageUrl: PIZZA_PAGES[4], imageAlt: 'The doorbell ringing',
        content: [
          { text: 'Later, he heard the ' },
          { text: 'doorbell', isWord: true, wordId: 'doorbell' },
          { text: ' ring. Ding-dong! But Tom was too lazy to get up at first. "Five more minutes," he mumbled into the cushion.' },
        ],
        rawText: 'Later, he heard the doorbell ring. Ding-dong! But Tom was too lazy to get up at first. "Five more minutes," he mumbled into the cushion.',
      },
      { id: 6, imageUrl: PIZZA_PAGES[5], imageAlt: 'Tom opening the door',
        content: [
          { text: 'After five minutes, Tom finally got up and opened the door. The pizza ' },
          { text: 'smelled', isWord: true, wordId: 'smelled' },
          { text: ' so good! His eyes went wide. "Finally!" he cried.' },
        ],
        rawText: 'After five minutes, Tom finally got up and opened the door. The pizza smelled so good! His eyes went wide. "Finally!" he cried.',
      },
      { id: 7, imageUrl: PIZZA_PAGES[6], imageAlt: 'Tom paying the delivery man',
        content: [
          { text: 'Tom paid the delivery man, and he gave him a good ' },
          { text: 'tip', isWord: true, wordId: 'tip' },
          { text: ' too. "Thank you!" said the delivery man with a big smile.' },
        ],
        rawText: 'Tom paid the delivery man, and he gave him a good tip too. "Thank you!" said the delivery man with a big smile.',
      },
      { id: 8, imageUrl: PIZZA_PAGES[7], imageAlt: 'Tom eating the whole pizza',
        content: [
          { text: 'Tom sat back down on the couch and ate the whole pizza. Every slice! At last, he patted his belly. He was ' },
          { text: 'full', isWord: true, wordId: 'full' },
          { text: ' — and very, very happy.' },
        ],
        rawText: 'Tom sat back down on the couch and ate the whole pizza. Every slice! At last, he patted his belly. He was full — and very, very happy.',
      },
    ],
  },

  {
    id: 'borrowing-books',
    title: 'Borrowing Books from the Library',
    description: "Daniel needs books on penguins — ten of them! Good thing the library lets him borrow them all.",
    author: 'Diego Danner',
    coverImage: LIBRARY_COVER,
    glossary: {
      borrow: { id: 'borrow', word: 'borrow', definition: 'To take something for a time and give it back later.', example: 'He needs to borrow books on penguins.', pronunciation: '/ˈbɑːr.oʊ/' },
      movies: { id: 'movies', word: 'movies', definition: 'Films you watch for fun.', example: 'The library has movies and CDs too.', pronunciation: '/ˈmuː.viz/' },
      waste: { id: 'waste', word: 'waste', definition: 'A bad use of money or time.', example: 'He thinks books are a waste of money.', pronunciation: '/weɪst/' },
      application: { id: 'application', word: 'application', definition: 'A form you fill out to ask for something.', example: 'He fills out the application.', pronunciation: '/ˌæp.ləˈkeɪ.ʃən/' },
      signs: { id: 'signs', word: 'signs', definition: 'Writes his name on a document.', example: 'He signs his name at the bottom.', pronunciation: '/saɪnz/' },
      penguins: { id: 'penguins', word: 'penguins', definition: 'Black and white birds that swim and cannot fly.', example: 'He borrows ten books on penguins.', pronunciation: '/ˈpeŋ.ɡwɪnz/' },
      scans: { id: 'scans', word: 'scans', definition: 'Passes a book over a machine to read its code.', example: 'The librarian scans the books.', pronunciation: '/skænz/' },
      home: { id: 'home', word: 'home', definition: 'The place where you live.', example: 'He takes the books home.', pronunciation: '/hoʊm/' },
    },
    pages: [
      { id: 1, imageUrl: LIBRARY_PAGES[0], imageAlt: 'Daniel going to the library',
        content: [
          { text: 'Daniel goes to the library. He needs to ' },
          { text: 'borrow', isWord: true, wordId: 'borrow' },
          { text: ' books on penguins. Penguins, penguins, penguins — Daniel loves penguins!' },
        ],
        rawText: 'Daniel goes to the library. He needs to borrow books on penguins. Penguins, penguins, penguins — Daniel loves penguins!',
      },
      { id: 2, imageUrl: LIBRARY_PAGES[1], imageAlt: 'All types of books, movies and CDs',
        content: [
          { text: 'The library has all types of books. Big books, small books, funny books, and serious books. The library has ' },
          { text: 'movies', isWord: true, wordId: 'movies' },
          { text: ' and CDs too!' },
        ],
        rawText: 'The library has all types of books. Big books, small books, funny books, and serious books. The library has movies and CDs too!',
      },
      { id: 3, imageUrl: LIBRARY_PAGES[2], imageAlt: 'Daniel does not buy many books',
        content: [
          { text: 'Dan doesn\'t have books on penguins at home. He actually doesn\'t buy that many books. He thinks books are a ' },
          { text: 'waste', isWord: true, wordId: 'waste' },
          { text: ' of money. Why buy books when you can borrow them from the library?' },
        ],
        rawText: 'Dan doesn\'t have books on penguins at home. He actually doesn\'t buy that many books. He thinks books are a waste of money. Why buy books when you can borrow them from the library?',
      },
      { id: 4, imageUrl: LIBRARY_PAGES[3], imageAlt: 'Filling out the application',
        content: [
          { text: 'But first, he has to make a library card. He fills out his information on the ' },
          { text: 'application', isWord: true, wordId: 'application' },
          { text: '. Name, address, phone number — easy!' },
        ],
        rawText: 'But first, he has to make a library card. He fills out his information on the application. Name, address, phone number — easy!',
      },
      { id: 5, imageUrl: LIBRARY_PAGES[4], imageAlt: 'Signing his name',
        content: [
          { text: 'The application asks basic questions. At the end, Daniel ' },
          { text: 'signs', isWord: true, wordId: 'signs' },
          { text: ' his name at the bottom. "Now you are a member!" says the librarian.' },
        ],
        rawText: 'The application asks basic questions. At the end, Daniel signs his name at the bottom. "Now you are a member!" says the librarian.',
      },
      { id: 6, imageUrl: LIBRARY_PAGES[5], imageAlt: 'Ten books on penguins',
        content: [
          { text: 'Daniel borrows 10 books on ' },
          { text: 'penguins', isWord: true, wordId: 'penguins' },
          { text: '. One, two, three... ten! The pile is almost taller than him. Wobble, wobble!' },
        ],
        rawText: 'Daniel borrows 10 books on penguins. One, two, three... ten! The pile is almost taller than him. Wobble, wobble!',
      },
      { id: 7, imageUrl: LIBRARY_PAGES[6], imageAlt: 'The checkout desk',
        content: [
          { text: 'He goes to the checkout desk. The librarian ' },
          { text: 'scans', isWord: true, wordId: 'scans' },
          { text: ' the books. Beep! Beep! Beep! One by one, all ten books are his — for two whole weeks.' },
        ],
        rawText: 'He goes to the checkout desk. The librarian scans the books. Beep! Beep! Beep! One by one, all ten books are his — for two whole weeks.',
      },
      { id: 8, imageUrl: LIBRARY_PAGES[7], imageAlt: 'Reading at home',
        content: [
          { text: 'Daniel takes the books ' },
          { text: 'home', isWord: true, wordId: 'home' },
          { text: ' and reads all afternoon. In his imagination, penguins waddle around his living room. Borrowing books is the best idea ever!' },
        ],
        rawText: 'Daniel takes the books home and reads all afternoon. In his imagination, penguins waddle around his living room. Borrowing books is the best idea ever!',
      },
    ],
  },
];
