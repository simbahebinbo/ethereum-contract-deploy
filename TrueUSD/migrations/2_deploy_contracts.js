var TrueUSD = artifacts.require("TrueUSD");

module.exports = function(deployer) {
  deployer.deploy(TrueUSD);
};
