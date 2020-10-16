部署合约



# 安装 truffle 

```
$ nvm install --lts && nvm use --lts
$ yarn add truffle
$ yarn add web3
$ truffle version                                                                                                                                           ~/github/myself/truffle-demo
Truffle v5.1.44 (core: 5.1.44)
Solidity - 0.4.17 (solc-js)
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
https://gist.github.com/plutoegg/a8794a24dfa84d0b0104141612b52977
```


# 以太坊主网地址

```
0xdac17f958d2ee523a2206206994597c13d831ec7
```


#  部署参数
修改 2_deploy_contracts.js 文件， 填入参数。
分别为: 

| 中文名 | 英文名 | 参数值 |
| -----  | -----  | ----- |
|  发行总量 | totalSupply | 10184907979686358 |
|  代币符号 | symbol |  Tether USD |
|  代币名称 | name | USDT |
|  代币精度 | decimals |  6 |
