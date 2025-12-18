
<template>
    <div style="padding: 20px;">
        <h2>虚拟列表 - 各种写法示例</h2>

        <!-- <h3>1. 自适应父级高度、列表高度固定</h3>
        <div style="height: 600px;">
        <UltimateVirtualList :items="goodsList" item-height="120" auto-height>
            <template #default="{ item }">
                <div style="padding: 15px; border: 1px solid #eee; margin-bottom: 10px; background: #f9f9f9; border-radius: 8px;">
                    <h4 style="margin: 0 0 10px 0; color: #333;">{{ item.name }}</h4>
                    <p style="margin: 0; color: #666; font-size: 14px;">ID: {{ item.id }}</p>
                </div>
            </template>
        </UltimateVirtualList>
        </div> -->

      

       <!-- 
        <h3>3. 动态样式（不同高度）、缓存数量、可变高度</h3>
        <div style="height: 300px;">
        <UltimateVirtualList :items="goodsList" :estimated-item-height="83" :buffer="15" auto-height>
            <template #default="{ item }">
                <div 
                    :style="{
                      height: item.id % 3 === 0 ? '120px' : item.id % 3 === 1 ? '80px' : '50px',
                        padding: '15px',
                        boxSizing: 'border-box',
                        background: item.id % 2 === 0 ? '#e3f2fd' : '#fff3e0',
                        borderLeft: `4px solid ${item.id % 5 === 0 ? '#ff5722' : '#2196f3'}`,
                        fontSize: item.id % 10 === 0 ? '18px' : '14px',
                        fontWeight: item.id % 10 === 0 ? 'bold' : 'normal',
                        transition: 'all 0.3s',
                        display: 'flex',
                        alignItems: 'center'
                    }"

                >
                <img 
                            :src="`https://picsum.photos/50/50?random=${item.id}`"
                            class="card-avatar"
                            alt="avatar"
                            loading="lazy"
                        />
                    <div>
                        {{ item.name }}
                        <span v-if="item.id % 10 === 0" style="color: red; margin-left: 10px;">★ 特别推荐</span>
                        <div v-if="item.id % 3 === 0" style="font-size: 12px; color: #666; margin-top: 5px;">
                            额外内容 - 高度 120px
                        </div>
                        <div v-else-if="item.id % 3 === 1" style="font-size: 12px; color: #666; margin-top: 5px;">
                            中等高度 - 80px
                        </div>
                        <div v-else style="font-size: 12px; color: #999;">
                            短 - 50px
                        </div>
                    </div>
                </div>
            </template>
        </UltimateVirtualList>
        </div> -->


      



        <div style="height: 500px;">
        <h3>8. 网格布局</h3>
        <UltimateVirtualList :items="goodsList" :item-height="250" grid :column-width="250" :buffer="3">
            <template #default="{ item }">
                <div style="padding: 10px; border: 1px solid #e0e0e0; border-radius: 8px; background: white; box-sizing: border-box; height: 100%;">
                    <div style="width: 100%; height: 150px; background: #f0f0f0; border-radius: 4px; display: flex; align-items: center; justify-content: center; margin-bottom: 10px;">
                        <img :src="`https://picsum.photos/200/150?random=${item.id}`" loading="lazy" style="width: 100%; height: 100%; object-fit: cover; border-radius: 4px;" />
                    </div>
                    <h4 style="margin: 0 0 8px 0; font-size: 14px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">{{ item.name }}</h4>
                    <p style="margin: 0; color: #999; font-size: 12px;">¥ {{ item.price }}</p>
                </div>
            </template>
        </UltimateVirtualList>
        </div>
        <!-- ========== 横向滚动场景示例 ========== -->
        <!-- 场景1: 日历/日期选择器 -->
        <!-- <h3>场景1: 日历选择器（365天）</h3>
        <div style="width: 100%; height: 120px;">
            <UltimateVirtualList 
                :items="dateList" 
                :item-height="100"
                horizontal
                :buffer="5"
            >
                <template #default="{ item }">
                    <div 
                        class="date-card"
                        :class="{ 'is-today': item.isToday }"
                        :style="{
                            width: '100px',
                            height: '100px',
                            display: 'inline-flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '2px solid',
                            borderColor: item.isToday ? '#2196f3' : '#e0e0e0',
                            background: item.isToday ? '#e3f2fd' : 'white',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            transition: 'all 0.3s'
                        }"
                        @click="selectDate(item)"
                    >
                        <div style="font-size: 12px; color: #999;">{{ item.month }}月</div>
                        <div style="font-size: 24px; font-weight: bold; margin: 5px 0;">{{ item.day }}</div>
                        <div style="font-size: 12px; color: #666;">{{ item.weekday }}</div>
                    </div>
                </template>
            </UltimateVirtualList>
        </div> -->
        <!-- 场景3: 时间轴/里程碑 -->
        <!-- <h3>场景3: 时间轴（100个节点）</h3>
        <div style="width: 100%; height: 150px;">
            <UltimateVirtualList 
                :items="timelineList" 
                :item-height="200"
                horizontal
                :buffer="3"
            >
                <template #default="{ item }">
                    <div 
                        :style="{
                            width: '200px',
                            height: '130px',
                            display: 'inline-flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            position: 'relative',
                            padding: '10px'
                        }"
                    >
                        <div style="position: absolute; top: 50%; left: 0; right: 0; height: 2px; background: #e0e0e0;"></div>
                        
                        <div 
                            :style="{
                                width: '60px',
                                height: '60px',
                                borderRadius: '50%',
                                background: item.id % 5 === 0 ? '#2196f3' : 'white',
                                border: '3px solid #2196f3',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '20px',
                                fontWeight: 'bold',
                                color: item.id % 5 === 0 ? 'white' : '#2196f3',
                                zIndex: 2,
                                position: 'relative'
                            }"
                        >
                            {{ item.id }}
                        </div>
                        
                        <div style="margin-top: 10px; text-align: center; font-size: 12px; color: #666;">
                            {{ item.title }}
                        </div>
                    </div>
                </template>
            </UltimateVirtualList>
        </div> -->
        <!-- ========== 示例10: 嵌套内容 ========== -->
        <!-- <h3>10. 复杂嵌套结构</h3>
        <UltimateVirtualList :items="goodsList" item-height="200">
            <template #default="{ item }">
                <div class="nested-item">
                    <header>{{ item.name }}</header>
                    <main>
                        <section>
                            <h4>基本信息</h4>
                            <ul>
                                <li>ID: {{ item.id }}</li>
                                <li>状态: 正常</li>
                            </ul>
                        </section>
                        <section>
                            <h4>操作记录</h4>
                            <p>最后更新: {{ new Date().toLocaleString() }}</p>
                        </section>
                    </main>
                    <footer>
                        <button>操作1</button>
                        <button>操作2</button>
                    </footer>
                </div>
            </template>
        </UltimateVirtualList> -->
  
         
    
        
  
  
  </div>
