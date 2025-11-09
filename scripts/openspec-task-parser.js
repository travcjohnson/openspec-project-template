#!/usr/bin/env node

/**
 * OpenSpec Task Parser
 *
 * Utility script to parse and manage tasks from OpenSpec tasks.md files.
 * Helps sync OpenSpec tasks with Claude Code TodoWrite system.
 *
 * Usage:
 *   node openspec-task-parser.js list <change-id>          # List all tasks
 *   node openspec-task-parser.js next <change-id>          # Show next incomplete task
 *   node openspec-task-parser.js complete <change-id> <n>  # Mark task N as complete
 *   node openspec-task-parser.js status <change-id>        # Show task completion status
 *   node openspec-task-parser.js claude <change-id>        # Generate Claude Code TodoWrite format
 */

const fs = require('fs');
const path = require('path');

// Constants
const OPENSPEC_DIR = 'openspec';
const CHANGES_DIR = 'changes';

/**
 * Parse tasks.md file and extract tasks
 * @param {string} tasksPath - Path to tasks.md file
 * @returns {Array} Array of task objects
 */
function parseTasks(tasksPath) {
  if (!fs.existsSync(tasksPath)) {
    throw new Error(`Tasks file not found: ${tasksPath}`);
  }

  const content = fs.readFileSync(tasksPath, 'utf-8');
  const lines = content.split('\n');
  const tasks = [];

  let currentSection = '';

  lines.forEach((line, index) => {
    // Detect section headers (e.g., "## 1. Implementation")
    if (line.match(/^##\s+(.+)$/)) {
      currentSection = line.match(/^##\s+(.+)$/)[1];
    }

    // Parse task lines (- [ ] or - [x])
    const taskMatch = line.match(/^-\s+\[([ x])\]\s+(.+)$/);
    if (taskMatch) {
      const [, status, description] = taskMatch;
      tasks.push({
        lineNumber: index,
        section: currentSection,
        completed: status === 'x',
        description: description.trim(),
        raw: line
      });
    }
  });

  return tasks;
}

/**
 * Get path to tasks.md for a change
 * @param {string} changeId - Change ID
 * @returns {string} Path to tasks.md
 */
function getTasksPath(changeId) {
  const projectRoot = process.cwd();
  return path.join(projectRoot, OPENSPEC_DIR, CHANGES_DIR, changeId, 'tasks.md');
}

/**
 * List all tasks
 * @param {string} changeId - Change ID
 */
function listTasks(changeId) {
  const tasksPath = getTasksPath(changeId);
  const tasks = parseTasks(tasksPath);

  console.log(`\n📋 Tasks for: ${changeId}\n`);

  let currentSection = '';
  tasks.forEach((task, index) => {
    if (task.section !== currentSection) {
      currentSection = task.section;
      console.log(`\n${currentSection}`);
    }

    const status = task.completed ? '✅' : '⬜';
    const number = index + 1;
    console.log(`  ${status} ${number}. ${task.description}`);
  });

  const completed = tasks.filter(t => t.completed).length;
  const total = tasks.length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  console.log(`\n📊 Progress: ${completed}/${total} tasks (${percentage}%)\n`);
}

/**
 * Show next incomplete task
 * @param {string} changeId - Change ID
 */
function showNextTask(changeId) {
  const tasksPath = getTasksPath(changeId);
  const tasks = parseTasks(tasksPath);

  const nextTask = tasks.find(t => !t.completed);

  if (!nextTask) {
    console.log(`\n✅ All tasks complete for: ${changeId}\n`);
    console.log('Ready for VERIFY phase!\n');
    return;
  }

  const taskNumber = tasks.indexOf(nextTask) + 1;

  console.log(`\n⬜ Next Task (${taskNumber}/${tasks.length}):\n`);
  console.log(`Section: ${nextTask.section}`);
  console.log(`Task: ${nextTask.description}\n`);
}

/**
 * Mark a task as complete
 * @param {string} changeId - Change ID
 * @param {number} taskNumber - Task number (1-indexed)
 */
function completeTask(changeId, taskNumber) {
  const tasksPath = getTasksPath(changeId);
  const content = fs.readFileSync(tasksPath, 'utf-8');
  const lines = content.split('\n');
  const tasks = parseTasks(tasksPath);

  const taskIndex = taskNumber - 1;
  if (taskIndex < 0 || taskIndex >= tasks.length) {
    throw new Error(`Invalid task number: ${taskNumber}. Must be 1-${tasks.length}`);
  }

  const task = tasks[taskIndex];
  if (task.completed) {
    console.log(`\n⚠️  Task ${taskNumber} is already complete.\n`);
    return;
  }

  // Update the line
  const lineNumber = task.lineNumber;
  lines[lineNumber] = lines[lineNumber].replace('- [ ]', '- [x]');

  // Write back to file
  fs.writeFileSync(tasksPath, lines.join('\n'), 'utf-8');

  console.log(`\n✅ Marked task ${taskNumber} as complete:\n`);
  console.log(`   ${task.description}\n`);

  // Show next task
  const remainingTasks = tasks.slice(taskIndex + 1).filter(t => !t.completed);
  if (remainingTasks.length > 0) {
    console.log(`⬜ Next task: ${remainingTasks[0].description}\n`);
  } else {
    console.log(`🎉 All tasks complete! Ready for VERIFY phase.\n`);
  }
}

/**
 * Show task completion status
 * @param {string} changeId - Change ID
 */
function showStatus(changeId) {
  const tasksPath = getTasksPath(changeId);
  const tasks = parseTasks(tasksPath);

  const completed = tasks.filter(t => t.completed).length;
  const total = tasks.length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  console.log(`\n📊 Status for: ${changeId}\n`);
  console.log(`   Completed: ${completed}/${total} tasks`);
  console.log(`   Progress:  ${percentage}%`);
  console.log(`   Phase:     ${completed === total ? 'VERIFY' : 'EXECUTE'}\n`);

  // Show incomplete tasks
  const incomplete = tasks.filter(t => !t.completed);
  if (incomplete.length > 0) {
    console.log(`⬜ Remaining tasks:\n`);
    incomplete.forEach((task, index) => {
      console.log(`   ${index + 1}. ${task.description}`);
    });
    console.log();
  }
}

/**
 * Generate Claude Code TodoWrite format
 * @param {string} changeId - Change ID
 */
function generateClaudeFormat(changeId) {
  const tasksPath = getTasksPath(changeId);
  const tasks = parseTasks(tasksPath);

  console.log(`\n📝 Claude Code TodoWrite Format:\n`);
  console.log(JSON.stringify(tasks.map((task, index) => ({
    content: task.description,
    activeForm: task.description.replace(/^(\w+)/, (match) => `${match}ing`).replace(/^Create/, 'Creating').replace(/^Add/, 'Adding').replace(/^Implement/, 'Implementing').replace(/^Write/, 'Writing').replace(/^Update/, 'Updating'),
    status: task.completed ? 'completed' : (index === tasks.findIndex(t => !t.completed) ? 'in_progress' : 'pending')
  })), null, 2));
  console.log();
}

/**
 * Main CLI handler
 */
function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  const changeId = args[1];

  if (!command || !changeId) {
    console.log(`
OpenSpec Task Parser

Usage:
  node openspec-task-parser.js list <change-id>          # List all tasks
  node openspec-task-parser.js next <change-id>          # Show next incomplete task
  node openspec-task-parser.js complete <change-id> <n>  # Mark task N as complete
  node openspec-task-parser.js status <change-id>        # Show task completion status
  node openspec-task-parser.js claude <change-id>        # Generate Claude Code TodoWrite format

Examples:
  node openspec-task-parser.js list add-user-auth
  node openspec-task-parser.js next add-user-auth
  node openspec-task-parser.js complete add-user-auth 1
  node openspec-task-parser.js status add-user-auth
  node openspec-task-parser.js claude add-user-auth
    `);
    process.exit(1);
  }

  try {
    switch (command) {
      case 'list':
        listTasks(changeId);
        break;
      case 'next':
        showNextTask(changeId);
        break;
      case 'complete':
        const taskNumber = parseInt(args[2], 10);
        if (isNaN(taskNumber)) {
          throw new Error('Task number must be a number');
        }
        completeTask(changeId, taskNumber);
        break;
      case 'status':
        showStatus(changeId);
        break;
      case 'claude':
        generateClaudeFormat(changeId);
        break;
      default:
        throw new Error(`Unknown command: ${command}`);
    }
  } catch (error) {
    console.error(`\n❌ Error: ${error.message}\n`);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

// Export for use as module
module.exports = {
  parseTasks,
  getTasksPath,
  listTasks,
  showNextTask,
  completeTask,
  showStatus,
  generateClaudeFormat
};
