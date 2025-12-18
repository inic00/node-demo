<!-- UltimateVirtualList.vue -->
<template>
  <div ref="wrapper" class="uvl-wrapper" :style="{ height: wrapperHeight, width: wrapperWidth, overflow: 'auto' }"
    @scroll="onScroll">
    <!-- 主容器 -->
    <div class="uvl-container" :class="{ 'uvl-container--horizontal': isHorizontal }" :style="containerStyle">

      <!-- 渲染可见区域 -->
      <div v-for="(item, idx) in visibleItems" :key="getItemKey(item, startIndex + idx)" class="uvl-item"
        :style="getItemStyle(item, startIndex + idx)" :data-index="startIndex + idx">
        <slot :item="item" :index="startIndex + idx">
          {{ item }}
        </slot>
      </div>
    </div>

    <!-- 占位撑起滚动条（网格模式不需要） -->
    <div v-if="!isGrid" :style="placeholderStyle"></div>

    <!-- 加载状态 -->
    <div v-if="loading && infinite" class="uvl-loading">
      <slot name="loading">加载中...</slot>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'

const props = defineProps({
  // 必传：数据
  items: { type: Array, required: true },

  // 高度模式
  itemHeight: { type: [Number, String], default: 60 },           // 固定高度 默认60px
  estimatedItemHeight: { type: Number, default: 80 },           // 可变高度预估 默认80px

  // 方向与布局
  horizontal: { type: Boolean, default: false },                 // 横向滚动
  grid: { type: Boolean, default: false },                       // 网格模式
  columnWidth: { type: Number, default: 200 },                   // 网格列宽（grid 模式）

  // 功能开关
  infinite: { type: Boolean, default: false },                   // 无限加载
  lazyLoad: { type: Boolean, default: false },                   // 懒加载
  buffer: { type: Number, default: 2 },                         // 缓冲区数量

  // 容器尺寸
  height: { type: [String, Number], default: 500 },              //传 height → 固定高度 默认 500px，避免被撑开
  width: { type: [String, Number], default: '100%' },             //传 width → 宽度，默认 100% 自动适应父容器
  autoHeight: { type: Boolean, default: false },                 //传 auto-height → 自动适应父容器高度
  
  // 键名（用于稳定 key 和实时更新）
  keyField: { type: String, default: 'id' }
})

const emit = defineEmits(['reach-bottom', 'reach-top'])

// ==================== Ref & 状态 ====================
const wrapper = ref(null)
const scrollPos = ref(0)           // 当前 scrollTop / scrollLeft
const loading = ref(false)
const heightCache = ref([])        // 可变高度模式下累积高度缓存 [0, h1, h1+h2, ...]
const sizeCache = new Map()        // 可变高度模式下单项精确尺寸缓存 [ 第0项：120px，第1项：100px，第2项：80px，...]
const actualHeight = ref(props.height) // 实际使用的高度

// ==================== 容器尺寸 ====================
const formatSize = (val) => (typeof val === 'number' ? val + 'px' : val)
const wrapperHeight = computed(() => formatSize(actualHeight.value))
const wrapperWidth = computed(() => formatSize(props.width))  // 宽度直接使用 props.width，默认 100% 已够用

// 自动计算父容器高度
const calculateAutoHeight = () => {
  if (!props.autoHeight || !wrapper.value) return
  
  const parent = wrapper.value.parentElement
  if (parent) {
    const parentHeight = parent.clientHeight
    if (parentHeight > 0) {
      actualHeight.value = parentHeight
      console.log('自动计算高度:', parentHeight)
    }
  }
}

// ==================== 核心计算 ====================
const isVariable = computed(() => !props.itemHeight && !props.grid)//
const isHorizontal = computed(() => props.horizontal)
const isGrid = computed(() => props.grid)





// 可见区尺寸
const viewportSize = computed(() => {
  const el = wrapper.value
  return isHorizontal.value 
  ? el?.clientWidth || 0 // 横向：容器宽度
  : el?.clientHeight || 0 // 纵向：容器高度
})

// 总尺寸（高度或宽度）
const totalSize = computed(() => {
  if (isGrid.value) {
    const rows = Math.ceil(props.items.length / getGridColumns())
    return rows * props.itemHeight
  }
  if (isVariable.value) {
    return heightCache.value[props.items.length - 1] || props.items.length * props.estimatedItemHeight
  }
  return props.items.length * (props.itemHeight || props.estimatedItemHeight)
})

// 网格列数（响应式）
const getGridColumns = () => {
  if (!wrapper.value) return 1
  return Math.floor(wrapper.value.clientWidth / props.columnWidth) || 1
}

