import Storage from "expo-sqlite/kv-store"

import { useSyncExternalStore } from "react"

import bear from "@/assets/avatars/bear.webp"
import bunny from "@/assets/avatars/bunny.webp"
import cat from "@/assets/avatars/cat.webp"
import elephant from "@/assets/avatars/elephant.webp"
import fox from "@/assets/avatars/fox.webp"
import penguin from "@/assets/avatars/penguin.webp"

const AVATARS = [
  {
    id: "bear",
    name: "Bear",
    role: "Astronaut",
    source: bear,
  },
  {
    id: "bunny",
    name: "Bunny",
    role: "Explorer",
    source: bunny,
  },
  {
    id: "cat",
    name: "Cat",
    role: "Pilot",
    source: cat,
  },
  {
    id: "elephant",
    name: "Elephant",
    role: "Firefighter",
    source: elephant,
  },
  {
    id: "fox",
    name: "Fox",
    role: "Gardener",
    source: fox,
  },
  {
    id: "penguin",
    name: "Penguin",
    role: "Chef",
    source: penguin,
  },
] as const

type Avatar = (typeof AVATARS)[number]
type AvatarId = Avatar["id"]

const AVATAR_KEY = "avatar"

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function notify() {
  listeners.forEach(listener => listener())
}

function findAvatar(id: string | null) {
  return AVATARS.find(avatar => avatar.id === id)
}

function getAvatar() {
  return findAvatar(Storage.getItemSync(AVATAR_KEY))
}

function hasAvatar() {
  return getAvatar() !== undefined
}

function setAvatar(id: AvatarId) {
  Storage.setItemSync(AVATAR_KEY, id)
  notify()
}

function resetAvatar() {
  Storage.removeItemSync(AVATAR_KEY)
  notify()
}

function useAvatar() {
  return useSyncExternalStore(subscribe, getAvatar)
}

export {
  type Avatar,
  type AvatarId,
  AVATARS,
  getAvatar,
  hasAvatar,
  resetAvatar,
  setAvatar,
  useAvatar,
}
