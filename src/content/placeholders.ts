import type {
  GalleryItem,
  ReasonCardItem,
  ReassuranceNote,
  TimelineItem,
  WishItem,
} from '../types/content';

/*
 * Temporary Development Placeholders (Phase 7 / Pre-Content Integration)
 * ----------------------------------------------------------------------
 * Every entry below is intentionally labelled as a placeholder token so
 * personal material can replace it cleanly in Phase 8 without touching JSX.
 * Do not ship unresolved tokens.
 */

export const COVER_PHOTO = {
  src: '/images/magazine_cover.jpeg',
  placeholderToken: '[YOUR PHOTO HERE]',
  label: 'Couple cover photograph',
  alt: 'Zuv and Idiot Sweetheart smiling together in the cover photograph',
  caption: 'Love looks good on us',
  creatorCredit: 'Faru',
  aspect: 'landscape' as const,
  objectPosition: '50% 20%',
  intro:
    "Happy New Year, myon zuv. I don't know what this new year has planned for us, but I genuinely wish it brings you happiness, success, good health, and everything your heart wishes for. No matter what changes, I hope you never stop smiling.",
};

export const LETTER_CONTENT = {
  scriptAccent: 'From my heart to yours',
  intro: 'Open the envelope to read this letter.',
  envelopeTitle: 'For uh my sweetheart',
  blocks: [
    'Welllll, my loveeeee.',
    'What a year it was. Full of ups and downs, and so many little moments that I wish I could relive.',
    "It started with a lottt of our coffee dates (which weren't really dates yet). We'd sit together, talk about life, our futures, our fears and insecurities, all over a cup of coffee. One of my favourite parts was always uh telling me about our religion, offering me new perspectives, and, of course, biology. I don't think I realised back then just how much those little conversations would come to mean to me.",
    'Ahhh, when it all started. Our first unofficial date, the confession, anddddd uh saying, "call me mai jag raha hu... Poori raat jagta rahunga agr janga pada to kyuki mujhe baat krni h." I wanted to screammm.',
    'And then, uh became mine and I became yours.',
    'Uh gave me so much peace and safety. Uh gave me a place where I could simply be myself. Uh never let my shine dim. Instead, uh became my sun. Kabhi kabhi to samajh nahi aata ki har taraf tum ho ya saara Jahan tum ho.',
    "Being with uh every day became so, so important to me. Your presence slowly became such a natural part of my life that when we went away for holidays, I experienced what it actually meant to miss someone. Our video calls, especially when you'd give me virtual tours, were honestly the best part of my day.",
    'Then we came back to college, and every college event we escaped together became one of my favourite memories. The way uh held my hand for the first time.... I still remember that feeling. I literally had goosebumps.',
    "And our first hug. Do uh remember when it happened? When we went to Studio XO, down on the ground floor. It felt magical, and ever since then, I've become so addicted to your hugs.",
    "And our first kiss. How nervous we were on those stairs, neither of us knowing how to do it correctly and both of us afraid someone might see us. Honestly, all of it ... every little awkward, nervous, magical moment ......I wouldn't trade for anything.",
    'And then there were all the tough times. All those moments when things felt hopeless, when things became difficult for us, and when we had our arguments and lows. But we made it through. Uh were there, I was there, and here we are.',
    'Our recent regular chai dates, your hand on my back, seeing your beautiful smile every day!!!!! Ahhhhh these little things became such a beautiful part of my routine. Especially these last few days were magic. Uh making me flowers and that piggy back rideeeeee and how can I forget Prometheus.',
    'This year was different, and it was uh who made it different. All the conversations that never felt long enough, all the memories I never knew I would hold so close, and all those ordinary days that somehow became extraordinary. Slowly, your presence became home to me.',
    "I know I haven't been the best partner this year, and I know I've hurt uh a lot. I wish I had handled certain things differently. But I hope uh know how much I genuinely love having uh in my life. You've become such a beautiful part of my everyday existence. I find so much happiness in simply doing life with uh.",
    "And if I haven't told uh enough, I am so, so proud of uh. I see the effort uh put into all the responsibilities uh take and I hope uh never doubt how much I admire uh. You've grown so, so much as a person, and I hope uh recognise that too. I will always be one of your biggest cheerleaders.",
    "I hope uh never feel like uh have to pretend around me. Uh can tell me when you're struggling, when you're scared, when uh don't have the answers and when life feels overwhelming. I want to know all the versions of uh, not just the ones that have everything together. Uh don't always have to be strong around me. Uh can simply be uh.",
    "I hope this year is kinder to uh and everything you've been working towards finally falls into place. I hope your mind is at peace and uh get the beautiful life uh deserve. When I look at uh, I see your strength, patience, and how hard uh work, even on the toughest days. I admire uh more than uh know, and I want to see uh achieve everything uh dream of. I'll always be right here, cheering uh on. I've got your back, always, and I hope uh never forget how deeply I love and appreciate uh.",
    'And for the next year, I want us to discover even newer versions of each other. I hope we keep making memories, finding reasons to laugh, having our little chai dates, stealing moments together and choosing each other through all the different versions of life.',
    "Here's to another year of us, my love. More conversations, more coffee, more chai, more hugs, more kisses, more laughter, more adventures and a whole lot more memories.",
  ],
  signature: 'Yours Faru',
};

