# Node.js 26.15.1-slim
FROM node@sha256:733cc443cf6497f7bbaa3e522c0367f36a806b53713eae68cbc28bfbc5e8849b AS base
ENV PNPM_HOME="/pnpm"
ENV COREPACK_HOME="/corepack"
ENV PATH="$PNPM_HOME:$PATH"
RUN npm install -g corepack@0.36.0 --ignore-scripts && corepack enable

WORKDIR /app

FROM base AS dev
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY --chown=node:node packages/bff ./packages/bff
COPY --chown=node:node packages/fastify-graphiql ./packages/fastify-graphiql
COPY packages/node-logger ./packages/node-logger
RUN --mount=type=cache,id=dialogporten-pnpm,target=/pnpm/store pnpm install --frozen-lockfile --prefer-offline
RUN pnpm --filter bff run build

ENV PORT=8080
EXPOSE $PORT

USER node

FROM base AS build
COPY . .
RUN --mount=type=cache,id=dialogporten-pnpm,target=/pnpm/store pnpm install --frozen-lockfile --prefer-offline

RUN pnpm turbo build

ARG BUILD_VERSION
ENV BUILD_VERSION=${BUILD_VERSION}

ENV PORT=8080

EXPOSE $PORT

USER node

CMD [ "pnpm", "--filter", "bff", "run", "start" ]
