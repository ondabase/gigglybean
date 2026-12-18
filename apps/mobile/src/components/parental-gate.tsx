import { cn } from "cn"
import { useState } from "react"
import { TextInput, View } from "react-native"

import { Text } from "@/components/ui/text"
import { Button } from "@/components/ui/button"

type Question = {
  a: number
  b: number
}

function randomInt(min: number, max: number) {
  return min + Math.floor(Math.random() * (max - min + 1))
}

function newQuestion(): Question {
  return {
    a: randomInt(12, 19),
    b: randomInt(3, 9),
  }
}

function ParentalGate({ onPass }: { onPass: () => void }) {
  const [wrong, setWrong] = useState(false)
  const [answer, setAnswer] = useState("")
  const [question, setQuestion] = useState(newQuestion)

  function submit() {
    if (Number(answer) === question.a * question.b) {
      onPass()
      return
    }
    setWrong(true)
    setAnswer("")
    setQuestion(newQuestion())
  }

  return (
    <View className="gap-y-5">
      <View className="items-center gap-y-1 px-2">
        <Text className="font-nunito font-black text-2xl text-violet-500 text-center">
          Ask a grown-up
        </Text>
        <Text className="font-medium text-neutral-500 text-center">
          This area is for parents. Please answer to continue.
        </Text>
      </View>
      <Text
        accessibilityRole="header"
        className="font-nunito font-black text-3xl text-neutral-900 text-center"
      >
        {`What is ${question.a} × ${question.b}?`}
      </Text>
      <TextInput
        value={answer}
        onChangeText={text => {
          setAnswer(text.replace(/\D/g, ""))
          setWrong(false)
        }}
        onSubmitEditing={submit}
        keyboardType="number-pad"
        maxLength={4}
        autoFocus
        aria-label="Answer"
        placeholder="Answer"
        placeholderTextColor="#A3A3A3"
        className={cn(
          "min-h-15 rounded-2xl border-2 bg-white px-4",
          "text-center font-nunito font-black text-2xl text-neutral-900",
          wrong ? "border-rose-400" : "border-neutral-200",
        )}
      />
      {wrong ? (
        <Text
          role="alert"
          className="font-nunito font-bold text-rose-500 text-center"
        >
          That's not it. Try this one instead.
        </Text>
      ) : null}
      <Button
        onPress={submit}
        disabled={answer === ""}
        className={cn(
          "bg-violet-500 min-h-15 border-b-6 border-b-violet-800",
          answer === "" && "opacity-50",
        )}
      >
        <Text className="font-nunito font-black text-xl pt-0.75">
          Continue
        </Text>
      </Button>
    </View>
  )
}

export { ParentalGate }
