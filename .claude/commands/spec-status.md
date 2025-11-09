---
description: Show status of all OpenSpec changes and specs
---

# OpenSpec Status Overview

Please give me a comprehensive status overview of all OpenSpec work.

**What to show:**

1. **Active Changes** (in progress)
   - Run `openspec list` to get all active changes
   - For each change, show:
     - Change ID
     - Purpose (from proposal.md first line)
     - Task progress (X/Y tasks complete)
     - Status (in spec/align/execute/verify phase?)

2. **Delivered Capabilities** (built and deployed)
   - Run `openspec list --specs` to get all specs
   - For each spec, show:
     - Capability name
     - Brief description (from spec.md)
     - Number of requirements

3. **Recently Archived** (completed work)
   - List contents of `openspec/changes/archive/`
   - Show most recent 5 archived changes with dates
   - Format: `YYYY-MM-DD - change-name`

4. **Summary Statistics:**
   - Total active changes
   - Total delivered capabilities
   - Total archived changes

5. **Recommendations:**
   - Any changes that need attention?
   - Any blocked work?
   - Ready to archive?
   - Conflicts between changes?

**Format the output as a dashboard** - clear, scannable, actionable.
