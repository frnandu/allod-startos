import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.8.4:1',
  releaseNotes: {
    en_US:
      'Allod 0.8.4: your own Bitcoin Core node can use an RPC token; the Node page shows fee estimates from your Esplora server; a donation offer below the changelog. This update restarts the Lightning node.',
    es_ES:
      'Allod 0.8.4: tu propio nodo Bitcoin Core puede usar un token RPC; la página Nodo muestra las estimaciones de comisiones de tu servidor Esplora; una opción de donación bajo el registro de cambios. Esta actualización reinicia el nodo Lightning.',
    de_DE:
      'Allod 0.8.4: der eigene Bitcoin-Core-Server kann ein RPC-Token verwenden; die Node-Seite zeigt Gebührenschätzungen des Esplora-Servers; ein Spendenangebot unter dem Änderungsprotokoll. Dieses Update startet den Lightning-Knoten neu.',
    pl_PL:
      'Allod 0.8.4: własny węzeł Bitcoin Core może używać tokenu RPC; strona węzła pokazuje szacunki opłat z serwera Esplora; propozycja darowizny pod listą zmian. Ta aktualizacja restartuje węzeł Lightning.',
    fr_FR:
      'Allod 0.8.4 : votre propre nœud Bitcoin Core peut utiliser un jeton RPC ; la page Nœud affiche les estimations de frais de votre serveur Esplora ; une proposition de don sous le journal des modifications. Cette mise à jour redémarre le nœud Lightning.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
