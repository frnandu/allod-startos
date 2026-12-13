import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.7.0:1',
  releaseNotes: {
    en_US:
      'Allod 0.7.0: receiving opens a just-in-time channel when inbound is short, inbound liquidity from Amboss Magma, accounts with several connections and pictures. Needs Bitcoin Core 29 or later.',
    es_ES:
      'Allod 0.7.0: al recibir se abre un canal justo a tiempo si falta liquidez entrante, liquidez entrante de Amboss Magma, cuentas con varias conexiones e imágenes. Requiere Bitcoin Core 29 o posterior.',
    de_DE:
      'Allod 0.7.0: Empfangen öffnet bei zu wenig eingehender Liquidität einen Just-in-time-Kanal, eingehende Liquidität von Amboss Magma, Konten mit mehreren Verbindungen und Bildern. Benötigt Bitcoin Core 29 oder neuer.',
    pl_PL:
      'Allod 0.7.0: odbiór otwiera kanał just-in-time, gdy brakuje płynności przychodzącej, płynność przychodząca z Amboss Magma, konta z wieloma połączeniami i obrazami. Wymaga Bitcoin Core 29 lub nowszego.',
    fr_FR:
      'Allod 0.7.0 : la réception ouvre un canal juste-à-temps quand la liquidité entrante manque, liquidité entrante via Amboss Magma, comptes avec plusieurs connexions et images. Nécessite Bitcoin Core 29 ou plus récent.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
