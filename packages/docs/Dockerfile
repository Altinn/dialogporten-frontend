# Node.js 26.15.1-slim
FROM node@sha256:733cc443cf6497f7bbaa3e522c0367f36a806b53713eae68cbc28bfbc5e8849b AS build
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN npm install -g corepack@0.36.0 --ignore-scripts && corepack enable

WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY packages/docs ./packages/docs
RUN --mount=type=cache,id=dialogporten-pnpm,target=/pnpm/store pnpm install --frozen-lockfile --prefer-offline

# For dev
ENV ASTRO_TELEMETRY_DISABLED=1
EXPOSE 80
CMD ["pnpm", "--filter", "docs", "run", "dev", "--port", "80", "--host", "0.0.0.0"]