export const GALLERY_CONTENT = {
  scriptAccent: 'some magical moments',
  intro: 'Click on each photo',
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'mem-1',
    src: '/images/couple_photo.jpeg',
    placeholderToken: '[YOUR PHOTO HERE — 01]',
    label: 'Our Favourite Weird Picture',
    title: 'Our Favourite Weird Picture',
    alt: 'Zuv and Faru taking their favourite weird selfie together at RK Auditorium, her head resting on his shoulder',
    caption: 'Our favourite weird little picture.',
    personalNote:
      'My head and your shoulder will always be the perfect combination.',
    annotation: 'My forever safety net.',
    aspect: 'portrait',
    objectPosition: '50% 45%',
    objectFit: 'cover',
    variant: 'photo',
    tilt: '-1.4deg',
  },
  {
    id: 'mem-2',
    src: '/images/individual_portrait.jpeg',
    placeholderToken: '[YOUR PHOTO HERE — 02]',
    label: 'His Cutest Pictures',
    title: 'His Cutest Pictures',
    alt: 'A cute close-up portrait of Zuv making a puppy face with an exaggerated lower lip pout',
    caption: 'Professional heart thief. Unprofessional pout.',
    personalNote:
      'Your cutest pictures randomly brighten my day, and that little puppy face gets me every single time.',
    aspect: 'landscape',
    objectPosition: '18% 50%',
    objectFit: 'cover',
    variant: 'photo',
    tilt: '2.1deg',
  },
  {
    id: 'mem-3',
    src: '/images/conversation_screenshot.jpeg',
    placeholderToken: '[CONVERSATION SCREENSHOT — 03]',
    label: 'Before We Even Started Dating',
    title: 'Before We Even Started Dating',
    alt: 'Screenshot of an early conversation where he says he enjoys her annoying him and that imagining life without it is terrifying',
    caption: 'A warning he willingly signed up for.',
    personalNote:
      "Here's to me annoying you for yet another year. And many, many more.",
    aspect: 'square',
    objectFit: 'contain',
    variant: 'screenshot',
    tilt: '-0.9deg',
  },
  {
    id: 'mem-4',
    src: '/images/Favourite_moment.jpeg',
    placeholderToken: '[YOUR PHOTO HERE — 04]',
    label: 'One of My Favourite Days',
    title: 'One of My Favourite Days',
    alt: 'Collage from a planned date featuring food on top and boating photos at Moti Jheel below',
    caption: "A day I'd happily relive a thousand times.",
    personalNote:
      'You planned the day, we chased good food, somehow ended up boating at Moti Jheel, and the wind made everything feel magical.',
    annotation: 'The wind, the water, and my favourite person.',
    aspect: 'portrait',
    objectFit: 'contain',
    variant: 'feature',
    tilt: '0.6deg',
  },
  {
    id: 'mem-5',
    src: '/images/coffee_date.jpeg',
    placeholderToken: '[YOUR PHOTO HERE — 05]',
    label: 'Our Study Date',
    title: 'Our Study Date',
    alt: 'Two coffees side by side on a warm wooden table during a study date',
    caption: 'Studying was the plan. Spending time with you was the highlight.',
    personalNote:
      'We did study. We also talked, made a hundred little memories and probably got distracted more times than we should have.',
    annotation:
      'Same table, two coffees, and a million conversations. One more, please?',
    aspect: 'landscape',
    objectPosition: '48% 58%',
    objectFit: 'cover',
    variant: 'photo',
    tilt: '-1.2deg',
  },
  {
    id: 'mem-6',
    src: '/images/piggy_back.jpeg',
    placeholderToken: '[YOUR PHOTO HERE — 06]',
    label: 'The Piggyback Incident',
    title: 'The Piggyback Incident',
    alt: 'Faru and Zuv laughing together during a candid piggyback ride',
    caption:
      "That piggyback ride was SO much fun. We couldn't stop laughing, even though people kept coming and interrupting our little moment. You definitely owe me many more piggyback rides nd next time i am giving uh one too. And next time, hopefully, nobody interrupts us. 😭",
    aspect: 'portrait',
    objectPosition: '50% 42%',
    objectFit: 'cover',
    variant: 'photo',
    tilt: '1.3deg',
  },
];

