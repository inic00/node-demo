 <!-- mddir 出现目录文件 --> 
 <!-- node为后端  vue3前端vue-admin -->
|-- Vue-node
    |-- .gitignore
    |-- README.md
    |-- auto-imports.d.ts
    |-- components.d.ts
    |-- env.d.ts
    |-- index.html
    |-- package-lock.json   
    |-- package.json 
    |-- tsconfig.app.json
    |-- tsconfig.json
    |-- tsconfig.node.json
    |-- tsconfig.vitest.json
    |-- vite.config.ts   用于项目的构建和开发配置
    |-- vitest.config.ts  则专注于测试的配置和管理。
    |-- .vscode
    |   |-- extensions.json
    |-- public   
    |   |-- favicon.ico  
    |-- src
        |-- App.vue    根组件
        |-- main.ts    入口文件
        |-- assets     公共样式
        |   |-- base.css
        |   |-- logo.svg
        |   |-- main.css
        |-- components      公共组件
        |   |-- Aside.vue   侧边栏
        |   |-- Header.vue  页头导航
        |-- router
        |   |-- index.ts    路由
        |-- stores
        |   |-- counter.ts  状态管理
        |-- axios
        |   |-- http.js  请求拦截器
        |-- utils         功能性函数
        |   |-- token.ts  token设置
        |-- views
            |-- AboutView.vue
            |-- HomeView.vue   主页
            |-- LoginView.vue  登陆页面

scss使用 npm install sass-embedded sass sass-loader --save-dev     接着页面直接使用就好lang="scss" scoped{}

使用element-plus 按需引入 直接code代码进来就可以了

使用pinia持久化插件 npm install pinia-plugin-persistedstate  在main.ts中引入 应用 在stores中开启使用

使用生成目录文件npm install mddir -g  输出mddir生目录文件