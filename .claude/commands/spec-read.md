---
description: Read an OpenSpec change or spec for context (ALIGN phase)
---

# Read OpenSpec Change or Spec

Please help me understand an existing OpenSpec change or specification.

**What to do:**

1. **Identify what to read:**
   - If I specify a change-id, read the change proposal
   - If I specify a capability, read the delivered spec
   - If unsure, run `openspec list` and `openspec list --specs` to show options

2. **For a change proposal, read and summarize:**
   - `openspec/changes/[change-id]/proposal.md` - Why and what
   - `openspec/changes/[change-id]/specs/[capability]/spec.md` - Requirements delta
   - `openspec/changes/[change-id]/tasks.md` - Implementation steps
   - `openspec/changes/[change-id]/design.md` - Technical decisions (if exists)

3. **Provide a summary including:**
   - **Purpose**: What problem does this solve?
   - **Scope**: What's changing?
   - **Requirements**: List ADDED/MODIFIED/REMOVED requirements
   - **Tasks**: How many tasks, what's the breakdown?
   - **Status**: What's completed vs pending?

4. **For delivered specs, read:**
   - `openspec/specs/[capability]/spec.md` - Current requirements
   - `openspec/specs/[capability]/design.md` - Architecture (if exists)
   - Summarize what this capability does and how it works

5. **Ask clarifying questions if:**
   - Anything in the spec is ambiguous
   - Requirements seem incomplete
   - Tasks need more detail
   - Design decisions aren't clear

**This is the ALIGN phase** - make sure we understand BEFORE implementing.
