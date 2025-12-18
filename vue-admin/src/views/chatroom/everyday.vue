<template>
    <div>
        <h1>日常聊天</h1>
        <h3>场景：聊天记录（向上加载历史，向下加载新消息）</h3>
        <div style="height: 400px; border: 2px solid #2196f3; border-radius: 8px;">
            <UltimateVirtualList 
                :items="chatList" 
                :item-height="80"
                auto-height
                infinite
                @reach-bottom="loadMoreBottom"
                @reach-top="loadMoreTop"
            >
                <template #default="{ item }">
                    <div 
                        :style="{
                            padding: '15px',
                            borderBottom: '1px solid #f0f0f0',
                            background: item.isNew ? '#e3f2fd' : 'white'
                        }"
                    >
                        <div style="display: flex; align-items: center; margin-bottom: 8px;">
                            <div 
                                :style="{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: item.id % 5 === 0 ? '#4caf50' : '#ff9800',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white',
                                    fontWeight: 'bold',
                                    marginRight: '10px'
                                }"
                            >
                                {{ item.id }}
                            </div>
                            <div>
                                <div style="font-weight: bold; margin-bottom: 3px;">用户 {{ item.id }}</div>
                                <div style="font-size: 12px; color: #999;">{{ item.time }}</div>
                            </div>
                        </div>
                        <div style="color: #333; line-height: 1.5;">{{ item.message }}</div>
                    </div>
                </template>
                
                <template #loading>
                    <div style="text-align: center; padding: 15px; color: #2196f3;">
                        <span>{{ loadingText }}</span>
                    </div>
                </template>
            </UltimateVirtualList>
        </div>

        <div style="margin-top: 20px; padding: 15px; background: #f5f5f5; border-radius: 8px;">
            <p><strong>当前数据：</strong>{{ chatList.length }} 条</p>
            <p><strong>顶部 ID：</strong>{{ chatList[0]?.id }} - <strong>底部 ID：</strong>{{ chatList[chatList.length - 1]?.id }}</p>
            <p><strong>操作说明：</strong></p>
            <ul style="margin: 5px 0; padding-left: 20px;">
                <li>滚动到顶部：触发 reach-top，加载更早的历史记录</li>
                <li>滚动到底部：触发 reach-bottom，加载更新的消息</li>
                <li>模拟延迟：每次加载延迟 1 秒</li>
            </ul>
        </div>
    </div>
</template>

<script setup>
import UltimateVirtualList from '@/components/UltimateVirtualList.vue'
import { ref } from 'vue'

// ========== 无限加载示例数据 ==========
// 聊天列表初始数据（从 ID 101 开始，模拟已有 100 条历史记录）
const chatList = ref(Array.from({ length: 50 }, (_, i) => {
  const id = 101 + i
  return {
    id: id,
    message: `这是第 ${id} 条消息内容，模拟聊天记录...`,
    time: new Date(Date.now() - (150 - i) * 60000).toLocaleTimeString(),
    isNew: false
  }
}))

// 加载状态
const isLoadingBottom = ref(false)
const isLoadingTop = ref(false)
const loadingText = ref('')

// 模拟 ID 计数器（用于生成新数据）
let topId = 100  // 顶部历史记录 ID（向前递减）
let bottomId = 150  // 底部新消息 ID（向后递增）

// 向下滚动到底部 - 加载更新的消息
const loadMoreBottom = () => {
  if (isLoadingBottom.value) return  // 防止重复加载
  
  isLoadingBottom.value = true
  loadingText.value = '加载更新消息中...'
  
  console.log('触发底部加载，当前数据：', chatList.value.length)
  
  // 模拟 API 请求延迟
  setTimeout(() => {
    // 生成 20 条新消息
    const newMessages = Array.from({ length: 20 }, (_, i) => {
      bottomId++
      return {
        id: bottomId,
        message: `这是第 ${bottomId} 条新消息，刚刚发送...`,
        time: new Date().toLocaleTimeString(),
        isNew: true
      }
    })
    
    // 追加到列表底部
    chatList.value.push(...newMessages)
    
    console.log('底部加载完成，新增 20 条，总数：', chatList.value.length)
    
    isLoadingBottom.value = false
    loadingText.value = ''
  }, 1000)  // 延迟 1 秒
}

// 向上滚动到顶部 - 加载历史记录
const loadMoreTop = () => {
  if (isLoadingTop.value) return  // 防止重复加载
  
  isLoadingTop.value = true
  loadingText.value = '加载历史记录中...'
  
  console.log('触发顶部加载，当前数据：', chatList.value.length)
  
  // 模拟 API 请求延迟
  setTimeout(() => {
    // 生成 20 条历史记录
    const historyMessages = []
    for (let i = 0; i < 20; i++) {
      const id = topId--
      historyMessages.unshift({  // 插入到数组开头
        id: id,
        message: `这是第 ${id} 条历史消息，早期记录...`,
        time: new Date(Date.now() - (200 + i) * 60000).toLocaleTimeString(),
        isNew: false
      })
    }
    
    // 插入到列表顶部
    chatList.value.unshift(...historyMessages)
    
    console.log('顶部加载完成，新增 20 条，总数：', chatList.value.length)
    
    isLoadingTop.value = false
    loadingText.value = ''
  }, 1000)  // 延迟 1 秒
}
</script>

<style scoped>
</style>