// 开始索引（支持二分查找）
const startIndex = computed(() => {
  if (isGrid.value) {
    // 网格模式：按行计算
    const colCount = getGridColumns()
    const startRow = Math.max(0, Math.floor(scrollPos.value / props.itemHeight) - props.buffer)
    return startRow * colCount  // 起始行 × 列数 = 起始索引
  }
  if (isVariable.value) {
    // 二分查找
    let low = 0, high = props.items.length
    while (low < high) {
      const mid = (low + high) >>> 1
      if ((heightCache.value[mid] || 0) < scrollPos.value) low = mid + 1
      else high = mid
    }
    return Math.max(0, low - props.buffer)
  }
  const itemSize = props.itemHeight || props.estimatedItemHeight
  return Math.max(0, Math.floor(scrollPos.value / itemSize) - props.buffer)
})

// 可见数量
const visibleCount = computed(() => {
  if (isGrid.value) {
    // 网格模式：按行计算
    const colCount = getGridColumns()
    const visibleRows = Math.ceil(viewportSize.value / props.itemHeight) + props.buffer * 2
    const itemCount = visibleRows * colCount  // 可见行数 × 列数
    return Math.min(itemCount, props.items.length - startIndex.value)
  }
  
  const itemSize = props.itemHeight || props.estimatedItemHeight
  const base = Math.ceil(viewportSize.value / itemSize) + props.buffer * 2
  return Math.min(base, props.items.length - startIndex.value)
})

//结束索引&可见数据
const visibleItems = computed(() => {
  //假设 从第3项开始渲染，应该渲染13项，那么结束索引就是3+13=16，但是数据总数只有10条，所以结束索引应该是10
  const end = Math.min(startIndex.value + visibleCount.value, props.items.length)//取最小值，防止超出数据总数
  return props.items.slice(startIndex.value, end)
})

// 偏移量
const offset = computed(() => {
  if (isVariable.value) {
    return heightCache.value[startIndex.value - 1] || 0
  }
  const itemSize = props.itemHeight || props.estimatedItemHeight
  return startIndex.value * itemSize
})

// 容器样式
const containerStyle = computed(() => {
  // 网格模式：使用绝对定位布局，容器需要有足够高度容纳所有项
  if (isGrid.value) {
    return { 
      position: 'relative',
      minHeight: totalSize.value + 'px'
    }
  }
  if (isHorizontal.value) {
    return { transform: `translateX(${offset.value}px)` }//横向：水平偏移
  }
  return { transform: `translateY(${offset.value}px)` }//纵向：垂直偏移
})

// 占位样式
const placeholderStyle = computed(() => {
  if (isHorizontal.value) {
    return { width: totalSize.value + 'px', height: '1px' }//横向：宽度
  }
  return { height: totalSize.value + 'px', width: '1px' }//纵向：高度
})

// 单项样式（网格和横向模式特殊处理）
const getItemStyle = (item, index) => {
  if (isGrid.value) {
    const colCount = getGridColumns()
    const globalRow = Math.floor(index / colCount)  // 全局行号
    const col = index % colCount
    
    // 计算起始行号
    const startRow = Math.floor(startIndex.value / colCount)
    // 相对行号（相对于起始行）
    const relativeRow = globalRow - startRow
    
    return {
      position: 'absolute',
      top: relativeRow * props.itemHeight + 'px',
      left: col * props.columnWidth + 'px',
      width: props.columnWidth + 'px',
      height: props.itemHeight + 'px'
    }
  }
  
  // 横向模式：设置固定宽度
  if (isHorizontal.value) {
    return {
      width: (props.itemHeight || props.estimatedItemHeight) + 'px'
    }
  }
  
  return {}
}

// 获取 key
const getItemKey = (item, index) => {
  return props.keyField && item?.[props.keyField] !== undefined
    ? item[props.keyField]
    : index
}

// ==================== 高度测量（可变模式）===================
const isUpdating = ref(false)

const measureItemHeight = async () => {
  // 1. 防止重复测量
  if (!isVariable.value || isUpdating.value) return
  isUpdating.value = true
  // 2. 等待 DOM 更新
  await nextTick()

  const start = startIndex.value  // 例如：第 10 项
  const end = Math.min(start + visibleCount.value, props.items.length)  // 例如：第 30 项

  let hasChange = false

  // 3. 只测量可见区域（10-30项，共20项）
  for (let i = start; i < end; i++) {
    // 通过 data-index 找到对应的 DOM 元素
    const el = wrapper.value?.querySelector(`[data-index="${i}"]`)

    if (el) {
      // 测量真实高度
      const h = el.offsetHeight  // 例如：120px
      const cached = sizeCache.get(i)  // 获取缓存的高度

      // 只有高度变化超过 1px 才更新
      if (!cached || Math.abs(cached - h) > 1) {
        sizeCache.set(i, h)  // 保存到缓存
        hasChange = true
      }
    }
  }

  // 4. 如果有变化，更新累积高度
  if (hasChange || heightCache.value.length !== props.items.length) {
    console.log('更新累积高度缓存')
    const newCache = new Array(props.items.length)
    let total = 0
    
    // 重新计算整个列表的累积高度
    for (let i = 0; i < props.items.length; i++) {
      const h = sizeCache.get(i) || props.estimatedItemHeight
      total += h
      newCache[i] = total
    }
    
    heightCache.value = newCache
  }

  isUpdating.value = false
}

