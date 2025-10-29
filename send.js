#!/usr/bin/env node
import { ethers as ethersImport } from "ethers";
import MockProvider from "./mockProvider.js";

// Автовизначення версії ethers (v5 чи v6)
const ethers = ethersImport.utils ? ethersImport : {
  ...ethersImport,
  utils: ethersImport
};

const args = process.argv.slice(2);
const options = {
  mock: args.includes("--mock"),
  to: args.includes("--to") ? args[args.indexOf("--to") + 1] : null,
  amount: args.includes("--amount") ? args[args.indexOf("--amount") + 1] : null,
};

if (!options.to || !options.amount) {
  console.error("❌ Missing parameters. Usage: node send.js --mock --to <address> --amount <ETH>");
  process.exit(1);
}

async function main() {
  console.log("\n🧩", options.mock ? "MOCK MODE: No real network calls will be made." : "LIVE MODE");

  const provider = options.mock ? new MockProvider() : new ethers.providers.JsonRpcProvider(process.env.RPC_URL);
  const wallet = options.mock
    ? { address: "0xMockWalletAddress" }
    : new ethers.Wallet(process.env.PRIVATE_KEY, provider);

  try {
    const tx = {
      to: options.to,
      value: ethers.utils.parseEther(options.amount.toString()),
    };

    console.log(`Would send ${options.amount} ETH to ${options.to}`);

    const txResponse = await provider.sendTransaction(tx);
    console.log(`TX hash: ${txResponse.hash}`);

    const receipt = await txResponse.wait();
    console.log(`✅ Transaction confirmed in block ${receipt.blockNumber}`);
  } catch (err) {
    console.error("❌ Error occurred:", err.message);
  }
}

main();
