// Простий мок-провайдер, який імітує методи, необхідні для send.js
class MockProvider {
  constructor() {
    this.network = { name: 'mocknet', chainId: 1337 };
  }

  async getNetwork() {
    return this.network;
  }

  async getFeeData() {
    return {
      maxFeePerGas: null,
      maxPriorityFeePerGas: null,
      gasPrice: null
    };
  }

  async estimateGas(tx) {
    return BigInt(21000);
  }

  async getBalance(address) {
    return BigInt('1000000000000000000'); // 1 ETH
  }

  async sendTransaction(tx) {
    console.log('[mockProvider] simulate sendTransaction:');
    console.log(JSON.stringify(tx, null, 2));
    return {
      hash: '0xFAKETXHASH' + Math.floor(Math.random() * 1e9).toString(16),
      wait: async (confirmations = 1) => ({ blockNumber: 123456 + Math.floor(Math.random() * 1000) })
    };
  }
}

export default MockProvider;