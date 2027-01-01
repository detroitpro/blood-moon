---
name: heka-vault-secrets
description: Get an API key (RunPod, ElevenLabs, OpenRouter) or the test site's password from the maintainer's vault, or store a new one there. Use when a tool needs a key or asks you to log in. Building, testing and playing need no secrets.
metadata:
  internal: true
---

# Secrets

This repository is public. No key, password or internal address goes into a file, a commit, an issue or a film.

Secrets are in the vault project `blood-moon`, environment `dev`, path `/`. The key to it is `~/.config/heka-vault/blood-moon.env`, on the maintainer's workstation only. If that file isn't there, you can't use the vault: ask the maintainer, and don't make an account of your own.

| Name | For |
| --- | --- |
| `RUNPOD_API_KEY` | GPUs. The API is `https://api.runpod.io/v2` |
| `ELEVENLABS_API_KEY` | Voices, sound effects and music |
| `OPENROUTER_API_KEY` | Language and image models. It has a spending limit that other projects share |
| `TEST_SITE_URL`, `TEST_SITE_USER`, `TEST_SITE_PASSWORD` | The [test site](#the-test-site) |

## Use one

Load this in the same command that needs the key, because a shell forgets it afterwards:

```sh
set -a; . ~/.config/heka-vault/blood-moon.env; set +a
vault="$HEKA_VAULT_URL/api/v1/projects/$HEKA_VAULT_PROJECT/secrets"
secret() { curl -fsS -H "Authorization: Bearer $HEKA_VAULT_TOKEN" "$vault/$1?env=dev&path=/&format=raw"; }

ELEVENLABS_API_KEY="$(secret ELEVENLABS_API_KEY)" some-tool
```

The names of all of them, without values:

```sh
curl -fsS -H "Authorization: Bearer $HEKA_VAULT_TOKEN" "$vault?env=dev&path=/" | jq -r '.secrets[].key'
```

## Store one

With `NEW_VALUE` in the environment and the first block loaded:

```sh
jq -n '{value: env.NEW_VALUE}' | curl -fsS -X PUT -H "Authorization: Bearer $HEKA_VAULT_TOKEN" \
  -H 'content-type: application/json' --data-binary @- "$vault/MY_KEY?env=dev&path=/" > /dev/null
```

Add its name to the table above.

## Rules

1. Never print a value. No `echo`, no `set -x`, no `curl -v`.
2. The three API keys are copies that other projects use too. When one stops working, it was replaced: ask for a new copy. Never change or delete them here.
3. RunPod costs money by the hour. Tell the maintainer the price and wait for a yes before you start something, and stop it when you are done.
4. A program of ours gets a key as an environment variable. It never reads the vault itself, so that it works for people who don't have one.

## The test site

Our server and page on the maintainer's Droplet, behind a password. Whoever has the password can sign in there as anyone, because the server runs with `letters=keep`. So no real accounts.

From the maintainer's private `heka` repository, on the workstation:

```sh
cd ~/projects/active/heka
./automation/scripts/blood-moon-deploy.sh ~/path/to/your/checkout           # builds, and says what it would do
./automation/scripts/blood-moon-deploy.sh ~/path/to/your/checkout --apply   # puts it there
```

It ships the files of that checkout as they are, and everybody shares the one site. Accounts, decks and games stay.
