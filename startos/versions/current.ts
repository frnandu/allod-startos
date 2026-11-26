import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.4.0:1',
  releaseNotes: {
    en_US:
      'Allod 0.4.0 for amd64 and arm64. A new install now prompts you to run Open setup.',
    es_ES:
      'Allod 0.4.0 para amd64 y arm64. Una instalación nueva ahora te pide ejecutar Abrir configuración.',
    de_DE:
      'Allod 0.4.0 für amd64 und arm64. Eine neue Installation fordert jetzt auf, Einrichtung öffnen auszuführen.',
    pl_PL:
      'Allod 0.4.0 dla amd64 i arm64. Nowa instalacja prosi teraz o uruchomienie Otwórz konfigurację.',
    fr_FR:
      'Allod 0.4.0 pour amd64 et arm64. Une nouvelle installation invite désormais à lancer Ouvrir la configuration.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
