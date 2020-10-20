部署合约

# 创建 python3 虚拟环境  并 安装依赖包

```
$ virtualenv --python=3 ~/deploy-env3
$ source ~/deploy-env3/bin/activate
$ pip3 install -r requirements.txt
```


# 安装 truffle 

```
$ nvm install --lts && nvm use --lts
$ yarn add truffle
$ yarn add web3
$ truffle version                                                                                                                                           
Truffle v5.1.44 (core: 5.1.44)
Solidity - 0.7.1 (solc-js)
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
0xD533a949740bb3306d119CC777fa900bA034cd52
```


#  部署参数
修改 2_deploy_contracts.js 文件， 填入参数。
分别为: 

| 中文名 | 英文名 | 参数值 |
| -----  | -----  | ----- |
|  代币名称 | name | Curve DAO Token |
|  代币符号 | symbol |  CRV |
|  代币精度 | decimals |  18 |
