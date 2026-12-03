# syntax=docker/dockerfile:1.7
# Dev image for a Next.js app (kind `next`). Source is bind-mounted at /app by docker-compose;
# node_modules and .next are ANONYMOUS volumes (see compose.fragment.yml).
FROM node:24-bookworm-slim

WORKDIR /app
ENV NODE_ENV=development NEXT_TELEMETRY_DISABLED=1

# Manifests first: the install layer is reused until package.json / yarn.lock change.
COPY package.json yarn.lock ./
RUN --mount=type=cache,target=/usr/local/share/.cache/yarn,sharing=locked \
    yarn install --frozen-lockfile

COPY . .

EXPOSE 3000

# Re-install on every start — looks redundant, is required.
# /app/node_modules is an anonymous volume: it shadows both this image layer and the host bind
# mount, and once filled it persists. A dependency added on the host is otherwise NEVER seen by
# the container ("Module not found: Can't resolve 'x'", not fixed by `up --build`).
# Dropping the volume is no fix either: native binaries (sass-embedded, sharp, swc) built on a
# macOS host do not run in Linux. Syncing the volume with the lockfile at start is the cure.
CMD ["sh", "-c", "yarn install --frozen-lockfile && yarn dev"]