export const ART_OF_LOVING_CONTENT = {
  scriptAccent: 'the many ways you shine',
};

export const REASON_CARDS: ReasonCardItem[] = [
  {
    id: 'r1',
    number: '01',
    prompt: 'The Way You See People',
    paragraphs: [
      "My love, one thing that I genuinely admire about you, and I don't think I've ever told you this, is the way you see people. You don't judge someone by how they look, and you don't let others do it either. It literally makes you a ray of sunshine on a cold winter day. I hope you never lose it.",
    ],
  },
  {
    id: 'r2',
    number: '02',
    prompt: 'Your Quiet Ways of Loving Me',
    paragraphs: [
      "You might think I haven't noticed this because I've never said it out loud, but I really love what you do when I'm upset. The way you distract me by talking about something else, making me laugh or sharing completely unrelated things. And when you're not on a call with me, you send me cute, beautiful little moments of us until I feel better.",
      "And you know what the best part is? You're so subtle about it nd never make a big deal out of it. It really makes me feel so loved.",
    ],
  },
  {
    id: 'r3',
    number: '03',
    prompt: 'Your Curious Little Mind',
    paragraphs: [
      "You know, you might think that the movies you watch are boring to me, but they're really not. And it's not just movies. I love how you're interested in so many niche things, whether it's history, religion, politics or literally anything that catches your attention. I find it so interesting how curious you are about things, and I love getting to see the world through your perspective. So please, never assume that uh are boring !!",
    ],
  },
  {
    id: 'r4',
    number: '04',
    prompt: 'The Way You Get Passionate About Things',
    paragraphs: [
      "Ahhh I really love how invested you get in things that matter to you. Like when you're editing, you pay attention to the tiniest details, and you keep working on something until it feels just right. You don't just do things for the sake of getting them done. You genuinely want to do them well, and I love how much effort you're willing to put in. Even the little details that other people might not notice, you do. And I hope you never lose that part of yourself.",
    ],
  },
  {
    id: 'r5',
    number: '05',
    prompt: 'Your Little Earring and Bracelet Moments',
    paragraphs: [
      "Okay, this is something I don't think I've ever told you, but I find it so, so cute. The way you randomly touch your ear to check if your earring is still there, or start fidgeting with your bracelet. And especially the way you get excited about your earring, almost like a little child. 😭 I don't know why, but these tiny little things make me smile so much. You probably don't even realise you're doing them, but I notice. And I find them adorable.",
    ],
  },
  {
    id: 'r6',
    number: '06',
    prompt: 'My Favourite Person to Do Nothing With',
    paragraphs: [
      "You are genuinely my favourite person to do nothing with. Even when I want to study, I just want you sitting beside me while I do it. Or when I want to scroll through my phone, I still want you right there next to me. I love when we talk about random things, share stories, laugh, or just hang out together. I don't need us to have some exciting plan every time we meet.",
      "Your presence is just so warm and comforting to me. I don't know how to explain it, but somehow, even the most random parts of an ordinary day become so much better when I get to share them with you. ❤️",
    ],
  },
];

export const REASSURANCE_CONTENT = {
  scriptAccent: 'Take a deep breath.',
  intro: "For when I'm not physically around.",
  introNote: 'A calm space reserved for a reassuring note on difficult days.',
  revealLabel: 'Read Quiet Note',
};

