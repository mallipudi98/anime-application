# Moonarc — Anime Application

An original anime-inspired merchandise storefront inspired by the architecture and feature set of the `one/master` Java e-commerce project. Built for Saikumar's DevOps practice with a fresh design and original generated illustrations.

## Features

- Eight fictional anime-themed merchandise products, category filters, search, sorting and product details
- Wishlist, bag quantities, removal and theme selection, persisted in browser storage
- Server-validated INR pricing, free delivery on orders of ₹1,499 or more, demo order endpoint and health endpoint
- Responsive layout and keyboard-accessible dialogs
- Maven WAR, Java 17, Jakarta Servlet 6, Tomcat 10.1, Docker multi-stage build
- GitHub Actions, Jenkins and Azure Pipelines example CI definitions

## Local run (Ubuntu)

Install a JDK 17 and Maven, then:

```bash
mvn clean verify
```

Deploy `target/anime-application.war` to Tomcat 10.1's webapps folder, start Tomcat, and visit `http://localhost:8080/anime-application/`.

## Docker

```bash
docker build -t anime-application:1.0 .
docker run --rm -p 8080:8080 --name anime-shop anime-application:1.0
```

Visit `http://localhost:8080/` and test the deployment with `curl http://localhost:8080/api/health`.

## API

- `GET /api/health` returns application health as JSON.
- `POST /api/orders` accepts URL-encoded `items` with product-ID and quantity pairs, for example `moon-tee:1,star-pins:2`. The backend rejects unknown IDs, duplicate items, empty bags, and quantities outside 1–10.

```bash
curl -X POST http://localhost:8080/api/orders --data-urlencode 'items=moon-tee:1,star-pins:2'
```

Checkout is strictly a demonstration: no real payments, personal data, OTPs, email or order persistence. This is not a live fulfillment or streaming platform. The reference project has payment/SMS/SMTP integrations; these were intentionally not copied to avoid real transactions or third-party credentials during practice. Do not enable real payment until you have a secure, provider-tested order system and a production privacy/security design.

The original product illustrations and generated hero are fictional anime-inspired artwork; no official anime assets or recognizable commercial characters are included. Product visual catalog and prices are sample data.

## CI/CD

- GitHub Actions: push to `master` triggers Maven verification, WAR artifact and Docker build.
- Jenkins: configure a Linux agent with Java 17, Maven and Docker; create a Pipeline from SCM.
- Azure DevOps: configure a pipeline using `azure-pipelines.yml`.

No deployment credentials, cloud account configuration, or container-registry secrets are included. Build automation is supplied; deployment is a separate practice step.
