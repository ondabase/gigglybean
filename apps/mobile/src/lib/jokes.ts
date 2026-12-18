type JokeType = "one-tap" | "multiple-taps"

type JokeLine = {
  tell: string
  reply?: string
}

type Joke = {
  id: string
  type: JokeType
  lines: Array<JokeLine>
}

const JOKES: Array<Joke> = [
  {
    id: "knock-knock-boo",
    type: "multiple-taps",
    lines: [
      {
        tell: "Knock, knock!",
        reply: "Who's there?",
      },
      {
        tell: "Boo.",
        reply: "Boo who?",
      },
      {
        tell: "Don't cry, it's only a joke!",
      },
    ],
  },
  {
    id: "pancake-waffle",
    type: "one-tap",
    lines: [
      {
        tell: "What did the pancake say to the waffle?",
        reply: "Tell me!",
      },
      {
        tell: "\"Nice abs! Do you work out at the toaster?\"",
      },
    ],
  },
  {
    id: "skeleton-party",
    type: "one-tap",
    lines: [
      {
        tell: "Why didn't the skeleton go to the party?",
        reply: "Why?",
      },
      {
        tell: "He had no body to go with!",
      },
    ],
  },
  {
    id: "knock-knock-lettuce",
    type: "multiple-taps",
    lines: [
      {
        tell: "Knock, knock!",
        reply: "Who's there?",
      },
      {
        tell: "Lettuce.",
        reply: "Lettuce who?",
      },
      {
        tell: "Lettuce in, it's cold out here!",
      },
    ],
  },
  {
    id: "gummy-bear",
    type: "one-tap",
    lines: [
      {
        tell: "What do you call a bear with no teeth?",
        reply: "Tell me!",
      },
      {
        tell: "A gummy bear!",
      },
    ],
  },
  {
    id: "fish-school",
    type: "one-tap",
    lines: [
      {
        tell: "Why are fish so smart?",
        reply: "Why?",
      },
      {
        tell: "Because they live in schools!",
      },
    ],
  },
  {
    id: "knock-knock-olive",
    type: "multiple-taps",
    lines: [
      {
        tell: "Knock, knock!",
        reply: "Who's there?",
      },
      {
        tell: "Olive.",
        reply: "Olive who?",
      },
      {
        tell: "Olive you!",
      },
    ],
  },
  {
    id: "dino-snore",
    type: "one-tap",
    lines: [
      {
        tell: "What do you call a sleeping dinosaur?",
        reply: "I give up!",
      },
      {
        tell: "A dino-snore!",
      },
    ],
  },
  {
    id: "crummy-cookie",
    type: "one-tap",
    lines: [
      {
        tell: "Why did the cookie go to the doctor?",
        reply: "Why?",
      },
      {
        tell: "Because it felt crummy!",
      },
    ],
  },
  {
    id: "knock-knock-atch",
    type: "multiple-taps",
    lines: [
      {
        tell: "Knock, knock!",
        reply: "Who's there?",
      },
      {
        tell: "Atch.",
        reply: "Atch who?",
      },
      {
        tell: "Bless you!",
      },
    ],
  },
  {
    id: "cornfield-ears",
    type: "one-tap",
    lines: [
      {
        tell: "What has ears but can't hear?",
        reply: "What?",
      },
      {
        tell: "A cornfield!",
      },
    ],
  },
  {
    id: "math-book",
    type: "one-tap",
    lines: [
      {
        tell: "Why did the math book look so sad?",
        reply: "Why?",
      },
      {
        tell: "It had too many problems.",
      },
    ],
  },
  {
    id: "knock-knock-cow",
    type: "multiple-taps",
    lines: [
      {
        tell: "Knock, knock!",
        reply: "Who's there?",
      },
      {
        tell: "Interrupting cow.",
        reply: "Interrupting cow wh—",
      },
      {
        tell: "MOO!",
      },
    ],
  },
  {
    id: "impasta",
    type: "one-tap",
    lines: [
      {
        tell: "What do you call a fake noodle?",
        reply: "Tell me!",
      },
      {
        tell: "An impasta!",
      },
    ],
  },
  {
    id: "scarecrow-award",
    type: "one-tap",
    lines: [
      {
        tell: "Why did the scarecrow win an award?",
        reply: "Why?",
      },
      {
        tell: "He was outstanding in his field!",
      },
    ],
  },
]

function findJoke(id: string) {
  return JOKES.find(joke => joke.id === id)
}

function jokeOfTheDay(dayNumber: number) {
  const length = JOKES.length
  return JOKES[((dayNumber % length) + length) % length]
}

export {
  findJoke,
  type Joke,
  jokeOfTheDay,
  JOKES,
  type JokeType,
}
