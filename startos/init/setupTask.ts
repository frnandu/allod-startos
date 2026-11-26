import { openSetup } from '../actions/openSetup'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { setupTaskId } from '../setupState'

// Until an owner is set, prompt the StartOS admin to run "Open setup": only they can
// see its one-time links, so nobody else can become the owner. "important", not
// "critical": a critical task would keep Allod stopped, and Open setup needs it running.
// Allod's health check clears it once setup is complete (setupState.ts).
export const setupTask = sdk.setupOnInit(async (effects) => {
  const done = await storeJson.read((s) => s.setupCompleted).once()
  if (done) {
    await sdk.action.clearTask(effects, setupTaskId)
  } else {
    await sdk.action.createOwnTask(effects, openSetup, 'important', {
      reason: i18n('Run Open setup to choose who owns this Allod'),
    })
  }
})
