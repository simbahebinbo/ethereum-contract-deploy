var DAI = artifacts.require("DAI");


module.exports = function(deployer) {
  deployer.deploy(DAI, 5777);
};
