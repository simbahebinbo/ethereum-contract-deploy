部署合约

# 安装 truffle 

```
$ nvm install --lts && nvm use --lts
$ yarn add truffle
$ yarn add web3
$ truffle version                                                                                                                                           ~/github/myself/truffle-demo
Truffle v5.1.44 (core: 5.1.44)
Solidity - 0.5.11 (solc-js)
Node v12.19.0
Web3.js v1.2.1
```

# 安装 ganache

```
$ brew cask install ganache
```

# 编译

```
$ truffle compile
```

# 部署到 ganache

```
$ truffle migrate --network ganacheNet
```


# 官方代码

```

```


# 以太坊主网地址

```
0x0316EB71485b0Ab14103307bf65a021042c6d380
```


#  部署参数
修改 2_deploy_contracts.js 文件， 填入参数。
分别为: 

| 中文名 | 英文名 | 参数值 |
| -----  | -----  | ----- |
| 管理员 | owner0 | 管理员地址。如：0x6a3104b045a7b83DBC07b2727E49202D13610739 |
| 管理员 | owner1 | 管理员地址。如：0x4b6C8B0f4bF1fF7C7C9d84D0c693cfe7783EC97D |
| 管理员 | owner2 | 管理员地址。如：0x75cef4754A365f5CCf78C5EA149fb066f97a4C05 |


