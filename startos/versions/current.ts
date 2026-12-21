import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.8.3:1',
  releaseNotes: {
    en_US:
      'Allod 0.8.3: shows newer releases and what changed; the Node page shows your own Bitcoin Core or Esplora server; payments no longer fail when the Lightning node is busy. This update restarts the Lightning node.',
    es_ES:
      'Allod 0.8.3: muestra las versiones nuevas y sus cambios; la página Nodo muestra tu propio Bitcoin Core o servidor Esplora; los pagos ya no fallan cuando el nodo Lightning está ocupado. Esta actualización reinicia el nodo Lightning.',
    de_DE:
      'Allod 0.8.3: zeigt neuere Versionen und ihre Änderungen; die Node-Seite zeigt den eigenen Bitcoin-Core- oder Esplora-Server; Zahlungen scheitern nicht mehr, wenn der Lightning-Knoten ausgelastet ist. Dieses Update startet den Lightning-Knoten neu.',
    pl_PL:
      'Allod 0.8.3: pokazuje nowsze wydania i zmiany; strona węzła pokazuje własny Bitcoin Core lub serwer Esplora; płatności nie zawodzą już, gdy węzeł Lightning jest zajęty. Ta aktualizacja restartuje węzeł Lightning.',
    fr_FR:
      'Allod 0.8.3 : affiche les nouvelles versions et leurs changements ; la page Nœud affiche votre propre Bitcoin Core ou serveur Esplora ; les paiements n’échouent plus quand le nœud Lightning est occupé. Cette mise à jour redémarre le nœud Lightning.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
