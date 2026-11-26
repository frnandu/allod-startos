import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.4.0:0',
  releaseNotes: {
    en_US: 'Allod 0.4.0, for amd64 and arm64',
    es_ES: 'Allod 0.4.0, para amd64 y arm64',
    de_DE: 'Allod 0.4.0, für amd64 und arm64',
    pl_PL: 'Allod 0.4.0, dla amd64 i arm64',
    fr_FR: 'Allod 0.4.0, pour amd64 et arm64',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
