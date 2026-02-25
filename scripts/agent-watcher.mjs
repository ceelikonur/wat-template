import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STATE_FILE = path.join(__dirname, '..', '.agents', 'state.json');

// Ensure .agents dir exists
fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true });

// Initialize state file if missing
if (!fs.existsSync(STATE_FILE)) {
    fs.writeFileSync(STATE_FILE, JSON.stringify({ status: 'IDLE' }, null, 2));
}

console.log(`[Watcher] 🚀 Multi-agent watcher started`);
console.log(`[Watcher] 👀 Watching: ${STATE_FILE}`);
console.log(`[Watcher] 💡 To trigger: set status to "PENDING_CLAUDE" in state.json`);

let isProcessing = false;

function handleStateChange() {
    if (isProcessing) return;

    try {
        const rawData = fs.readFileSync(STATE_FILE, 'utf-8');
        if (!rawData.trim()) return;

        const state = JSON.parse(rawData);

        // ─── PENDING_CLAUDE: delegate task to Claude CLI ───
        if (state.status === 'PENDING_CLAUDE' && state.instruction) {
            isProcessing = true;
            console.log(`\n[Watcher] ⚡ PENDING_CLAUDE detected! Task: ${state.task_id || 'unknown'}`);
            console.log(`[Watcher] 📋 Instruction: ${state.instruction.slice(0, 120)}...`);

            state.status = 'PROCESSING';
            fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));

            try {
                const systemPrompt = `You are an autonomous sub-agent in the WAT framework. 
Use your available MCP tools to complete the instruction precisely. 
Report results clearly. Working directory: ${path.join(__dirname, '..')}`;

                const prompt = `${systemPrompt}\n\nInstruction: ${state.instruction}`;

                const output = execSync(`claude -p "${prompt}" --dangerously-skip-permissions`, {
                    encoding: 'utf-8',
                    stdio: 'pipe',
                    cwd: path.join(__dirname, '..'),
                    timeout: 5 * 60 * 1000, // 5 min timeout
                });

                console.log(`[Watcher] ✅ Task completed.`);
                console.log(`\n--- RESULT ---\n${output.trim()}\n--------------\n`);

                state.status = 'COMPLETED';
                state.result_payload = output.trim();
                state.completed_at = new Date().toISOString();
                fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));

            } catch (cmdError) {
                console.error(`[Watcher] ❌ Task failed:`, cmdError.message);
                state.status = 'FAILED';
                state.result_payload = `ERROR: ${cmdError.stdout || cmdError.stderr || cmdError.message}`;
                fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
            } finally {
                isProcessing = false;
            }
        }
    } catch (err) {
        console.error(`[Watcher] Parse error:`, err.message);
    }
}

fs.watch(STATE_FILE, (eventType) => {
    if (eventType === 'change') {
        // Small delay to avoid partial reads
        setTimeout(handleStateChange, 100);
    }
});

// Check on startup
handleStateChange();
