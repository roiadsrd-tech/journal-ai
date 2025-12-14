# Implementation Plan: Personal Context Platform

## Overview
This document outlines the roadmap to build the privacy-first, AI-driven personal context platform. We will evolve the existing "Journal AI" Next.js application into a full-stack solution with a database and robust API.

## Tech Stack Strategy
- **Framework**: Next.js 14 (App Router) - Handles both Frontend (React) and Backend (API Routes).
- **Database**: Prisma ORM with SQLite (Dev) / PostgreSQL (Prod).
- **Authentication**: NextAuth.js (Flexible, supports privacy-first).
- **AI**: OpenAI SDK (compatible with Groq API).
- **Styling**: Vanilla CSS Modules (as per initial project constraints) + Framer Motion.

## Milestones

### Week 0: Foundation (Current Focus)
- [x] Project scaffolding (Next.js)
- [ ] Database Schema Setup (Prisma) across Users, Prompts, Responses, Goals.
- [ ] API Infrastructure (OpenAPI/Swagger documentation setup).
- [ ] AI Service Layer verification.

### Week 1: Core Data & Insights (MVP)
- [ ] Authentication (Signup/Login).
- [ ] Response Ingestion API (`POST /api/responses`).
- [ ] Personal Insights Dashboard (UI + AI Aggregation).
- [ ] Switch storage from `localStorage` to DB.

### Week 2: Goals & Routines
- [ ] Goal Extraction Service (AI).
- [ ] Goals Management UI (Kanban).
- [ ] Weekly Check-in System (Cron jobs).

### Week 3: Advanced Features
- [ ] Correlation Explorer.
- [ ] Business Dashboard.
- [ ] Exports & Privacy Controls.
