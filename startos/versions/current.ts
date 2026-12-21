import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.8.2:1',
  releaseNotes: {
    en_US:
      "Allod 0.8.1: the network map checks channels block by block, with far less CPU; prisms pay whole sats and tell recipients where a split came from; fiat amounts use each currency's own symbol; hold invoices last 144 blocks. Security: connections can only create connections with permissions they hold.",
    es_ES:
      'Allod 0.8.2: añade la configuración con la frase de recuperación que deriva Archipelago, para nodos Archipelago. Sin cambios para StartOS.',
    de_DE:
      'Allod 0.8.2: Einrichtung mit der von Archipelago abgeleiteten Wiederherstellungsphrase, für Archipelago-Knoten. Keine Änderung für StartOS.',
    pl_PL:
      'Allod 0.8.2: dodaje konfigurację z frazy odzyskiwania wyprowadzanej przez Archipelago, dla węzłów Archipelago. Bez zmian dla StartOS.',
    fr_FR:
      'Allod 0.8.2 : ajoute la configuration avec la phrase de récupération que dérive Archipelago, pour les nœuds Archipelago. Aucun changement pour StartOS.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
