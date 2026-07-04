FROM node:22-alpine AS frontend-builder

WORKDIR /app

COPY web/vue ./web/vue

RUN cd web/vue \
    && npm install --legacy-peer-deps --no-audit --no-fund \
    && NODE_OPTIONS=--openssl-legacy-provider npm run build

FROM golang:1.24-alpine AS builder

RUN apk update \
    && apk add --no-cache git ca-certificates make bash

WORKDIR /app

COPY . .
COPY --from=frontend-builder /app/web/vue/dist ./web/public

RUN go run github.com/rakyll/statik -src=web/public -dest=internal -f \
    && CGO_ENABLED=0 make gocron \
    && CGO_ENABLED=0 make node

FROM alpine:3.20

RUN apk add --no-cache ca-certificates tzdata \
    && addgroup -S app \
    && adduser -S -g app app

RUN cp /usr/share/zoneinfo/Asia/Shanghai /etc/localtime

WORKDIR /app

COPY --from=builder /app/bin/gocron .
COPY --from=builder /app/bin/gocron-node .

RUN chown -R app:app ./

EXPOSE 5920

USER app

ENTRYPOINT ["/app/gocron", "web"]
