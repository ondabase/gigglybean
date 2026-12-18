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
]

function findJoke(id: string) {
  return JOKES.find(joke => joke.id === id)
}

export {
  findJoke,
  type Joke,
  JOKES,
  type JokeType,
}