export const REASSURANCE_NOTES: ReassuranceNote[] = [
  {
    id: 'n1',
    tag: 'Note 01',
    title: "You've Got This!",
    paragraphs: [
      "I know you're tired, stressed, and sometimes you feel like giving up. But please, stay strong for me and your family. Keep battling, but don't forget to be gentle with yourself.",
      "You did amazing today. You'll do amazing tomorrow as well. You're so brave, and I'm so proud of you for always trying your best. You've gotten this far, and you've got this!",
      "I'll always be here for you whenever you need me. I love you. ❤️",
    ],
  },
  {
    id: 'n2',
    tag: 'Note 02',
    title: 'Your Personal Support Helpline',
    paragraphs: [
      'You have reached your personal support helpline — 884****703. 😭',
      "I just want you to know that you can call me anytime, whether you want to talk, don't want to talk, or just want someone to sit in silence with you. I'll be there.",
      "I might not always understand what you're going through, but I never want you to feel like you have to go through it alone.",
    ],
  },
  {
    id: 'n3',
    tag: 'Note 03',
    title: 'A Hug, Whenever You Need One',
    paragraphs: [
      "I wish I could hug you every time you feel like there's no one for you, every time you're feeling down, and every time the world feels too heavy.",
      "I may not always be beside you, but please remember that you're always in my heart and in my prayers. I hope you never forget that you're loved, even on the days when it doesn't feel that way. ❤️",
    ],
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 't1',
    dateLabel: 'February',
    title: 'Our Unofficial Date',
    image: '/images/unofficial_date.jpeg',
    alt: 'Collage from our unofficial date at Seezen featuring candid café photos and a mirror selfie',
    description:
      "Ahhhh, Seezen. Our unofficial date, and probably one of my most favourite days with you. I think this was the day our whole third-person era finally came to an end. 😭 No more talking about each other as if we were talking about someone else. We finally confessed, and things started becoming a little more *us*.",
    paragraphs: [
      "Ahhhh, Seezen. Our unofficial date, and probably one of my most favourite days with you. I think this was the day our whole third-person era finally came to an end. 😭 No more talking about each other as if we were talking about someone else. We finally confessed, and things started becoming a little more *us*.",
      "I still absolutely LOVE the pictures we got clicked that day. Every time I look at them, I want to relive that entire day all over again. And can we please talk about how freaking HOT you looked that day???? Because oh my God. 😭",
      "One of those days I'll always, always keep close to my heart.",
    ],
    aspect: 'portrait',
    objectFit: 'contain',
  },
  {
    id: 't2',
    dateLabel: 'Summer',
    title: 'Summer — Flowers Through a Screen',
    image: '/images/summer_flowers.jpeg',
    alt: 'Edited keepsake card of mountain wildflowers held against a sunset sky with a note for Faru',
    description:
      'I think our video calls were one of my favourite parts of those summer holidays. Being away from you was genuinely so difficult, and I missed having you around more than I can explain. But somehow, even from miles away, you always found little ways to make my days better.',
    paragraphs: [
      'I think our video calls were one of my favourite parts of those summer holidays. Being away from you was genuinely so difficult, and I missed having you around more than I can explain. But somehow, even from miles away, you always found little ways to make my days better.',
      'And this one!!! You went out for a walk, picked these beautiful little flowers along the way, and then made this absolutely gorgeous edit for me. I remember how happy it made me. It literally made my entire day.',
      "It's funny how something as simple as a video call, a bunch of flowers and a little edit could mean so much. But these were the moments that made being away from you a little easier. I wish I could go back and relive all those calls. ❤️",
    ],
    aspect: 'portrait',
    objectFit: 'contain',
  },
  {
    id: 't3',
    dateLabel: 'Memory 03',
    title: 'A Little Homemade Love',
    image: '/images/chicken.jpeg',
    alt: 'Homemade chicken in a blue bowl with rotis and two cold drink bottles on a wooden bench',
    description:
      "And then there's this dayyyy. You made chicken for me and even brought cold drinks along. And oh my GOD, the chicken was SO freaking tasty. I absolutely devoured it. I think I genuinely ate like a monster that day, and the best part? I loved every second of it. 😭",
    paragraphs: [
      "And then there's this dayyyy. You made chicken for me and even brought cold drinks along. And oh my GOD, the chicken was SO freaking tasty. I absolutely devoured it. I think I genuinely ate like a monster that day, and the best part? I loved every second of it. 😭",
      "There's something so special about someone making food for you, especially when it's made with so much love. I don't think you realise how happy little gestures like these make me. And honestly, I would happily sign up for many more such meals made by you.",
      "Also, just putting it out there, I'm always available for another chicken date. Just saying. ❤️",
    ],
    aspect: 'portrait',
    objectFit: 'contain',
  },
  {
    id: 't4',
    dateLabel: 'Six Months',
    title: 'Six Months — Cafe Mocha',
    image: '/images/six_months.jpeg',
    alt: 'Close-up candid selfie together during the six-month anniversary celebration at Cafe Mocha',
    description:
      'Our six-month anniversary at Cafe Mocha! I remember how much we enjoyed the wheatried bao and those noodles. Although, the bao definitely deserves a special mention because it was SO good. 😭',
    paragraphs: [
      'Our six-month anniversary at Cafe Mocha! I remember how much we enjoyed the wheatried bao and those noodles. Although, the bao definitely deserves a special mention because it was SO good. 😭',
      "And of course, there's me being my usual messy-eating self. You know, this was actually something I used to feel a little insecure about, but when you told me that you love how messy I get while eating around you, it was such a relief. It's such a small thing, but knowing that I could be completely myself around you, without worrying about these silly little things, meant so much to me.",
      'I also absolutely loved the lipstick you got me from that makeup set. ❤️',
      "And lastly, mister, THIS IS A WARNING. You still haven't sent me the pictures from that day. I'm waitinggg. 😭",
    ],
    aspect: 'landscape',
    objectFit: 'contain',
  },
  {
    id: 't5',
    dateLabel: 'December 2026',
    title: 'The Last Photo of 2026',
    image: '/images/last_photo_of_2026.jpeg',
    alt: 'Cozy hoodie selfie together smiling as the last photo taken together in 2026 before braces came off',
    description:
      "And this is our last picture of 2026. I wasn't really planning on adding it to our little timeline, but how could I not? It's not just the last picture we took this year, but also the last one before I got my braces off. 😭",
    paragraphs: [
      "And this is our last picture of 2026. I wasn't really planning on adding it to our little timeline, but how could I not? It's not just the last picture we took this year, but also the last one before I got my braces off. 😭",
      'So here it is. One last little memory from this year, with my best friend. ❤️',
    ],
    aspect: 'landscape',
    objectFit: 'contain',
  },
];

