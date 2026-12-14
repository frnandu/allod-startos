import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.7.2:1',
  releaseNotes: {
    en_US:
      'Allod 0.7.2: two wallet safety fixes (hold invoices are credited only with what the node received; one outgoing payment per payment hash), channel bars sized by capacity on request, and Tor no longer stays running after its service script exits. Needs Bitcoin Core 29 or later.',
    es_ES:
      'Allod 0.7.2: dos correcciones de seguridad de la cartera (las facturas retenidas solo abonan lo que el nodo recibió; un solo pago saliente por hash de pago), barras de canales según su capacidad si se desea, y Tor ya no queda en ejecución tras salir su script. Requiere Bitcoin Core 29 o posterior.',
    de_DE:
      'Allod 0.7.2: zwei Sicherheitskorrekturen der Wallet (Hold-Rechnungen werden nur mit dem gutgeschrieben, was der Node erhalten hat; eine ausgehende Zahlung pro Payment-Hash), Kanalbalken auf Wunsch nach Kapazität, und Tor läuft nach Ende seines Skripts nicht mehr weiter. Benötigt Bitcoin Core 29 oder neuer.',
    pl_PL:
      'Allod 0.7.2: dwie poprawki bezpieczeństwa portfela (faktury wstrzymane księgują tylko to, co węzeł otrzymał; jedna płatność wychodząca na hash płatności), na życzenie paski kanałów według pojemności, a Tor nie działa już po zakończeniu swojego skryptu. Wymaga Bitcoin Core 29 lub nowszego.',
    fr_FR:
      'Allod 0.7.2 : deux correctifs de sécurité du portefeuille (une facture retenue ne crédite que ce que le nœud a reçu ; un seul paiement sortant par hash de paiement), barres de canaux selon la capacité sur demande, et Tor ne reste plus actif après la fin de son script. Nécessite Bitcoin Core 29 ou plus récent.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