</template>
<script setup>
import UltimateVirtualList from '@/components/UltimateVirtualList.vue'
import { ref } from 'vue'

// 生成测试数据
const goodsList = ref(Array.from({ length: 50000 }, (_, i) => ({
  id: i + 1,
  name: `商品名称 ${i + 1}`,
  price: Math.floor(Math.random() * 1000) + 50,
  isSpecial: i % 10 === 0
})))

// 横向滚动数据
// 日期数据（365天）
const dateList = ref(Array.from({ length: 365 }, (_, i) => {
  const date = new Date(2024, 0, i + 1)
  const weekdays = ['日', '一', '二', '三', '四', '五', '六']
  return {
    id: i + 1,
    month: date.getMonth() + 1,
    day: date.getDate(),
    weekday: `周${weekdays[date.getDay()]}`,
    isToday: i === new Date().getDate() - 1,
    date: date
  }
}))

// 时间轴数据（100个节点）
const timelineList = ref(Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  title: `节点 ${i + 1}`,
  date: `2024-${String(Math.floor(i / 30) + 1).padStart(2, '0')}-${String(i % 30 + 1).padStart(2, '0')}`
})))

// 分类数据（200个分类）
const categoryList = ref(Array.from({ length: 200 }, (_, i) => ({
  id: i + 1,
  name: `分类 ${i + 1}`
})))



// 交互逻辑
const activeId = ref(null)
const activeCategory = ref(1)

const selectDate = (item) => {
  console.log('选择日期:', item)
  alert(`选择了 ${item.month}月${item.day}日 ${item.weekday}`)
}

const handleClick = (item) => {
  console.log('点击了:', item)
  activeId.value = item.id
}

const handleHover = (item, isEnter) => {
  console.log(isEnter ? '鼠标进入:' : '鼠标离开:', item)
}

const handleEdit = (item) => {
  console.log('编辑:', item)
  alert(`编辑商品: ${item.name}`)
}

const handleDelete = (item) => {
  console.log('删除:', item)
  if (confirm(`确认删除 ${item.name}?`)) {
    const index = goodsList.value.findIndex(g => g.id === item.id)
    if (index > -1) {
      goodsList.value.splice(index, 1)
    }
  }
}

