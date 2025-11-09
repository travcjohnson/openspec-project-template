# OpenSpec + Spec-First AI Project Template

> **Think Claude Projects, but cracked. Organized orchestration for any knowledge work project.**

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/travcjohnson/openspec-project-template/releases)
[![OpenSpec](https://img.shields.io/badge/OpenSpec-0.14.0-green.svg)](https://github.com/Fission-AI/OpenSpec)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

A production-ready project management system for **any knowledge work** - not just code. Market research, content creation, business analysis, strategic planning, video production - if you're working with AI to create deliverables, this gives you structure, clarity, and full historical context.

**Built by a product manager who got tired of AI chaos. Spec-driven development, reimagined for knowledge workers.** 🚀

---

## 🤔 The Problem

You're working with AI (Claude, ChatGPT, whatever) and this keeps happening:

### Scenario 1: The Code Dump
```
You: "Add user authentication"
AI: *generates 847 lines of code across 12 files*
You: "Wait, this isn't what I wanted..."
```

### Scenario 2: The Research Black Hole
```
You: "Research our competitors"
AI: *generates 50 pages of scattered findings*
You: "How do I even organize this? What was the original question?"
```

### Scenario 3: The Context Loss
```
Day 1: "Write a marketing strategy"
Day 30: "Why did we decide on this approach again?"
AI: "I don't have context from that conversation..."
You: "Great, now I have to reconstruct everything..."
```

**The real issue:** AI is powerful, but **chaotic**. Without structure:
- ❌ You don't know what you're getting until it's already done
- ❌ No clear definition of "done"
- ❌ Context gets lost between conversations
- ❌ Can't track progress or handoff to team members
- ❌ Every project feels like starting from scratch

---

## ✨ The Solution

This template gives you **organized orchestration** for any AI-assisted project:

### Before Starting Work:
1. 📝 **SPEC** - Define the deliverable (market research report, content piece, analysis, feature - whatever you're building)
2. 🤝 **ALIGN** - AI confirms understanding, you approve the plan
3. ✅ **Only then** does work begin

### During Execution:
4. 🛠️ **EXECUTE** - Work happens **one task at a time** (no overwhelming dumps)
5. ✔️ **VERIFY** - Validate against your original requirements
6. 📦 **ARCHIVE** - Preserve full context forever

**Result:** Clear deliverables. Trackable progress. Complete historical record.

**Think of it as:** Git for knowledge work. Project management for AI collaboration. Claude Projects with actual structure.

---

## 🎯 What You Can Build With This

This isn't just for code. It's for **any deliverable**:

### 📊 Business & Strategy
- **Market research reports** - Define scope → Research → Synthesize → Archive findings
- **Competitive analysis** - Track methodology, preserve insights, audit trail
- **Business plans** - Section-by-section with clear acceptance criteria
- **Strategic roadmaps** - Versioned, contextual, traceable

### ✍️ Content & Creative
- **Blog posts & articles** - Outline → Draft → Edit → Publish (all tracked)
- **Marketing campaigns** - Strategy → Assets → Copy → Launch (with full context)
- **Video production workflows** - Pre-production → Production → Post (specs for each phase)
- **Social media calendars** - Planned, reviewed, archived

### 🔬 Research & Analysis
- **Data analysis projects** - Questions → Methods → Findings → Reports
- **Literature reviews** - Sources → Synthesis → Conclusions (all preserved)
- **User research** - Protocol → Interviews → Insights → Recommendations
- **Technical documentation** - Incremental, reviewable, contextual

### 💻 Technical Projects
- **Software features** - Requirements → Implementation → Testing → Deployment
- **API integrations** - Spec → Build → Verify → Document
- **Infrastructure changes** - Plan → Execute → Validate → Archive
- **Bug fixes** - Root cause → Solution → Verification → Knowledge capture

### Why This Works for All of These:

**Same 5-phase workflow, different deliverables:**
1. Spec what you want (report, feature, analysis, content)
2. Align with AI on the plan
3. Execute incrementally
4. Verify against requirements
5. Archive with full context

**The power:** It's not about the type of work - it's about having **structure** for AI collaboration.

---

## 🎯 Why You'd Want This

### If you're doing knowledge work with AI:
- ✅ **No more chaos** - Clear deliverables instead of scattered outputs
- ✅ **Trackable progress** - Know exactly what's done vs pending
- ✅ **Context preservation** - Never lose the "why" behind decisions
- ✅ **Easy handoffs** - Team members can pick up where you left off

### If you're a product manager (like me):
- ✅ **Familiar workflow** - Specs, user stories, acceptance criteria
- ✅ **AI as team member** - Same process you'd use with engineers
- ✅ **Audit trail** - Show stakeholders exactly what was delivered
- ✅ **Iterate confidently** - Historical context enables smart changes

### If you're learning with AI:
- ✅ **Learn by doing** - See patterns emerge from real projects
- ✅ **Understand the "why"** - Specs force you to think through requirements
- ✅ **No expertise needed** - Structure guides you through complexity
- ✅ **Build portfolio** - Archived projects show your growth

### If you're managing deliverables:
- ✅ **Transparent progress** - Dashboard view of all work
- ✅ **Quality controls** - Validation at every phase
- ✅ **Stakeholder updates** - Clear status at any time
- ✅ **Scope management** - Prevent feature/content creep

---

## 🚀 What You Get

This isn't just docs - it's a **complete, working system**:

### 🎛️ OpenSpec Framework
Proven spec-driven development structure from [Fission-AI](https://github.com/Fission-AI/OpenSpec)

### ⚡ Custom Slash Commands
7 commands that guide you through the entire workflow:
- `/spec-new` - Start a feature
- `/spec-next-task` - Get next thing to build
- `/spec-validate` - Check your work
- ...and more

### 🤖 AI Integration
Works seamlessly with Claude Code (other AI assistants supported via OpenSpec)

### 📚 Complete Documentation
- Step-by-step workflow guide
- Troubleshooting playbook
- Real-world examples
- Best practices from actual usage

### 🛠️ Automation Scripts
Task parser utility, validation helpers, progress tracking

---

## 💪 Real-World Examples

### Example 1: Market Research Report

**Before this template:**
```
You: "Research our top 5 competitors in the SaaS space"
AI: *generates 73 pages of unstructured findings*
You: "Where's the summary? What were the original questions?
     How do I share this with my team?"
```

**With this template:**
```bash
# SPEC Phase (10 minutes)
/spec-new  # "Competitor analysis for SaaS market"
# Define: scope, research questions, deliverable format
# Output: Clear spec with acceptance criteria

# ALIGN Phase (5 minutes)
/spec-read competitor-analysis
# AI: "I understand you want:
#  - Top 5 competitors by market share
#  - Pricing comparison matrix
#  - Feature gap analysis
#  - Executive summary (2 pages max)"
You: "Approved"

# EXECUTE Phase (2-3 hours, task-by-task)
/spec-next-task competitor-analysis
# Task 1: Identify top 5 competitors (research + validation)
# ✅ Complete, review, approve

/spec-next-task competitor-analysis
# Task 2: Create pricing comparison matrix
# ✅ Complete, review, approve

# Continue until done...
# Each deliverable is reviewed before moving forward

# VERIFY Phase (15 min)
/spec-validate competitor-analysis
# Check: All research questions answered?
#        Executive summary < 2 pages?
#        Sources cited?

# ARCHIVE Phase (2 min)
/spec-archive competitor-analysis
# Preserved forever with:
#  - Original research questions
#  - Methodology used
#  - Findings and rationale
#  - Date completed
```

**Result:** Professional deliverable, full traceability, easy to update in 6 months.

---

### Example 2: Content Creation

**Before this template:**
```
You: "Write a blog post about our new feature"
AI: *generates 2000 words*
You: "This doesn't match our voice... and you missed the key benefit...
     and wait, what was the target audience again?"
```

**With this template:**
```bash
# SPEC Phase
/spec-new  # "Blog post: Introducing Smart Analytics"
# Define:
#  - Target audience: Product managers at B2B SaaS companies
#  - Key message: Save 10 hours/week on reporting
#  - Tone: Professional but approachable
#  - Length: 800-1200 words
#  - Required sections: Problem, Solution, How It Works, CTA

# ALIGN Phase
/spec-read blog-smart-analytics
# AI confirms understanding, you approve

# EXECUTE Phase (task-by-task)
# Task 1: Outline (5 bullet points)
# Task 2: Introduction (hook + problem statement)
# Task 3: Solution overview (benefits, not features)
# Task 4: How it works (3 steps)
# Task 5: CTA (clear next action)
# Each task reviewed before next begins

# VERIFY Phase
# Check against original spec:
#  - Right tone? ✅
#  - Right length? ✅
#  - Key message clear? ✅
#  - All sections included? ✅

# ARCHIVE Phase
# Future you (or team) can see:
#  - Why this angle was chosen
#  - What the target audience was
#  - How it performed (add later)
```

**Result:** On-brand content, no surprises, repeatable process.

---

### Example 3: Software Feature (Yes, it still works for code!)

**Before this template:**
```
You: "Add user authentication"
AI: *generates 847 lines across 12 files*
You: "Wait, I wanted OAuth, not custom auth..."
```

**With this template:**
```bash
# SPEC Phase
/spec-new  # "Add OAuth authentication"
# Requirements clearly defined upfront

# EXECUTE Phase (task-by-task)
# Task 1: OAuth config (30 lines)
# Task 2: Login route (50 lines)
# Task 3: Token validation (40 lines)
# Each task: small, reviewable, matches spec
```

**Result:** Same value as before, but works for ANY deliverable.

---

## ⚙️ Installation & Setup

### Prerequisites

You'll need these installed first:

```bash
# Node.js (for OpenSpec CLI and scripts)
node --version  # Should be v18 or higher
# Don't have it? → https://nodejs.org/

# Git (for version control)
git --version
# Don't have it? → https://git-scm.com/

# Claude Code (for AI assistance)
# Get it → https://claude.com/claude-code

# GitHub CLI (optional but recommended)
gh --version
# Don't have it? → https://cli.github.com/
```

### Step 1: Install OpenSpec CLI

```bash
npm install -g @fission-ai/openspec@latest

# Verify installation
openspec --version
# Should show: 0.14.0 or higher
```

### Step 2: Create Your Project from Template

**Option A: Using GitHub (Recommended)**

1. Go to https://github.com/travcjohnson/openspec-project-template
2. Click the green **"Use this template"** button
3. Name your repo (e.g., `my-awesome-project`)
4. Clone it:
   ```bash
   gh repo clone yourusername/my-awesome-project
   cd my-awesome-project
   ```

**Option B: Using GitHub CLI (Faster)**

```bash
# Create new repo from template
gh repo create my-awesome-project \
  --template travcjohnson/openspec-project-template \
  --public \
  --clone

cd my-awesome-project
```

**Option C: Manual Clone**

```bash
# Clone the template
git clone https://github.com/travcjohnson/openspec-project-template.git my-awesome-project
cd my-awesome-project

# Remove template's git history
rm -rf .git
git init
git checkout -b main
```

### Step 3: Customize for Your Project

Edit `openspec/project.md` and replace all `[bracketed sections]`:

```bash
# Open in your editor
code openspec/project.md  # VS Code
# or
vim openspec/project.md   # Vim
# or
nano openspec/project.md  # Nano
```

**What to fill in:**
- Project purpose and goals
- Tech stack (language, framework, database)
- Coding conventions (naming, style)
- Domain context (industry terms, workflows)
- Constraints (timeline, budget, resources)

**Example:**
```markdown
## Project Overview

### Purpose
[DELETE THIS] Build an AI tool for video editors...

### Tech Stack
[DELETE THIS] Python, FastAPI, SQLite...
```

### Step 4: Commit Your Customizations

```bash
git add openspec/project.md
git commit -m "feat: customize project for my use case"
git push
```

### Step 5: Start Building! 🎉

```bash
# See what's available
openspec list

# Create your first feature
/spec-new

# Follow the prompts, and you're off!
```

---

## 🎬 Quick Start (TL;DR)

```bash
# 1. Install OpenSpec
npm install -g @fission-ai/openspec@latest

# 2. Create from template
gh repo create my-project --template travcjohnson/openspec-project-template --clone
cd my-project

# 3. Customize
code openspec/project.md  # Fill in [brackets]

# 4. Build
/spec-new
```

**That's it!** You're ready to build with AI the right way.

---

## What's Included

### OpenSpec Framework

```
openspec/
├── project.md              # Project context template
├── AGENTS.md               # AI assistant instructions
├── specs/                  # Delivered capabilities (initially empty)
└── changes/                # Active and archived work
```

### Custom Slash Commands

```
.claude/commands/
├── spec-new.md            # Create change proposal (SPEC)
├── spec-read.md           # Review proposal (ALIGN)
├── spec-next-task.md      # Get next task (EXECUTE)
├── spec-validate.md       # Validate format (VERIFY)
├── spec-archive.md        # Archive change (ARCHIVE)
├── spec-status.md         # Overview of all work
└── spec-workflow.md       # Explain workflow
```

### Automation Scripts

```
scripts/
├── openspec-task-parser.js    # Task management utility
└── README.md                  # Script documentation
```

### Documentation

```
docs/
└── WORKFLOW.md            # Complete workflow guide
```

---

## The Workflow

### SPEC Phase: Create Change Proposal

```
/spec-new
```

- Define what to build BEFORE building it
- Write proposal, spec deltas, tasks
- Validate format: `openspec validate --strict`

### ALIGN Phase: Review and Approve

```
/spec-read [change-id]
```

- Ensure everyone understands the spec
- Ask clarifying questions
- Get explicit approval before implementing

### EXECUTE Phase: Build Task-by-Task

```
/spec-next-task [change-id]
```

- Implement ONE task at a time
- Follow spec exactly
- Check off tasks immediately

### VERIFY Phase: Validate Implementation

```
/spec-validate [change-id]
```

- Check spec format
- Test requirements
- Verify all tasks complete

### ARCHIVE Phase: Complete and Preserve

```
/spec-archive [change-id]
```

- Archive to `changes/archive/YYYY-MM-DD-[change-id]/`
- Update `specs/` with delivered capabilities
- Preserve historical context

---

## Key Features

### ✅ Spec-Driven Development
- Requirements defined BEFORE coding
- AI builds exactly what's specified
- No scope creep

### ✅ Incremental Progress
- Work task-by-task
- Small, reviewable changes
- Clear completion criteria

### ✅ Historical Context
- All changes archived with timestamps
- Evolution tracked over time
- Rationale preserved

### ✅ AI Integration
- Custom slash commands for Claude Code
- Task automation scripts
- Clear instructions in AGENTS.md

### ✅ Quality Controls
- Format validation
- Scenario-based testing
- Code review checklist

---

## Commands Reference

### Slash Commands

| Command | Phase | Purpose |
|---------|-------|---------|
| `/spec-new` | SPEC | Create change proposal |
| `/spec-read [id]` | ALIGN | Review proposal |
| `/spec-next-task [id]` | EXECUTE | Get next task |
| `/spec-validate [id]` | VERIFY | Check format |
| `/spec-archive [id]` | ARCHIVE | Complete change |
| `/spec-status` | Any | Overview |
| `/spec-workflow` | Any | Show guide |

### OpenSpec CLI

```bash
openspec list                  # Active changes
openspec list --specs          # Delivered capabilities
openspec show [item]           # View details
openspec validate [item]       # Check format
openspec archive [id] --yes    # Archive change
```

### Task Parser

```bash
node scripts/openspec-task-parser.js list [id]      # List tasks
node scripts/openspec-task-parser.js next [id]      # Next task
node scripts/openspec-task-parser.js complete [id] [n]  # Mark complete
node scripts/openspec-task-parser.js status [id]    # Show progress
```

---

## File Structure

```
project-root/
├── .claude/
│   └── commands/           # Custom slash commands
├── .git/                   # Git repository
├── .gitignore
├── openspec/
│   ├── project.md          # Project context (customize this!)
│   ├── AGENTS.md           # AI instructions
│   ├── specs/              # Delivered capabilities
│   └── changes/            # Active/archived work
├── scripts/
│   ├── openspec-task-parser.js
│   └── README.md
├── docs/
│   └── WORKFLOW.md         # Complete guide
├── src/                    # Your source code here
├── tests/                  # Your tests here
└── README.md               # This file
```

---

## Best Practices

1. **Keep changes small** - Single feature per change, 3-10 tasks
2. **Write clear requirements** - Use SHALL/MUST, be specific
3. **Test with scenarios** - GIVEN/WHEN/THEN for each requirement
4. **Validate frequently** - Run `openspec validate --strict` often
5. **Ask questions** - Don't assume, clarify ambiguities
6. **Preserve context** - Archive properly, update docs
7. **One task at a time** - Complete before moving to next
8. **Follow the workflow** - Don't skip phases

---

## Example Usage

### Creating a New Feature

```bash
# 1. Start SPEC phase
/spec-new

# Claude asks questions, you answer
# Creates: openspec/changes/add-user-auth/

# 2. Review (ALIGN phase)
/spec-read add-user-auth

# Claude summarizes, you approve

# 3. Implement (EXECUTE phase)
/spec-next-task add-user-auth

# Claude implements task 1
# Repeat until all tasks done

# 4. Validate (VERIFY phase)
/spec-validate add-user-auth

# 5. Archive (ARCHIVE phase)
/spec-archive add-user-auth

# Done! Feature is built, tested, and archived
```

---

## Customization

### For New Projects

1. Copy template to new directory
2. Edit `openspec/project.md`:
   - Replace `[bracketed sections]` with specifics
   - Update tech stack
   - Define conventions
   - Add domain context
3. Initialize git (if needed)
4. Start creating features!

### Adding More Automation

- Add scripts to `scripts/` directory
- Create new slash commands in `.claude/commands/`
- Update `docs/WORKFLOW.md` with custom processes

---

## 🏗️ How It Works

### The 5-Phase Workflow

```
📝 SPEC → 🤝 ALIGN → 🛠️ EXECUTE → ✔️ VERIFY → 📦 ARCHIVE
```

**1. SPEC Phase** (5-15 min)
- Define what you want to deliver (research, content, analysis, code - anything)
- Use `/spec-new` to create proposal
- AI helps structure your thinking
- Clear success criteria defined upfront

**2. ALIGN Phase** (2-5 min)
- Review spec with `/spec-read [change-id]`
- AI summarizes what it will deliver
- You ask questions, clarify, approve
- **No work starts until you approve!**

**3. EXECUTE Phase** (varies by deliverable)
- Use `/spec-next-task [change-id]` to get next task
- AI completes ONE task at a time
- You review each small piece
- Check off when approved: `- [x]`

**4. VERIFY Phase** (10-20 min)
- Run `/spec-validate [change-id]`
- Validate against requirements
- Confirm all tasks complete
- Quality checklist passed

**5. ARCHIVE Phase** (2 min)
- Run `/spec-archive [change-id]`
- Moves to `changes/archive/YYYY-MM-DD-[change-id]/`
- Updates knowledge base
- Preserves full context forever

### Key Principle

**Specs are the source of truth. Deliverables implement specs. Not the other way around.**

If something's wrong, you fix the spec first, then regenerate the deliverable. This prevents drift and keeps AI aligned with your intent - whether you're building software, creating content, or conducting research.

---

## 📚 Documentation

| Resource | Description |
|----------|-------------|
| **[docs/WORKFLOW.md](docs/WORKFLOW.md)** | Complete workflow guide with examples |
| **[openspec/project.md](openspec/project.md)** | Project context template (customize this!) |
| **[openspec/AGENTS.md](openspec/AGENTS.md)** | AI assistant instructions |
| **[scripts/README.md](scripts/README.md)** | Automation script documentation |

---

## 🛟 Support & Community

### Need Help?

1. **Read the docs** - [docs/WORKFLOW.md](docs/WORKFLOW.md) covers 95% of questions
2. **Run `/spec-workflow`** - Interactive guide in Claude Code
3. **Check examples** - See patterns in the workflow guide
4. **Open an issue** - [GitHub Issues](https://github.com/travcjohnson/openspec-project-template/issues)

### Share Your Wins

Built something cool with this template? Let me know!
- Tweet at me: [@travcjohnson](https://twitter.com/travcjohnson) (if you know my handle)
- Open a discussion: [GitHub Discussions](https://github.com/travcjohnson/openspec-project-template/discussions)
- Show it off: Add a "Built with OpenSpec Template" badge

### Contributing

Found a bug? Have an improvement?

1. **Fork the repo**
2. **Make your changes**
3. **Submit a PR**
4. **Share what you learned**

All contributions welcome - from typo fixes to major features!

---

## 🙏 Credits

**Built on the shoulders of giants:**
- **[OpenSpec](https://github.com/Fission-AI/OpenSpec)** by Fission-AI - Spec-driven development framework
- **[Claude Code](https://claude.com/claude-code)** by Anthropic - AI collaboration tool
- **Spec-First AI** methodology - Product management principles applied to AI collaboration

**Created by:** [Travis Johnson](https://github.com/travcjohnson)
- Product manager who got tired of AI chaos
- Reimagined spec-driven development for knowledge workers
- Building in public, sharing what works

**The insight:** The same principles that make software development organized (specs, incremental delivery, historical context) work for **any** knowledge work. This template proves it.

---

## 📄 License

MIT License - Use it however you want, personally or commercially.

See [LICENSE](LICENSE) for details.

---

## ⭐ Star This Repo

If this template brings structure to your AI chaos, give it a star! ⭐

It helps others discover it and motivates me to keep improving it.

---

<div align="center">

**Ready to orchestrate AI like a pro?**

[**Use This Template →**](https://github.com/travcjohnson/openspec-project-template/generate)

Built with ❤️ by someone who was tired of AI chaos and zero historical context.

*Not just for code. For any deliverable.*

**Version 1.0.0** | Last Updated: 2025-11-08

</div>
