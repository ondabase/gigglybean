import type { ReactNode } from "react"

import Animated, {
  cancelAnimation,
  Easing,
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated"

import { Image } from "expo-image"
import { useEffect } from "react"
import { StyleSheet, View } from "react-native"

import tapHand from "@/assets/images/tap-hand.svg"

// Timeline after IDLE_MS without a tap, repeating until the user taps:
//   0–800ms      two gentle pulses of the button
//   800–2400ms   rest
//   2400–3960ms  hand slides in, taps twice, slides out
//   3960–5200ms  rest
const IDLE_MS = 1800
const CYCLE_MS = 5200
const HAND_START_MS = 2400

const PULSE_SCALE = 0.045
const PRESS_SCALE = 0.025

const HAND_SIZE = 56
const HAND_TILT = "-22deg"

// Fingertip position inside tap-hand.svg (viewBox 64): x 25, y 5.
const TIP_X = 25 / 64
const TIP_Y = 5 / 64

const RING_SIZE = 40
const BURST_RADIUS = 17

// Fanned above the fingertip, tilted to match the hand.
const BURST_ANGLES = [-72, -22, 28]

// Keyframes as fractions of one cycle (CYCLE_MS long).
function ms(value: number) {
  "worklet"
  return value / CYCLE_MS
}

function handMs(value: number) {
  return ms(HAND_START_MS + value)
}

const PULSES = [0, 200, 400, 600, 800].map(ms)
const ENTER = [handMs(0), handMs(320)]
const TAPS = [handMs(460), handMs(760)]
const PRESS_MS = 110
const EXIT = [handMs(1300), handMs(1560)]

const clamp = Extrapolation.CLAMP

const styles = StyleSheet.create({
  // Zero-size point the fingertip lands on, centered vertically on the child.
  anchor: {
    position: "absolute",
    top: "50%",
    width: 0,
    height: 0,
  },
  hand: {
    position: "absolute",
    left: -HAND_SIZE * TIP_X,
    top: -HAND_SIZE * TIP_Y,
    width: HAND_SIZE,
    height: HAND_SIZE,
    transformOrigin: `${TIP_X * 100}% ${TIP_Y * 100}%`,
  },
  handImage: {
    width: HAND_SIZE,
    height: HAND_SIZE,
  },
  ring: {
    position: "absolute",
    left: -RING_SIZE / 2,
    top: -RING_SIZE / 2,
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RING_SIZE / 2,
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },
  burst: {
    position: "absolute",
    left: 0,
    top: 0,
  },
  burstLine: {
    position: "absolute",
    left: -1.5,
    top: -4.5,
    width: 3,
    height: 9,
    borderRadius: 1.5,
    backgroundColor: "#FFFFFF",
  },
})

// 0 at rest, 1 at the peak of each pulse (eased).
function pulseAmount(t: number) {
  "worklet"
  const x = interpolate(t, PULSES, [0, 1, 0, 1, 0], clamp)
  return x * x * (3 - 2 * x)
}

// 0 at rest, 1 at the bottom of each tap.
function pressAmount(t: number) {
  "worklet"
  let amount = 0
  for (const tap of TAPS) {
    amount = Math.max(
      amount,
      interpolate(
        t,
        [tap - ms(PRESS_MS), tap, tap + ms(PRESS_MS + 30)],
        [0, 1, 0],
        clamp,
      ),
    )
  }
  return amount
}

type EffectProps = {
  tap: number
  progress: { value: number }
  hidden: boolean
}

function Ripple({ tap, progress, hidden }: EffectProps) {
  const style = useAnimatedStyle(() => {
    if (hidden) {
      return { opacity: 0 }
    }
    const grow = interpolate(
      progress.value,
      [tap, tap + ms(620)],
      [0, 1],
      clamp,
    )
    const started = progress.value >= tap ? 1 : 0
    return {
      opacity: started * (1 - grow) * 0.9,
      transform: [{ scale: 0.35 + grow * 0.95 }],
    }
  })
  return <Animated.View style={[styles.ring, style]} />
}

function Burst({ tap, progress, hidden }: EffectProps) {
  const style = useAnimatedStyle(() => {
    if (hidden) {
      return { opacity: 0 }
    }
    const t = progress.value
    const flash = interpolate(
      t,
      [tap - ms(20), tap + ms(80), tap + ms(300)],
      [0, 1, 0],
      clamp,
    )
    const spread = interpolate(
      t,
      [tap - ms(20), tap + ms(300)],
      [0.7, 1.15],
      clamp,
    )
    return { opacity: flash, transform: [{ scale: spread }] }
  })

  return (
    <Animated.View style={[styles.burst, style]}>
      {BURST_ANGLES.map((angle) => {
        const radians = (angle * Math.PI) / 180
        return (
          <View
            key={angle}
            style={[
              styles.burstLine,
              {
                transform: [
                  { translateX: Math.sin(radians) * BURST_RADIUS },
                  { translateY: -Math.cos(radians) * BURST_RADIUS },
                  { rotate: `${angle}deg` },
                ],
              },
            ]}
          />
        )
      })}
    </Animated.View>
  )
}

function TapHint({
  children,
  active = true,
  anchorRight = 72,
}: {
  children: ReactNode
  // While false (e.g. its screen is off-screen) the hint stays hidden;
  // becoming active again restarts the idle wait.
  active?: boolean
  anchorRight?: number
}) {
  const progress = useSharedValue(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    // Back to the hidden resting frame, so the cycle always starts fresh.
    progress.value = 0
    if (reducedMotion || !active) {
      return
    }
    progress.value = withDelay(
      IDLE_MS,
      withRepeat(
        withTiming(1, { duration: CYCLE_MS, easing: Easing.linear }),
        -1,
      ),
    )
    return () => cancelAnimation(progress)
  }, [active, progress, reducedMotion])

  const handStyle = useAnimatedStyle(() => {
    if (reducedMotion) {
      return { opacity: 1 }
    }
    const t = progress.value
    const visible = Math.min(
      interpolate(t, ENTER, [0, 1], clamp),
      interpolate(t, EXIT, [1, 0], clamp),
    )
    const drift = (1 - visible) * 14
    const pressed = pressAmount(t)
    return {
      opacity: visible,
      transform: [
        { translateX: drift },
        { translateY: drift + pressed * 3 },
        { rotate: HAND_TILT },
        { scale: 1 - pressed * 0.12 },
      ],
    }
  })

  const buttonStyle = useAnimatedStyle(() => {
    if (reducedMotion) {
      return {}
    }
    return {
      transform: [{
        scale: 1
          + pulseAmount(progress.value) * PULSE_SCALE
          - pressAmount(progress.value) * PRESS_SCALE,
      }],
    }
  })

  return (
    <View>
      <Animated.View style={buttonStyle}>
        {children}
      </Animated.View>
      <View
        pointerEvents="none"
        style={[styles.anchor, { right: anchorRight }]}
      >
        {TAPS.map(tap => (
          <Ripple
            key={tap}
            tap={tap}
            progress={progress}
            hidden={reducedMotion}
          />
        ))}
        {TAPS.map(tap => (
          <Burst
            key={tap}
            tap={tap}
            progress={progress}
            hidden={reducedMotion}
          />
        ))}
        <Animated.View style={[styles.hand, handStyle]}>
          <Image
            source={tapHand}
            contentFit="contain"
            style={styles.handImage}
          />
        </Animated.View>
      </View>
    </View>
  )
}

export { TapHint }
