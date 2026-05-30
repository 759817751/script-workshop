# 部署指南

## 快速部署到 Vercel

### 步骤 1: 准备数据库

1. 访问 [Neon](https://neon.tech) 并注册账号
2. 创建新项目,选择区域(推荐 AWS Asia Pacific)
3. 复制连接字符串,格式如下:
   ```
   postgresql://user:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require
   ```

### 步骤 2: 推送代码到 GitHub

```bash
# 如果还没有 GitHub 仓库,先创建一个
# 访问 https://github.com/new 创建新仓库,名称: script-workshop

# 添加远程仓库
git remote add origin https://github.com/你的用户名/script-workshop.git

# 推送代码
git push -u origin master
```

### 步骤 3: 部署到 Vercel

1. 访问 [Vercel](https://vercel.com) 并登录(可以用 GitHub 账号登录)

2. 点击 "Add New..." → "Project"

3. 导入你的 GitHub 仓库 `script-workshop`

4. 配置环境变量:
   - 点击 "Environment Variables"
   - 添加以下变量:
     - `DATABASE_URL`: 粘贴你的 Neon 连接字符串
     - `DIRECT_URL`: 粘贴相同的连接字符串

5. 点击 "Deploy" 开始部署

6. 等待 2-3 分钟,部署完成后会显示你的网站地址

### 步骤 4: 初始化数据库

部署完成后,数据库表会自动创建(通过 Prisma)。

如果需要添加示例模板数据,可以创建 seed 脚本。

## 完成!

现在你可以访问你的网站了! 🎉

网站地址格式: `https://script-workshop-xxx.vercel.app`

## 常见问题

### Q: 部署失败怎么办?
A: 检查 Vercel 部署日志,通常是环境变量配置问题。确保 DATABASE_URL 正确。

### Q: 如何更新网站?
A: 只需要推送代码到 GitHub,Vercel 会自动重新部署:
```bash
git add .
git commit -m "更新内容"
git push
```

### Q: 数据库连接失败?
A: 确保 Neon 数据库的连接字符串包含 `?sslmode=require` 参数。

## 本地开发

```bash
# 安装依赖
npm install

# 配置环境变量
cp .env.example .env
# 编辑 .env 填入数据库连接

# 生成 Prisma 客户端
npx prisma generate

# 推送数据库 schema
npx prisma db push

# 启动开发服务器
npm run dev
```

访问 http://localhost:3000
