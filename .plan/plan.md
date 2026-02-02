
# AI Project Discovery & Spec Generator
## Turn client conversations into clean MVPs and PRDs in minutes

---

### 🎯 Product Overview

An internal web tool for Project Managers that standardizes software project discovery through structured questionnaires and AI-powered document generation. The system forces complete, structured inputs using industry-verified discovery questions, then uses OpenRouter's free AI models to generate professional MVP and PRD documents—all without hallucination or assumptions.

**Target Users**: Internal PMs only (no user roles, single admin-type access)

---

### 🔐 1. Authentication (Convex Auth)

**Simple Admin-Only Login**
- Email/password authentication using Convex Auth with Password provider
- No user roles needed (all users are PMs with full access)
- Protected routes requiring authentication
- Clean, professional login page

**Setup Requirements (You'll need to do after implementation):**
- Create a Convex account at convex.dev
- Run `npx convex dev` in your terminal to initialize
- Provide the `VITE_CONVEX_URL` to the project

---

### 📊 2. Main Dashboard

**Dashboard-Heavy Design featuring:**
- **Stats Overview Cards**: Total projects, documents generated this month, completion rate
- **Recent Projects Grid**: Quick access cards with status indicators (Draft/In Progress/Generated)
- **Quick Actions**: Prominent "New Project" button
- **Search & Filter**: Find projects by name or client

---

### 📁 3. Project Management

**Project Creation**
- Project name (required)
- Client name (optional)
- Industry/sector selection dropdown
- Brief project description

**Project List**
- Grid/list view toggle
- Status badges: Draft → Questionnaire Complete → Documents Generated
- Created date, client name, quick actions (view, delete)

---

### 📝 4. Structured Discovery Questionnaire

**42 Industry-Verified Questions organized by 7 Categories:**

**A. Business Context (8 questions)**
- What is the goal of your business?
- What do you want to achieve in 1-3 years?
- What does success look like for your business?
- Who are the primary stakeholders and decision-makers?
- What industry or sector does this project serve?
- How would you describe your target audience?
- What is your expected timeline for this project?
- What is your budget range for this project?

**B. Problem Statement (6 questions)**
- What is the core problem you're trying to solve?
- Why is solving this problem important right now?
- What happens if this problem remains unsolved?
- Who else is affected by this problem?
- What have you tried before to solve this problem?
- What blocked those previous attempts from succeeding?

**C. Target Users (5 questions)**
- Who are the primary users of this system?
- What are their roles and responsibilities?
- What is the most frustrating part of their current workflow?
- What tools do they currently use?
- What does success look like for these users?

**D. Functional Requirements (8 questions)**
- What are the must-have features for the first version?
- Walk me through the main user journey or workflow
- What actions must users be able to perform?
- What data needs to be captured, stored, or displayed?
- Are there any reporting or analytics requirements?
- Should users be able to export data? In what format?
- What notifications or alerts are needed?
- Are there any search or filtering requirements?

**E. Non-Functional Requirements (6 questions)**
- How many concurrent users do you expect?
- What performance expectations do you have?
- Are there specific security or compliance requirements?
- Do you need the system to be accessible on mobile devices?
- Are there any accessibility requirements?
- What languages/regions should be supported?

**F. Integrations & Technical (5 questions)**
- What existing systems need to integrate with this solution?
- Are there specific technologies or platforms you require?
- Do you have existing infrastructure or cloud preferences?
- Are there any APIs or third-party services to connect?
- Who will maintain or operate the solution long-term?

**G. Constraints & Risks (4 questions)**
- What constraints could limit this project?
- Are there any compliance or legal requirements?
- What are the biggest risks if this project fails?
- What internal approvals or sign-offs are required?

**Question Types:**
- Short text, Long text, Yes/No, Multi-select options

**Questionnaire UX:**
- Progress bar showing completion percentage
- Section-by-section navigation with sidebar
- Auto-save as draft
- Validation for required fields

---

### 🤖 5. AI Document Generation (OpenRouter via Convex HTTP Actions)

**Core Principles (enforced in system prompts):**
- ❌ AI never invents or assumes information
- ❌ No "best practices" unless client stated them
- ✅ Explicitly flags missing information
- ✅ Uses professional PM/BA language
- ✅ Deterministic, reproducible outputs

**Data Normalization:**
Before AI processing, answers converted to structured JSON with:
- Explicit marking of unanswered questions as "Not specified by client"
- Verbatim preservation of ambiguous answers
- Categorized grouping for AI context

**Generated Documents:**

**MVP Definition includes:**
- Executive Summary
- Problem Statement
- Target Users & Personas
- Core Features (must-haves only)
- Out of Scope (explicitly flagged)
- Success Metrics
- ⚠️ Missing Information section

**PRD (Product Requirements Document) includes:**
- Product Overview
- Business Objectives
- User Personas
- Detailed Functional Requirements
- Non-Functional Requirements
- Technical Constraints
- Integration Requirements
- Assumptions & Dependencies
- Risks & Mitigations
- ⚠️ Missing Information section

**AI Security:**
- OpenRouter API key stored securely in Convex environment variables
- AI calls made via Convex HTTP Actions (never from browser)

---

### 📄 6. Document Viewer & Export

**Professional Document Display:**
- Clean, structured sections with clear hierarchy
- Collapsible sections for easy navigation
- "Missing Information" sections highlighted in yellow/warning style
- Table of contents sidebar

**Export Features (for sending to clients):**
- **Copy Section**: Copy individual sections to clipboard
- **Export as Markdown**: Full document download
- **Export as PDF**: Professional PDF generation for client delivery
- Print-friendly view

**Read-Only Documents:**
- Documents not directly editable (ensures AI consistency)
- "Regenerate" option if questionnaire is updated

---

### 📚 7. Project History

**Project Archive:**
- Full list of all projects with search
- Filter by status (Draft, Complete, Archived)
- Sort by date created or last modified

**Project Detail View:**
- Project metadata (name, client, dates)
- Questionnaire summary with completion status
- All generated documents (MVP, PRD)
- Quick access to PDF export

---

### 🎨 Design System

**Dashboard-Heavy Aesthetic:**
- Data-rich cards with stats and progress indicators
- Professional dark/light color palette
- Clean typography with clear hierarchy
- Status badges with color coding (Draft=gray, In Progress=blue, Generated=green)
- Icon-enhanced navigation using Lucide icons
- Responsive sidebar navigation
- Tables with sorting/filtering

---

### 🛠️ Technical Architecture

**Frontend (React + TypeScript + Vite):**
- React Router for navigation
- Form engine for questionnaire handling
- Document viewer with section navigation
- PDF export using browser/library
- Tailwind CSS + shadcn/ui components

**Backend (Convex):**
- Convex Auth with Password provider for authentication
- Convex Database for all data storage
- Convex HTTP Actions for secure OpenRouter API calls
- Real-time updates (Convex built-in)

**Database Schema (Convex):**
- `users` - User accounts (via authTables)
- `projects` - Project metadata (name, client, status, userId)
- `questionnaire_answers` - Answers per project and question
- `generated_documents` - MVP and PRD content per project

**External Services:**
- OpenRouter (free models) for AI generation
- API key secured in Convex environment variables

---

### 📋 Setup Steps After Implementation

You will need to complete these steps:

1. **Create Convex Account**: Sign up at convex.dev
2. **Initialize Convex**: Run `npx convex dev` in your terminal
3. **Add VITE_CONVEX_URL**: Copy the URL from Convex dashboard
4. **Add OpenRouter Key**: Add `OPENROUTER_API_KEY` to Convex environment variables
5. **Deploy**: Run `npx convex deploy` when ready for production

---

### 🚀 What You'll Get

1. ✅ Fully functional internal PM tool
2. ✅ 42 industry-verified discovery questions
3. ✅ AI-generated MVP and PRD documents (no hallucinations)
4. ✅ PDF export for client delivery
5. ✅ Dashboard with project stats and history
6. ✅ Secure API key handling via Convex
7. ✅ Real-time data sync (Convex built-in)
