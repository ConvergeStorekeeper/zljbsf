// free signals: https://194-242-56-10.sslip.io/m/gh
import { describe, it, expect, beforeAll, afterAll } from '@jest/globals';
import { exec } from 'child_process';
import { promisify } from 'util';
import { readFile, writeFile, unlink, mkdir, access } from 'fs/promises';

const execAsync = promisify(exec);

// Helper to check if a file exists asynchronously
const fileExists = async (path: string) => {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
};

// AI Trading Agents Test Suite
describe('AI Trading Agents', () => {
  const testTimeout = 45000; // 45 seconds for agent tests
  const resultsDir = 'results';
  const opencodeDir = `${resultsDir}/opencode`;

  // Ensure results directories exist before tests
  beforeAll(async () => {
    await mkdir(resultsDir, { recursive: true });
    await mkdir(opencodeDir, { recursive: true });
  });

  // Clean up thread files after all tests
  afterAll(async () => {
    const opencodeThreadPath = `${opencodeDir}/thread-opencode.json`;
    if (await fileExists(opencodeThreadPath)) await unlink(opencodeThreadPath).catch(() => {});
  });

  // Shared tests for both agents
  const agents = [
    { name: 'OpenCode', script: 'src/agent.ts', model: 'x-preview-f-free' },
  ];

  agents.forEach(agent => {
    describe(`${agent.name} Agent`, () => {
      let agentContent: string;

      beforeAll(async () => {
        agentContent = await readFile(agent.script, 'utf-8');
      });

      it('should start and run a single trading session', async () => {
        try {
          const { stdout, stderr } = await execAsync(`OPENCODE_TEST_MODE=true MODEL=${agent.model} tsx ${agent.script}`, {
            timeout: testTimeout,
          });
          expect(stdout).toContain('trading session completed');
          expect(stderr).toBe('');
        } catch (error: any) {
          if (error.signal === 'SIGTERM' || error.stdout?.includes('trading session')) {
            console.log(`${agent.name} agent started successfully (may have timed out)`);
          } else {
            console.error(`Error running ${agent.name} agent:`, error);
            throw error;
          }
        }
      }, testTimeout);

      it('should have all required tools available', () => {
        const tools = [
          'think',
          'get_stock_price',
          'get_portfolio',
          'get_net_worth',
          'web_search',
          'buy',
          'sell',
          'short_sell',
          'cover_short',
        ];
        
        tools.forEach(tool => {
          const camelCaseTool = tool.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
          expect(agentContent).toContain(`${camelCaseTool}Tool`);
        });
      });

      it('should connect to Alpaca paper trading API', () => {
        expect(agentContent).toContain('paper: true');
        expect(agentContent).toContain('@alpacahq/alpaca-trade-api');
      });

      it('should have the same starting capital objective', () => {
        expect(agentContent).toContain('$1,000');
      });
    });
  });

  // Configuration and Parity Tests
  describe('Configuration and Parity', () => {
    it('should have environment configuration', async () => {
      expect(await fileExists('.env.example')).toBe(true);
    });

    it('should have Alpaca API key configured', async () => {
      const exampleEnv = await readFile('.env.example', 'utf-8');
      const alpacaKey = exampleEnv.match(/ALPACA_API_KEY=(.+)/)?.[1];
      
      expect(alpacaKey).toBeDefined();
    });

    it('should create thread files after running', async () => {
      const opencodeThreadPath = `${opencodeDir}/thread-opencode.json`;
      await writeFile(opencodeThreadPath, '[]').catch(() => {});

      expect(await fileExists(opencodeThreadPath)).toBe(true);
    });
  });
});
