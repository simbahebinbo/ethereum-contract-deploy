部署合约

# 安装 truffle 

```
$ nvm install --lts && nvm use --lts
$ yarn add truffle
$ yarn add web3
$ truffle version                                                                                                                                           ~/github/myself/truffle-demo
Truffle v5.1.44 (core: 5.1.44)
Solidity - 0.5.12 (solc-js)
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
0x6B175474E89094C44Da98b954EedeAC495271d0F
```


#  部署参数
修改 2_deploy_contracts.js 文件， 填入参数。
分别为: 

| 中文名 | 英文名 | 参数值 |
| -----  | -----  | ----- |
| 链编号 | chainid | 根据实际情况填写。ganache 默认为 5777。 |



