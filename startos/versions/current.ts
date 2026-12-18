import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.8.0:1',
  releaseNotes: {
    en_US:
      'Allod 0.8.0: Main balance excludes funds in opening channels and channel reserves; Lightning payments retry for up to 45 seconds. Adds a configurable Bitcoin Clock and clearer channel and liquidity order details. Needs Bitcoin 29 or later.',
    es_ES:
      'Allod 0.8.0: el saldo de Main excluye los fondos de canales en apertura y las reservas; los pagos Lightning reintentan durante hasta 45 segundos. Añade un reloj de Bitcoin configurable y detalles más claros de canales y órdenes de liquidez. Requiere Bitcoin 29 o posterior.',
    de_DE:
      'Allod 0.8.0: Der Main-Saldo schließt Mittel in sich öffnenden Kanälen und Kanalreserven aus; Lightning-Zahlungen versuchen bis zu 45 Sekunden lang andere Routen. Neu sind eine einstellbare Bitcoin-Uhr und klarere Details zu Kanälen und Liquiditätsaufträgen. Benötigt Bitcoin 29 oder neuer.',
    pl_PL:
      'Allod 0.8.0: saldo Main nie obejmuje środków w otwieranych kanałach ani rezerw kanałów; płatności Lightning próbują innych tras przez maksymalnie 45 sekund. Dodano konfigurowalny zegar Bitcoin oraz czytelniejsze szczegóły kanałów i zamówień płynności. Wymaga Bitcoin 29 lub nowszego.',
    fr_FR:
      'Allod 0.8.0 : le solde de Main exclut les fonds des canaux en cours d’ouverture et les réserves ; les paiements Lightning essaient d’autres routes pendant 45 secondes au maximum. Ajout d’une horloge Bitcoin configurable et de détails plus clairs sur les canaux et les commandes de liquidité. Nécessite Bitcoin 29 ou plus récent.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
