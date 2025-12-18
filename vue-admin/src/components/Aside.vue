<template>
    <!-- <el-radio-group v-model="isCollapse" style="margin-bottom: 20px">
        <el-radio-button :value="false">expand</el-radio-button>
        <el-radio-button :value="true">collapse</el-radio-button>
    </el-radio-group> -->
    <el-aside  :width="store.isCollapsed ? '64px' : '200px'">
      
    <el-menu  class="el-menu-vertical-demo" 
       close-on-click-outside="true"
      :collapse="store.isCollapsed" 
      @open="handleOpen"
      :router="true"  
       @close="handleClose"
        :collapse-transition="false"
          :default-active="route.fullPath"
         >
        <el-sub-menu index="/skill">
            <template #title>
                <el-icon>
                    <location />
                </el-icon>
                <span>功能区域</span>
            </template>
            <el-menu-item-group>
                <el-menu-item index="/skill">item one</el-menu-item>
                <el-menu-item index="/lazy">item two</el-menu-item>
                <el-menu-item index="/node">item node</el-menu-item>

            </el-menu-item-group>
            <el-sub-menu >
                <template #title><span>item four</span></template>
                <el-menu-item index="/chat">聊一聊</el-menu-item>
            </el-sub-menu>
        </el-sub-menu>
        <el-menu-item index="/about">
            <el-icon><icon-menu /></el-icon>
            <template #title>用户列表</template>
        </el-menu-item>
        <el-menu-item  disabled>
            <el-icon>
                <document />
            </el-icon>
            <template #title>待开放</template>
        </el-menu-item>
        <el-menu-item index="/setting">
            <el-icon>
                <setting />
            </el-icon>
            <template #title>设置页面</template>
        </el-menu-item>
                <el-menu-item index="/bigJson">
            <el-icon>
                <setting />
            </el-icon>
            <template #title>大JSON</template>
        </el-menu-item>
    </el-menu>
    </el-aside>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useRoute } from "vue-router";// 引入全局router
import { useCounterStore } from "../stores/counter";// 引入pinia文件
const store  = useCounterStore()// 可以在组件中的任意位置访问 `store` 变量
const route = useRoute();//引入应用route
console.log('点击的选项跳转的路径:当前路径',route.fullPath)
import {
    Document,
    Menu as IconMenu,
    Location,
    Setting,
} from '@element-plus/icons-vue'
const handleOpen = (key: string, keyPath: string[]) => {
    console.log(key, keyPath)
}
const handleClose = (key: string, keyPath: string[]) => {
    console.log(key, keyPath)
}
</script>

<style>
.el-aside {
    transition: width 0.15s;
    -webkit-transition: width 0.15s;
    -moz-transition: width 0.15s;
    -webkit-transition: width 0.15s;
    -o-transition: width 0.15s;
}

.el-menu {
    transition: width 0.15s;
    -webkit-transition: width 0.15s;
    -moz-transition: width 0.15s;
    -webkit-transition: width 0.15s;
    -o-transition: width 0.15s;
}
.el-menu-vertical-demo:not(.el-menu--collapse) {
    width: 200px;
    min-height: 400px;
    height: 100%;
}
</style>