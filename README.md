# Goofy Grove [Русский](./README.ru.md)

**Goofy Grove** is a web app inspired by SillyTavern for roleplaying with other people, AI, or both
in the same chat. Players write as their personas, and AI writes as characters.

See [key concepts](./docs/domain/participants.md) for definitions and an example in Russian.

## Server (development)

For working with `sea-orm-cli` you should create the `.env` file in the `apps/server` directory with
the `DATABASE_URL` variable. For example:

```sh
DATABASE_URL="sqlite://goofy_grove.sqlite?mode=rwc"
```

## Frontend (development)

To connect the web app to the server you must create `.env` file in `apps/web` directory and paste
something like this:

```sh
VITE_API_URL="http://{HOST}:{PORT}/api/v1"
VITE_SOCKET_URL="ws://{HOST}:{PORT}"
```

Where the

- `{HOST}` is a host from `config.yml` or default (`127.0.0.1`),
- `{PORT}` is a port from `config.yml` or default (`3003`)
