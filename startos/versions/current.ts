import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.8.1:1',
  releaseNotes: {
    en_US:
      "Allod 0.8.1: the network map checks channels block by block, with far less CPU; prisms pay whole sats and tell recipients where a split came from; fiat amounts use each currency's own symbol; hold invoices last 144 blocks. Security: connections can only create connections with permissions they hold.",
    es_ES:
      'Allod 0.8.1: el mapa de red comprueba los canales bloque a bloque, con mucha menos CPU; los prismas pagan sats enteros e indican el origen de cada reparto; los importes en moneda fiat usan el símbolo de cada moneda; las facturas hold duran 144 bloques. Seguridad: una conexión solo crea conexiones con los permisos que ella tiene.',
    de_DE:
      'Allod 0.8.1: Die Netzwerkkarte prüft Kanäle Block für Block und braucht viel weniger CPU; Prismen zahlen ganze Sats und nennen den Ursprung einer Aufteilung; Fiat-Beträge nutzen das Symbol der jeweiligen Währung; Hold-Rechnungen halten 144 Blöcke. Sicherheit: Verbindungen können nur Verbindungen mit eigenen Berechtigungen erstellen.',
    pl_PL:
      'Allod 0.8.1: mapa sieci sprawdza kanały blok po bloku, zużywając znacznie mniej CPU; pryzmaty płacą pełne satoshi i podają źródło podziału; kwoty fiat używają symbolu danej waluty; faktury hold trwają 144 bloki. Bezpieczeństwo: połączenie może tworzyć tylko połączenia z własnymi uprawnieniami.',
    fr_FR:
      'Allod 0.8.1 : la carte du réseau vérifie les canaux bloc par bloc, avec bien moins de CPU ; les prismes paient des sats entiers et indiquent l’origine d’un partage ; les montants fiat utilisent le symbole de chaque devise ; les factures hold durent 144 blocs. Sécurité : une connexion ne crée que des connexions avec ses propres permissions.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
