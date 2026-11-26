import { T } from '@start9labs/start-sdk'
import { storeJson } from './fileModels/store.json'
import { sdk } from './sdk'

// Replay key of the "Open setup" task (the SDK's default: `<package id>:<action id>`).
export const setupTaskId = 'allod:open-setup'

// Called once Allod reports setup as complete: remembers it and drops the task.
export async function markSetupCompleted(effects: T.Effects) {
  const done = await storeJson.read((s) => s.setupCompleted).once()
  if (done) return
  await storeJson.merge(effects, { setupCompleted: true })
  await sdk.action.clearTask(effects, setupTaskId)
}
