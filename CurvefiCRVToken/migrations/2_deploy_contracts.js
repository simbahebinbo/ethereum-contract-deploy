var CRV = artifacts.require("CRV");


module.exports = function(deployer) {
  deployer.deploy(CRV, 'Curve DAO Token', 'CRV', '18');
};