// 自定义组件（示例）
import { defineComponent, h } from 'vue'
const CustomGoodsCard = defineComponent({
  props: ['item', 'isSpecial'],
  emits: ['edit', 'delete'],
  setup(props, { emit }) {
    return () => h('div', {
      class: 'custom-card',
      style: {
        padding: '15px',
        background: props.isSpecial ? '#fff3cd' : '#fff',
        border: '1px solid #ddd',
        borderRadius: '8px',
        marginBottom: '10px'
      }
    }, [
      h('h4', { style: { margin: '0 0 10px 0' } }, props.item.name),
      h('p', { style: { color: '#666', margin: '0 0 10px 0' } }, `ID: ${props.item.id}`),
      props.isSpecial && h('span', { style: { color: 'red', fontSize: '12px' } }, '⭐ 特别推荐'),
      h('div', { style: { marginTop: '10px' } }, [
        h('button', {
          onClick: () => emit('edit', props.item),
          style: { marginRight: '10px', padding: '5px 15px', cursor: 'pointer' }
        }, '编辑'),
        h('button', {
          onClick: () => emit('delete', props.item),
          style: { padding: '5px 15px', cursor: 'pointer' }
        }, '删除')
      ])
    ])
  }
})
</script>

<style scoped>
/* ========== 通用样式 ========== */
h2 {
  color: #333;
  margin-bottom: 30px;
  padding-bottom: 10px;
  border-bottom: 2px solid #2196f3;
}

h3 {
  color: #666;
  margin: 30px 0 15px;
  font-size: 18px;
}

/* ========== 商品项样式 ========== */
.goods-item {
  padding: 15px;
  border: 1px solid #e0e0e0;
  margin-bottom: 10px;
  background: white;
  border-radius: 4px;
  transition: all 0.3s;
  cursor: pointer;
}

.goods-item:hover {
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transform: translateX(5px);
}

.goods-item--special {
  border-left: 4px solid #ff5722;
  background: #fff3e0;
}

.goods-item__title {
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
}

.goods-item__id {
  color: #999;
  font-size: 12px;
}

/* ========== 卡片样式 ========== */
.card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 15px;
  overflow: hidden;
  transition: all 0.3s;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.card-header {
  display: flex;
  align-items: center;
  padding: 15px;
  background: #f5f5f5;
  border-bottom: 1px solid #e0e0e0;
}

.card-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  margin-right: 15px;
}

.card-info h4 {
  margin: 0 0 5px 0;
  font-size: 16px;
  color: #333;
}

.card-info p {
  margin: 0;
  font-size: 12px;
  color: #999;
}

.card-body {
  padding: 15px;
  color: #666;
}

.card-footer {
  display: flex;
  gap: 10px;
  padding: 15px;
  background: #fafafa;
  border-top: 1px solid #e0e0e0;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.btn-primary {
  background: #2196f3;
  color: white;
}

.btn-primary:hover {
  background: #1976d2;
}

.btn-secondary {
  background: #e0e0e0;
  color: #333;
}

.btn-secondary:hover {
  background: #d0d0d0;
}

/* ========== 交互式项样式 ========== */
.interactive-item {
  display: flex;
  align-items: center;
  padding: 15px;
  background: white;
  border: 1px solid #e0e0e0;
  margin-bottom: 5px;
  cursor: pointer;
  transition: all 0.2s;
}

.interactive-item:hover {
  background: #f5f5f5;
  border-color: #2196f3;
}

.interactive-item.is-active {
  background: #e3f2fd;
  border-color: #2196f3;
}

.item-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: #2196f3;
  color: white;
  border-radius: 50%;
  margin-right: 15px;
  font-weight: bold;
}

.item-title {
  flex: 1;
  font-size: 16px;
}

.item-actions {
  display: flex;
  gap: 10px;
}

.item-actions button {
  padding: 5px 12px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  transition: all 0.2s;
}

.item-actions button:hover {
  background: #2196f3;
  color: white;
  border-color: #2196f3;
}

/* ========== 条件渲染样式 ========== */
.conditional-item {
  margin-bottom: 10px;
  border-radius: 4px;
  overflow: hidden;
}

/* ========== 动画效果 ========== */
.animated-item {
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  margin-bottom: 10px;
  border-radius: 8px;
  animation: slideInRight 0.5s ease-out both;
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* ========== 嵌套项样式 ========== */
.nested-item {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 15px;
  overflow: hidden;
}

.nested-item header {
  background: #3f51b5;
  color: white;
  padding: 15px;
  font-weight: bold;
  font-size: 16px;
}

.nested-item main {
  padding: 15px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.nested-item section {
  background: #f5f5f5;
  padding: 10px;
  border-radius: 4px;
}

.nested-item section h4 {
  margin: 0 0 10px 0;
  color: #333;
  font-size: 14px;
}

.nested-item section ul {
  margin: 0;
  padding-left: 20px;
  color: #666;
  font-size: 13px;
}

.nested-item section p {
  margin: 0;
  color: #666;
  font-size: 13px;
}

.nested-item footer {
  background: #fafafa;
  padding: 15px;
  border-top: 1px solid #e0e0e0;
  display: flex;
  gap: 10px;
}

.nested-item footer button {
  padding: 8px 16px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}

.nested-item footer button:hover {
  background: #2196f3;
  color: white;
  border-color: #2196f3;
}

/* ========== 自定义组件样式 ========== */
.custom-card {
  transition: all 0.3s;
}

.custom-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}
</style>