export const YEAR_AHEAD_CONTENT = {
  scriptAccent: 'Wishes Worth Looking Forward',
};

export const YEAR_AHEAD_WISHES: WishItem[] = [
  {
    id: 'w1',
    season: 'Wish 01',
    title: 'For You ❤️',
    paragraphs: [
      "My love, I really, really hope 2027 is kinder to you. I hope it's filled with happiness, laughter, peace, good health and lots and lots of achievements. I want to see you reach your full potential, whether it's academics, your gym goals or your personal life. I hope you absolutely smash every single one of them.",
      "I hope you make memories this year that are so beautiful you'll keep going back to them and smiling like an idiot. I hope you find healing in places you've never really spoken about, and that your soft heart is treated with all the love and kindness it deserves.",
      'Most importantly, I want to see you become an even happier, healthier, goofier version of yourself. Basically, I want you to be happy and annoying in equal proportions. 😭',
      'I loveeeee uhhhhh',
    ],
  },
  {
    id: 'w2',
    season: 'Wish 02',
    title: 'For Us ❤️',
    paragraphs: [
      "I don't want 2027 to be a perfect year for us. I just want another year where we keep choosing each other. We'll have our arguments, misunderstandings and difficult days, but I hope we never become strangers in the middle of them. I hope we never stop flirting, laughing at the silliest things, holding hands and making the most of all our ordinary little days.",
      "I hope we both achieve everything we're working towards and always find ways to support each other through it. I know this year is going to be a little crazy, especially with all the placement headaches waiting for us. 😭 But I hope we never let all that stress come between us. Instead, I want us to be each other's biggest cheerleaders, pushing each other forward and reminding each other that we've got this.",
      'I hope we grow individually, but never so far apart that we forget how to grow together.',
      'Most of all, I want to experience every version of life with you. The exciting ones, the confusing ones, the difficult ones and all the completely ordinary ones in between.',
      "And honestly, this isn't just a wish for 2027. It's a wish for a lifetime. I want you, fi duniya wal akhirah ❤️",
    ],
  },
  {
    id: 'w3',
    season: 'Wish 03',
    title: 'Our 2027 Bucket List ✨',
    bucketList: {
      intro:
        "Darling, I think we have a LOT to do this year. So here's a little list of things I really, really want us to experience together. And yes, I'm expecting us to tick these off. No excuses.",
      items: [
        {
          number: 1,
          title: 'Become gaming buddies 🎮',
          description:
            "We literally don't play games together, and I think that's something we need to fix immediately. Couple games, silly online games, normal games, anything! I just want to see how competitive we get with each other. Although I'm obviously going to win.",
        },
        {
          number: 2,
          title: 'Explore new places together 🗺️',
          description:
            'A little Delhi trip, please! And I really, really want us to explore and enjoy Kashmir together this year.',
        },
        {
          number: 3,
          title: 'Watch a sunset together 🌅',
          description:
            "I want us to sit somewhere, watch the sunset and just talk about life. About everything and nothing. We've somehow not done this properly yet, and I think it's high time we do.",
        },
        {
          number: 4,
          title: 'Have a proper photo date 📸',
          description:
            'Just the two of us going around, clicking pictures, taking silly videos and documenting our day. No particular occasion needed. We just look cute together, so obviously we need more pictures.',
        },
        {
          number: 5,
          title: 'Create our own little ritual ❤️',
          description:
            "Something that's just ours. A little tradition or routine that we can keep coming back to, no matter how busy life gets. And unlike our other ambitious plans, let's actually stay consistent with this one. 😭",
        },
        {
          number: 6,
          title: 'Dance in the rain 🌧️',
          description:
            "I don't care how filmy this sounds. I want us to dance together in the rain at least once....Plzzzz.",
        },
        {
          number: 7,
          title: 'Have a little clay date 🧸',
          description:
            "I really want us to have a clay date where we sit together, make the cutest (and probably the most ridiculous) little figures out of clay, and capture the entire process. I want us to get creative, laugh at each other's questionable artistic abilities and just enjoy being around each other.❤️",
        },
        {
          number: 8,
          title: 'Go on a cloudy, windy walk 🍃',
          description:
            "You know those days when the sky is all cloudy, the wind is blowing, it's a little chilly, but it isn't raining? I want one of those long walks with you. No particular destination, just us.",
        },
        {
          number: 9,
          title: 'Less long distance, MORE US 🫂',
          description:
            'I want to spend as much time with you as possible this year and have as few long-distance days as we can. I want more chai dates, more hugs and more ordinary days together.',
        },
        {
          number: 10,
          title: 'Introduce you to my family 👀',
          description:
            'And finally, a rather big adventure: I really want you to meet my family. Hehe. Good luck, darling. 😭',
        },
      ],
      outro:
        "And honestly, these are just a few things on my mind. I want us to keep discovering new things, trying things we've never tried before and making memories we wouldn't have imagined.",
      mission:
        'Official 2027 mission: More experiences, more adventures, more pictures, and an unreasonable amount of time together.',
    },
  },
  {
    id: 'w4',
    season: 'Wish 04',
    title: 'A Promise ❤️',
    paragraphs: [
      'I promise to choose you. I promise to protect us. I promise to be gentle with your heart, to stand beside you, to stay loyal to you, to love you loudly and also to love you quietly.',
      "I want to be your peace, your safe space and someone you can always trust. I promise to try to understand you to the best of my abilities, even when things aren't easy. I promise to be patient with you, to grow with you, to laugh with you and to never stop learning about the person you are and the person you're becoming.",
      "I promise to hold you through the hard days and celebrate you through the good ones. I promise to keep showing you love, not just through words, but through the little things I do every day. I never want you to have to wonder whether you're loved or whether you have someone standing beside you.",
      'I promise to work on the parts of myself that hurt you. To acknowledge my mistakes, to learn from them and to keep becoming a better, gentler and kinder person. Not someone perfect, but someone who genuinely tries to love you better every single day.',
      'And above everything, I promise to love you endlessly and to guard your heart as if it were my own.',
      'Always choosing you, my love. ❤️',
    ],
  },
];

export const MIDNIGHT_SURPRISE = {
  placeholderToken: '[MIDNIGHT SURPRISE CONTENT]',
  photoToken: '[YOUR PHOTO HERE]',
  closingMessageToken: '[PERSONAL LETTER CONTENT — Final closing message for Zuv]',
  closingCredit: 'New Year 2027 · From Idiot Sweetheart to Zuv',
};
