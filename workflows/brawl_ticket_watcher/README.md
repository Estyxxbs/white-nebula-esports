# Brawl Ticket Watcher

Workflow Mistral auto-hébergé qui surveille les sources officielles de billetterie des World Finals Brawl Stars 2027 et affiche une notification toast Windows.

## Prérequis

- Windows 10/11
- Python 3.12 ou supérieur
- `uv`
- Une clé API Mistral avec le rôle `workflow_executor`

## Installation

```powershell
uv sync --extra dev
uv run playwright install chromium
uv run pytest
```

## Démarrage du worker

```powershell
$env:MISTRAL_API_KEY = Read-Host "Clé API Mistral"
$env:DEPLOYMENT_NAME = "white-nebula-pc"
uv run python -m brawl_ticket_watcher.worker
```

Le worker reste actif dans ce terminal. L’état est enregistré dans `%USERPROFILE%\.brawl-ticket-watcher\state.json`. Pour utiliser un autre emplacement, définir `BRAWL_WATCHER_STATE_FILE`.

## Test manuel

Dans Mistral Studio, exécuter `brawl-ticket-watcher` avec :

```json
{"test_mode": true}
```

Ce mode ne modifie ni l’état ni la notification. Pour le test de notification Windows, exécuter sans `test_mode` après avoir vérifié les logs.

## Planification

Créer un schedule pour `brawl-ticket-watcher` avec l’intervalle `PT15M`, le deployment `white-nebula-pc` et l’entrée `{"test_mode": false}`.
