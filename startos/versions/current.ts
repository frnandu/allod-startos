import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.7.1:1',
  releaseNotes: {
    en_US:
      'Allod 0.7.1: a fix for the umbrelOS package only (following a replaced Bitcoin app); nothing changes on StartOS. Needs Bitcoin Core 29 or later.',
    es_ES:
      'Allod 0.7.1: una corrección solo para el paquete de umbrelOS (seguir una app de Bitcoin reemplazada); nada cambia en StartOS. Requiere Bitcoin Core 29 o posterior.',
    de_DE:
      'Allod 0.7.1: eine Korrektur nur für das umbrelOS-Paket (einer ersetzten Bitcoin-App folgen); auf StartOS ändert sich nichts. Benötigt Bitcoin Core 29 oder neuer.',
    pl_PL:
      'Allod 0.7.1: poprawka tylko dla pakietu umbrelOS (podążanie za zastąpioną aplikacją Bitcoin); na StartOS nic się nie zmienia. Wymaga Bitcoin Core 29 lub nowszego.',
    fr_FR:
      'Allod 0.7.1 : un correctif pour le paquet umbrelOS seulement (suivre une app Bitcoin remplacée) ; rien ne change sur StartOS. Nécessite Bitcoin Core 29 ou plus récent.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
