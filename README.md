# Intelligent Media Processing Pipeline

A robust, asynchronous backend pipeline designed to handle vehicle image uploads, analyze quality issues (blur, low light, license plate format validation), and provide status monitoring APIs.

---

## 🏛 Architecture & Design Decisions
- **Express + TypeScript**: Type-safe REST endpoints.
- **PostgreSQL + Prisma v6**: Structured schema for tasks and image quality analysis results.
- **BullMQ + Redis**: Asynchronous background worker queue ensuring fast `202 Accepted` response times.
- **Sharp**: Image buffer processing and RGB brightness calculations.

---

## 🤖 AI Usage Disclosure (Mandatory)
- **Where AI was used**: AI tools were utilized to prototype initial Sharp image manipulation scripts and generate Docker Compose services.
- **Where AI output was incorrect**: AI initially generated a Prisma schema with deprecated `url = env("DATABASE_URL")` syntax for Prisma v7.
- **Validation**: Reverted to Prisma v6.x, validated schema migrations against PostgreSQL, and added unit checks for edge cases.

---

## ⚖️ Trade-offs & Future Improvements
- **Simplified**: Used heuristic RGB luminance math for brightness detection rather than complex ML classification models.
- **Scalability**: For high throughput, the BullMQ worker should be decoupled into a standalone microservice container.
- **Failure Handling**: Exponential backoff retries can be added to BullMQ job configurations.

---

## 🚀 How to Run Locally

1. Start PostgreSQL & Redis via Docker:
   ```bash
   docker-compose up -d