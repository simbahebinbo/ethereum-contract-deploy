var HBTCToken = artifacts.require("HBTCToken");


module.exports = function(deployer) {
  deployer.deploy(HBTCToken, "0x6a3104b045a7b83DBC07b2727E49202D13610739", "0x4b6C8B0f4bF1fF7C7C9d84D0c693cfe7783EC97D", "0x75cef4754A365f5CCf78C5EA149fb066f97a4C05");
};
