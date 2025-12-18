<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { useCounterStore } from "./stores/counter";// 引入pinia文件
const store  = useCounterStore()// 可以在组件中的任意位置访问 `store` 变量
</script>

<template>

  <el-container>
    <!-- 页头 -->
    <el-header style="background-color: #f89898;">
        <Header></Header>
    </el-header>
    <el-container>
      <!-- 侧边栏 -->
      <!-- <el-aside style="background-color: #fcd3d3;"> -->
        <Aside />
      <!-- </el-aside> -->
      <el-main style="background-color: #fab6b6;" @click.stop="store.isCollapsed=!store.isCollapsed " >
        <!-- 路由路径是什么 这里就显示什么页面 -->
        <RouterView />
      </el-main>
    </el-container>
  </el-container>

</template>
<style lang="scss" scoped>
*{
  // 设置全局样式(没有设置scpoed)
  margin: 0;
  padding: 0;
}
// 滚动条样式
::-webkit-scrollbar{
   width: 5px;
   height: 5px;
   position: absolute;
}
//有滚动条的颜色
::-webkit-scrollbar-thumb{
  background: #1890ff;
}
//滚动条一条线的颜色
::-webkit-scrollbar-track{
  background: #f5f5f5;
}
.el-header {
  padding-top: 10px;
}
.el-aside {
  height: calc(100vh - 60px);
  .el-menu {
    height: 100vh;
  }
}
</style>
