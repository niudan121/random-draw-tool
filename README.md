# 随机抽奖工具

一个轻量、简洁、适配手机屏幕的网页随机抽奖小工具。无需安装依赖，下载项目后直接打开 `index.html` 即可使用，也可以部署到 GitHub Pages。

## 功能

- 按行输入或粘贴参与者名单
- 自动忽略空白行
- 设置中奖人数
- 可开启或关闭“不重复中奖”
- 使用浏览器 Web Crypto API 生成随机索引（不支持时回退到 `Math.random()`）
- 展示中奖名单，并支持复制结果
- 纯前端运行，名单不会上传到服务器

## 项目结构

```text
random-draw-tool/
├── index.html    # 页面结构
├── style.css     # 样式与响应式布局
├── script.js     # 抽奖逻辑
├── README.md     # 项目说明
├── LICENSE       # MIT 开源许可证
└── .gitignore    # Git 忽略规则
```

## 本地运行

1. 下载或克隆本项目。
2. 使用浏览器打开 `index.html`。
3. 在“参与名单”中每行输入一位参与者。
4. 设置中奖人数和是否允许重复中奖。
5. 点击“开始抽奖”。

无需 Node.js、构建工具或第三方依赖。

## 发布到 GitHub

### 方法一：网页上传

1. 登录 GitHub，点击 **New repository** 创建仓库。
2. 仓库名称可填写 `random-draw-tool`。
3. 将本项目中的所有文件上传到仓库根目录。
4. 进入仓库 **Settings → Pages**。
5. 在 **Build and deployment** 中选择 **Deploy from a branch**。
6. Branch 选择 `main`，目录选择 `/ (root)`，保存。
7. 等待 GitHub Pages 部署完成，页面会显示网站地址。

### 方法二：Git 命令行

在项目文件夹中执行：

```bash
git init
git add .
git commit -m "Initial commit: random draw tool"
git branch -M main
git remote add origin https://github.com/你的用户名/random-draw-tool.git
git push -u origin main
```

然后按上面的 GitHub Pages 步骤启用网页部署。

## 抽奖逻辑说明

- 开启“不重复中奖”时，会先对名单去重，再进行抽取。
- 关闭“不重复中奖”时，同名条目会被视为独立抽奖名额。
- 当设置的中奖人数超过可抽取人数时，程序会自动调整为可抽取人数。
- 这是一个轻量级娱乐工具，不提供可审计的公开开奖证明，不建议用于高价值或有法律/合规要求的抽奖活动。

## 隐私

所有名单处理均在当前浏览器页面内完成。项目没有后端服务，不会主动上传或保存参与者名单。刷新页面后，当前输入和抽奖结果不会保留。

## License

本项目采用 MIT License，详见 `LICENSE`。
