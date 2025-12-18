<template>
  <div class="employee-detail-page">
    <div v-if="isLoading" class="loading">加载中...</div>
    <div v-else-if="error" class="error">{{ error.message }}</div>
    <div v-else-if="employeeData" class="employee-detail">
      <!-- 基本信息 -->
      <section class="basic-info-section">
        <h2>{{ employeeData.basic.name }}</h2>
        <p>部门: {{ employeeData.basic.department }}</p>
        <p>职位: {{ employeeData.basic.position }}</p>
      </section>
      
      <!-- 薪资信息 -->
      <section class="salary-section">
        <h3>薪资信息</h3>
        <p>基本工资: ¥{{ employeeData.salary.base }}</p>
        <p>奖金: ¥{{ employeeData.salary.bonus }}</p>
        <p>总薪酬: ¥{{ employeeData.salary.total }}</p>
      </section>
      
      <!-- 绩效信息 -->
      <section class="performance-section">
        <h3>绩效评估</h3>
        <p>评分: {{ employeeData.performance.score }}</p>
        <p>评级: {{ employeeData.performance.level }}</p>
      </section>
      
      <!-- 技能信息 -->
      <section class="skills-section">
        <h3>技能列表</h3>
        <div class="skills-container">
          <span 
            v-for="skill in employeeData.skills" 
            :key="skill.id"
            class="skill-tag"
          >
            {{ skill.name }}
          </span>
        </div>
      </section>
      
      <!-- 项目经历 -->
      <section class="projects-section">
        <h3>参与项目</h3>
        <div 
          v-for="project in employeeData.projects" 
          :key="project.id"
          class="project-card"
        >
          <h4>{{ project.name }}</h4>
          <p>{{ project.description }}</p>
          <p>角色: {{ project.role }}</p>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import useSWRV from 'swrv'
import { computed } from 'vue'

// ❌ 多个独立请求
async function loadUserProfile(userId) {
  // 5个独立的网络请求
  const basicInfo = await fetch(`/api/users/${userId}`)         // 用户基本信息
  const posts = await fetch(`/api/posts?userId=${userId}`)      // 用户文章
  const followers = await fetch(`/api/followers/${userId}`)     // 关注者
  const following = await fetch(`/api/following/${userId}`)     // 正在关注
  const notifications = await fetch(`/api/notifications/${userId}`) // 通知
  
  return {
    user: basicInfo,
    posts: posts,
    followers: followers,
    following: following,
    notifications: notifications
  }
}



// ✅ 优化后 - 单一聚合接口
const fetchAggregatedEmployeeData = async (url) => {
  // 一个请求获取所有相关数据
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }
  return response.json()
}

// 使用聚合接口
const props = defineProps({
  employeeId: {
    type: [String, Number],
    required: true
  }
})

const apiUrl = computed(() => `/nodeapi/employees/${props.employeeId}/aggregated`)

const { 
  data: employeeData, 
  error, 
  isValidating: isLoading 
} = useSWRV(apiUrl, fetchAggregatedEmployeeData, {
  revalidateOnFocus: false,
  ttl: 300000 // 5分钟缓存
})
</script>

<style scoped>
.employee-detail-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.loading, .error {
  text-align: center;
  padding: 40px;
  font-size: 18px;
}

.error {
  color: #f56c6c;
  background: #fef0f0;
  border: 1px solid #fde2e2;
  border-radius: 4px;
}

.employee-detail {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

section {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.1);
}

h2, h3, h4 {
  margin-top: 0;
}

.skills-container {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skill-tag {
  background: #ecf5ff;
  color: #409eff;
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 14px;
}

.project-card {
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 15px;
  margin-bottom: 15px;
}

.project-card:last-child {
  margin-bottom: 0;
}
</style>