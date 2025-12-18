<template>
  <div class="data-container">
    <h2>Big Data  前端预解析 使用swrv处理</h2>
    <button @click="fetchData" :disabled="loading">
      {{ loading ? '加载中...' : '获取数据' }}
    </button>
     <div v-if="isValidating">📡 正在后台更新数据...</div>
    <div v-if="isLoading && !data">🌀 首次加载中...</div>
    <div v-if="error" class="error">
      错误: {{ error }}
    </div>
    
    <div v-if="dataList.length > 0" class="employee-grid">
      <div 
        v-for="(item, index) in dataList" 
        :key="item.id || index" 
        class="employee-card"
        :class="{ 'inactive': !item.isActive }"
      >
        <div class="employee-header">
          <div class="employee-avatar">
            {{ getInitials(item.name) }}
          </div>
          <div class="employee-basic">
            <h3 class="employee-name">{{ item.name }}</h3>
            <p class="employee-position">{{ item.position }} - {{ item.department }}</p>
          </div>
          <div class="employee-status" :class="{ 'active': item.isActive, 'inactive': !item.isActive }">
            {{ item.isActive ? '在职' : '离职' }}
          </div>
        </div>
        
        <div class="employee-details">
          <div class="detail-row">
            <div class="detail-item">
              <label>ID:</label>
              <span>{{ item.id }}</span>
            </div>
            <div class="detail-item">
              <label>年龄:</label>
              <span>{{ item.age }}岁</span>
            </div>
          </div>
          
          <div class="detail-row">
            <div class="detail-item">
              <label>入职日期:</label>
              <span>{{ formatDate(item.joinDate) }}</span>
            </div>
            <div class="detail-item">
              <label>薪资:</label>
              <span class="salary">¥{{ formatSalary(item.salary) }}</span>
            </div>
          </div>
          
          <div class="detail-row">
            <div class="detail-item">
              <label>绩效:</label>
              <span class="performance" :class="getPerformanceClass(item.performance)">
                {{ item.performance }}
              </span>
            </div>
          </div>
          
          <div class="contact-info">
            <div class="detail-item">
              <label>邮箱:</label>
              <span>{{ item.email }}</span>
            </div>
            <div class="detail-item">
              <label>电话:</label>
              <span>{{ item.phone }}</span>
            </div>
          </div>
          
          <div class="skills-section">
            <label>技能:</label>
            <div class="skills-tags">
              <span 
                v-for="(skill, skillIndex) in item.skills" 
                :key="skillIndex" 
                class="skill-tag"
              >
                {{ skill }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div v-else-if="!loading && dataList.length === 0 && !error">
      暂无数据
    </div>

   
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import useSWRV from 'swrv'

// 响应式数据
const dataList = ref([])
const loading = ref(false)


// 获取数据的方法 fetchData
const fetchData = async () => {
  try {
     console.log('🚀 发起网络请求:', new Date().toLocaleTimeString())
    const res = await axios.get('/nodeapi/bigdata/fake-data', {
    
    })
    if (res.data.code === 200) {
     dataList.value = res.data.data
    }
  } catch (error) {
    ElMessage.error('获取数据失败')
  }
}
// 使用 swrv hook
const { data, error, isValidating, isLoading, mutate } = useSWRV(
  '/nodeapi/bigdata/fake-data',  // key
  fetchData,                       // fetchData function
  {
    revalidateOnFocus: true,      // 窗口聚焦时重新验证
    revalidateOnReconnect: true,  // 网络重连时重新验证
    refreshInterval: 30000,       // 每30秒自动刷新
    dedupingInterval: 2000,       // 2秒内相同请求去重
    ttl: 60000,                   // 缓存60秒
  }
)
// mutate()// 手动刷新数据


// 组件挂载时自动获取数据
onMounted(() => {
//   fetchData()
})
// 获取姓名首字母
const getInitials = (name) => {
  if (!name) return 'U'
  return name.charAt(0).toUpperCase()
}

// 格式化日期
const formatDate = (dateString) => {
  if (!dateString) return '-'
  return dateString.split('-').join('.')
}

// 格式化薪资
const formatSalary = (salary) => {
  if (!salary) return '0'
  return salary.toLocaleString()
}

// 获取绩效等级样式
const getPerformanceClass = (performance) => {
  if (!performance) return ''
  const value = parseFloat(performance)
  if (value >= 1.5) return 'excellent'
  if (value >= 1.0) return 'good'
  if (value >= 0.5) return 'average'
  return 'poor'
}
</script>

<style scoped>
.data-container {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

button {
  background-color: #409eff;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  margin-bottom: 20px;
}

button:disabled {
  background-color: #a0cfff;
  cursor: not-allowed;
}

.error {
  color: #f56c6c;
  padding: 10px;
  background-color: #fef0f0;
  border: 1px solid #fde2e2;
  border-radius: 4px;
  margin-bottom: 20px;
}

.data-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.data-item {
  padding: 15px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  background-color: #f5f7fa;
}

pre {
  margin: 0;
  white-space: pre-wrap;
  word-wrap: break-word;
  font-family: 'Courier New', monospace;
  font-size: 14px;
}
</style>