<!-- VirtualListSimple.vue -->
 <!-- 核心思路正确：通过计算可见区域（start/end）来切片数据，只渲染少量DOM节点，同时用占位元素模拟总高度，并通过translateY偏移可见列表的位置。 -->
<template>
   
  <div ref="wrapper" style="height: 500px; overflow: auto;" @scroll="onScroll">
     <h2>虚拟列表组件 简易版本</h2>
   
    <!-- 只渲染可视区的这几条 -->
    <div 
      class="list"
      :style="{ transform: `translateY(${offsetY}px)` }"
    >
      <div 
        v-for="item in visibleList" 
        :key="item.id" 
        class="list-item"
      >
        {{ item.name }} —— 第 {{ item.id }} 条
      </div>
    </div>
     <!-- 总高度骗浏览器有5万条 -->
    <div :style="{ height: totalHeight + 'px' }"></div>
    
  </div>
</template>
<script setup>
// 确保导出正确
console.log('VirtualList 组件已加载')
import { ref, computed, onMounted } from 'vue'

// 1. 假数据：5万条
const list = Array.from({ length: 50000 }, (_, i) => ({
  id: i + 1,
  name: `商品名称 ${i + 1}`
}))

// 每条固定高度 50px（最重要！）
const itemHeight = 50
const wrapper = ref(null)

// 可视区高度（我们容器500px，大概能看到10条）
const screenHeight = 500

// 当前滚动位置
const scrollTop = ref(0)

// 当前从第几条开始显示
// const start = computed(() => Math.floor(scrollTop.value / itemHeight))

// 显示到第几条（上下各多渲染几条（缓冲区），防止白屏）
//const end = computed(() => start.value + Math.ceil(screenHeight / itemHeight) + 2)

const visibleCount = Math.ceil(screenHeight / itemHeight) + 4  // 多渲染4条缓冲
const start = computed(() => 
  Math.max(0, Math.floor(scrollTop.value / itemHeight) - 2)  // 上缓冲2条
)
const end = computed(() => start.value + visibleCount + 2)   // 下缓冲2条

// 真正要渲染的数据
const visibleList = computed(() => list.slice(start.value, end.value))

// 总高度（骗浏览器滚动条）
const totalHeight = list.length * itemHeight

// 偏移量（把可视区顶上去）
const offsetY = computed(() => start.value * itemHeight)

// 监听滚动
const onScroll = () => {
  scrollTop.value = wrapper.value.scrollTop
}

onMounted(() => {
  // 初始也触发一次
  scrollTop.value = 0
})
</script>

<style>
.list-item {
  height: 50px;
  line-height: 50px;
  padding: 0 20px;
  border-bottom: 1px solid #eee;
  background: white;
  color: #000;
}
</style>