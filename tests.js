import { exec } from 'child_process';
import { promisify } from 'util';
const execAsync = promisify(exec);

const tests = [
  { name: 'Send small ETH', cmd: 'node send.js --mock --to 0x1111111111111111111111111111111111111111 --amount 0.1' },
  { name: 'Send large ETH', cmd: 'node send.js --mock --to 0x2222222222222222222222222222222222222222 --amount 5' },
  { name: 'Send ERC20 token', cmd: 'node send.js --mock --to 0x3333333333333333333333333333333333333333 --amount 100 --tokenAddress 0xTokenAddress --decimals 18' },
  { name: 'Edge case: zero amount', cmd: 'node send.js --mock --to 0x4444444444444444444444444444444444444444 --amount 0' }
];

async function runTest(test) {
  console.log(`\n--- Running: ${test.name} ---`);
  try {
    const { stdout } = await execAsync(test.cmd);
    console.log(stdout);
  } catch (err) {
    console.error(`❌ Error in ${test.name}:`, err.message);
  }
}

async function runAll() {
  console.log(`Running ${tests.length} tests in parallel...`);
  await Promise.all(tests.map(runTest));
  console.log('\n✅ All tests completed.');
}

runAll();