# Node.js 26.15.1-slim
FROM node@sha256:733cc443cf6497f7bbaa3e522c0367f36a806b53713eae68cbc28bfbc5e8849b AS build
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN npm install -g corepack@0.36.0 --ignore-scripts && corepack enable

WORKDIR /app
COPY . .
RUN --mount=type=cache,id=dialogporten-pnpm,target=/pnpm/store pnpm install --frozen-lockfile --prefer-offline

ARG BUILD_VERSION
ENV BUILD_VERSION=${BUILD_VERSION}
RUN pnpm --filter frontend run build

# `EXPOSE`, `ENV` and `CMD` in this stage is only used for dev
EXPOSE 80
ENV PORT=80
CMD ["pnpm", "--filter", "frontend", "run", "dev", "--host", "0.0.0.0"]

# ---

# nginx 1.31.9-alpine
FROM nginx@sha256:90b6bd2aec278b16b98221d64deb1d6d35d164567f507ab0716e6053878315aa AS nginx

# Copy the generated frontend build
COPY --from=build /app/packages/frontend/dist/ /usr/share/nginx/html/

# Copy nginx configuration
COPY ./packages/frontend/nginx.conf /etc/nginx/conf.d/default.conf

# Add the startup script
COPY --chmod=755 ./packages/frontend/start.sh /start.sh

RUN sed -i -e '/^user /d' -e 's#^pid .*#pid /tmp/nginx.pid;#' /etc/nginx/nginx.conf \
  && mv /usr/share/nginx/html/index.html /usr/share/nginx/index.html.template \
  && install -o nginx -g nginx -m 644 /dev/null /usr/share/nginx/html/index.html \
  && chown -R nginx:nginx /var/cache/nginx

USER 101

# Expose port 8080
EXPOSE 8080

# Use the custom entrypoint script
CMD ["/start.sh"]
