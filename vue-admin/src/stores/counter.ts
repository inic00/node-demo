import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const isCollapsed = ref(false) //侧边导航栏是否折叠  false:展开 true:折叠
  const doubleCount = computed(() => count.value * 2)
  function increment() {
    count.value++
  }


  return { count,isCollapsed, doubleCount,increment }
},
{
  persist:true  // 开启持久化插件
})
  // 开启持久化插件 原理使用到localStorage
  // persist:true
  // 使用sessionStorage 储存 可以 但是页面关闭还是会重置
  //语法
  // persist:{
  //   storage: sessionStorage,
  //   paths :['count'],
  // }