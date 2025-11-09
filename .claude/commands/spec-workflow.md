---
description: Explain the OpenSpec + Spec-First AI workflow
---

# OpenSpec Workflow Guide

The OpenSpec + Spec-First AI workflow has 5 phases:

---

## 🎯 SPEC Phase: Create Change Proposal

**Goal:** Define WHAT to build BEFORE building it

**Steps:**
1. Run `/spec-new` to create a new change proposal
2. Write `proposal.md` - Why this change matters
3. Write spec deltas in `specs/[capability]/spec.md`:
   - `## ADDED Requirements` - New features
   - `## MODIFIED Requirements` - Changed behavior
   - `## REMOVED Requirements` - Deprecated features
4. Write `tasks.md` - Break work into small, reviewable chunks
5. Write `design.md` (optional) - Technical decisions for complex changes
6. Run `openspec validate [change-id] --strict`

**Exit Criteria:** Proposal is complete, validated, and ready for review

---

## 🤝 ALIGN Phase: Review and Approve

**Goal:** Ensure everyone understands BEFORE implementing

**Steps:**
1. Run `/spec-read [change-id]` to review the proposal
2. Claude summarizes understanding:
   - What problem are we solving?
   - What's changing?
   - What requirements are affected?
3. Ask clarifying questions if anything is ambiguous
4. Discuss and refine spec if needed
5. Get human approval to proceed

**Exit Criteria:** Spec is clear, unambiguous, and approved

---

## 🛠️ EXECUTE Phase: Implement Task-by-Task

**Goal:** Build exactly what's specified, incrementally

**Steps:**
1. Run `/spec-next-task [change-id]` to see next task
2. Claude implements ONE task at a time
3. Reference spec requirements throughout
4. Check off task when complete: `- [x]`
5. Repeat until all tasks done

**Rules:**
- One task at a time (no skipping ahead)
- Follow spec exactly (no scope creep)
- Ask questions if spec is unclear
- Update tasks.md as you go

**Exit Criteria:** All tasks checked off, implementation complete

---

## ✅ VERIFY Phase: Validate Against Spec

**Goal:** Ensure implementation matches spec

**Steps:**
1. Run `/spec-validate [change-id]` to check format
2. Review implementation against each spec requirement
3. Test scenarios (GIVEN/WHEN/THEN)
4. Verify all tasks are complete
5. Code review and quality check

**Checks:**
- [ ] All requirements met?
- [ ] All scenarios pass?
- [ ] `openspec validate --strict` passes?
- [ ] All tasks checked off?
- [ ] Code follows project conventions?
- [ ] No security vulnerabilities?

**Exit Criteria:** Implementation verified, ready for deployment

---

## 📦 ARCHIVE Phase: Complete and Preserve

**Goal:** Archive completed work, preserve history

**Steps:**
1. Deploy implementation
2. Run `/spec-archive [change-id]`
3. Archive moves to `changes/archive/YYYY-MM-DD-[change-id]/`
4. Specs updated in `specs/[capability]/`
5. Update project.md with learnings

**What Happens:**
- Change folder moves to archive with timestamp
- Delivered specs updated with new requirements
- Historical record preserved
- Working directory stays clean

**Exit Criteria:** Change archived, specs updated, ready for next work

---

## 📋 Quick Command Reference

- `/spec-new` - Start SPEC phase (create proposal)
- `/spec-read [change-id]` - Enter ALIGN phase (review)
- `/spec-next-task [change-id]` - Work in EXECUTE phase (implement)
- `/spec-validate [change-id]` - Enter VERIFY phase (validate)
- `/spec-archive [change-id]` - Complete ARCHIVE phase (finish)
- `/spec-status` - See everything at a glance

---

## 💡 Key Principles

1. **Specs are the source of truth** - When in doubt, refer to spec
2. **Small, reviewable changes** - Break work into manageable chunks
3. **Ask, don't assume** - Clarify before implementing
4. **One task at a time** - Focus prevents errors
5. **Validate continuously** - Catch issues early

---

## 🚀 Example Flow

```
User: "I want to add user authentication"

1. SPEC:    /spec-new → Create proposal for add-user-auth
2. ALIGN:   /spec-read add-user-auth → Review and approve
3. EXECUTE: /spec-next-task add-user-auth → Implement task 1
            /spec-next-task add-user-auth → Implement task 2
            ... (repeat for all tasks)
4. VERIFY:  /spec-validate add-user-auth → Check format
            Test implementation → Verify requirements
5. ARCHIVE: /spec-archive add-user-auth → Complete and archive
```

**Result:** User auth is built, tested, documented, and archived!

---

Want to see the current status? Run `/spec-status`

Need help with a specific phase? Ask me!
