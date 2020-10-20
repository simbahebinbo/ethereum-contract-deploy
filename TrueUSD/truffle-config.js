module.exports = {
   // Uncommenting the defaults below 
   // provides for an easier quick-start with Ganache.
   // You can also follow this format for other networks;
   // see <http://truffleframework.com/docs/advanced/configuration>
   // for more details on how to specify configuration options!
  
  networks: {
    development: {
      host: "172.18.18.141",
      port: 8545,
      network_id: "*",
      from: '0xC719405D30703230359Afe351f32E364aB26E8EE',
      gasPrice: 21000,
      gas: 4700000
    },
    test: {
      host: "172.18.18.141",
      port: 8545,
      network_id: "*"
    },
    // 部署到 ganache 上
    ganacheNet: {
     host: "127.0.0.1",     // Localhost (default: none)
     port: 7545,            // Standard Ethereum port (default: none)
     network_id: "*",       // Any network (default: none)
    }
  },

  compilers: {
        solc: {
            version: "0.6.10", // A version or constraint - Ex. "^0.5.0"
            // Can also be set to "native" to use a native solc
            parser: "solcjs", // Leverages solc-js purely for speedy parsing
        }
    }
  
};

