import Storage from "expo-sqlite/kv-store"

const ONBOARDING_KEY = "onboarding-completed"

function hasCompletedOnboarding() {
  return Storage.getItemSync(ONBOARDING_KEY) === "true"
}

function completeOnboarding() {
  Storage.setItemSync(ONBOARDING_KEY, "true")
}

function resetOnboarding() {
  Storage.removeItemSync(ONBOARDING_KEY)
}

export {
  completeOnboarding,
  hasCompletedOnboarding,
  resetOnboarding,
}