// ==================== 滚动处理 ====================
let rafId = null
let lastScrollPos = 0
let hasScrolled = false  // 标记是否发生过滚动

const onScroll = () => {
  if (!wrapper.value) return

  const current = isHorizontal.value
  ? wrapper.value.scrollLeft   // 横向：左右滚动距离
  : wrapper.value.scrollTop    // 纵向：上下滚动距离

  // 立即更新滚动位置（用于计算 startIndex）
  scrollPos.value = current

  // 无限加载检测
  if (props.infinite && !loading.value && hasScrolled) {  // 必须发生过滚动才检测
    const threshold = 200  // 提前 200px 触发
    const atBottom = current + viewportSize.value >= totalSize.value - threshold
    const atTop = current <= threshold && current < lastScrollPos  // 必须是向上滚动到顶部

    if (atBottom) {
      loading.value = true
      emit('reach-bottom')
    } else if (atTop) {
      loading.value = true
      emit('reach-top')
    }
  }
  
  // 记录滚动状态
  lastScrollPos = current
  if (Math.abs(current - 0) > 10) {  // 滚动超过 10px 才算真正滚动
    hasScrolled = true
  }

  // 可变高度模式：使用 RAF 节流
  if (isVariable.value) {
    if (rafId) cancelAnimationFrame(rafId)
    
    rafId = requestAnimationFrame(() => {
      measureItemHeight()
      rafId = null
    })
  }
}

// ==================== 数据监听（实时更新不跳）===================
let prevLength = 0
watch(() => props.items.length, async (newLen) => {
  if (newLen === 0) return
  // 新数据插入到顶部时，补偿滚动位置
  if (newLen > prevLength && scrollPos.value > 100) {
    await nextTick()
    const addedCount = newLen - prevLength
    const addedHeight = addedCount * props.estimatedItemHeight
    if (isHorizontal.value) {
      wrapper.value.scrollLeft += addedHeight
    } else {
      wrapper.value.scrollTop += addedHeight
    }
  }
  prevLength = newLen
  if (isVariable.value) measureItemHeight()
}, { flush: 'post' })

// ==================== 生命周期 ====================
let resizeObserver = null

onMounted(() => {
  // 自动高度：计算父容器高度
  if (props.autoHeight) {
    calculateAutoHeight()

    // 监听父容器尺寸变化
    const parent = wrapper.value?.parentElement
    if (parent && 'ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(() => {
        calculateAutoHeight()
      })
      resizeObserver.observe(parent)
    }
  }

  prevLength = props.items.length
  if (isVariable.value) measureItemHeight()
  // 窗口 resize 时重新计算
  window.addEventListener('resize', measureItemHeight)

  // 自动高度：监听父容器尺寸变化
  if (props.autoHeight) {
    const parent = wrapper.value?.parentElement
    if (parent && 'ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(() => {
        calculateAutoHeight()
      })
      resizeObserver.observe(parent)
    }
  }
})

onUnmounted(() => {
  window.removeEventListener('resize', measureItemHeight)
  if (resizeObserver) {
    resizeObserver.disconnect()
  }
  // 清理 RAF
  if (rafId) {
    cancelAnimationFrame(rafId)
  }
})

// 数据变化时重置 loading 状态
watch(() => props.items.length, () => {
  loading.value = false  // 数据更新后自动重置 loading
})

// 加载完成后重置状态
watch(loading, (val) => {
  if (!val) setTimeout(() => measureItemHeight(), 100)
})
</script>

<style scoped>
.uvl-wrapper {
  position: relative;
}

.uvl-container {
  position: relative;
}
/* 横向模式专用样式 */
.uvl-container--horizontal {
  white-space: nowrap;  /* 防止换行，强制横向排列 */
}

.uvl-container--horizontal .uvl-item {
  display: inline-block;  /* 横向排列 */
  vertical-align: top;     /* 顶部对齐 */
}
.uvl-item {
  box-sizing: border-box;
}

.uvl-loading {
  text-align: center;
  padding: 20px;
}
</style>