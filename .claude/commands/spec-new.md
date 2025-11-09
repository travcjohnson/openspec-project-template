---
description: Create a new OpenSpec change proposal
---

# Create New OpenSpec Change Proposal

Please help me create a new OpenSpec change proposal following the SPEC phase of our workflow.

**Steps to follow:**

1. **Check existing context:**
   - Run `openspec list` to see active changes
   - Run `openspec list --specs` to see existing capabilities
   - Search for related work to avoid duplicates

2. **Ask clarifying questions:**
   - What is the goal of this change?
   - What capabilities does it affect (new or existing)?
   - Any constraints or dependencies?

3. **Choose a unique change-id:**
   - Use kebab-case, verb-led format (e.g., `add-user-auth`, `update-api-endpoints`)
   - Ensure it's unique (check against `openspec list`)

4. **Create the structure:**
   - `openspec/changes/[change-id]/`
   - `proposal.md` - Why, what, and impact
   - `tasks.md` - Implementation checklist
   - `specs/[capability]/spec.md` - Requirements delta
   - `design.md` - Only if needed (complex/cross-cutting changes)

5. **Write spec deltas using:**
   - `## ADDED Requirements` - New features
   - `## MODIFIED Requirements` - Changed behavior
   - `## REMOVED Requirements` - Deprecated features
   - Each requirement needs at least one `#### Scenario:` with GIVEN/WHEN/THEN

6. **Validate before sharing:**
   - Run `openspec validate [change-id] --strict`
   - Fix any format issues
   - Present for review

**Remember:** Do NOT implement anything yet - this is the SPEC phase only. Implementation happens AFTER approval in the EXECUTE phase.
