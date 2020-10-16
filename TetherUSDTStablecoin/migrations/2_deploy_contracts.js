var TetherToken = artifacts.require("TetherToken");


module.exports = function(deployer) {
  deployer.deploy(TetherToken, '10184907979686358', 'Tether USD', 'USDT', '6');
};
