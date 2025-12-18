<template>
  <div class="about">
    <h1>功能页面 Echarts 瀑布流 </h1>
    <div class="box" style="display: flex;flex-wrap: wrap;">
      <div ref="chart" style="width: 800px; height: 400px;"></div>
      <div ref="broken" style="width: 800px;height: 400px;"> </div>
      <div ref="cake" style="width: 800px;height: 400px;"> </div>
      <div ref="scatter" style="width: 800px;height: 400px;"> </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts';
import { symbolName } from 'typescript';
import { onMounted, ref } from 'vue';
const chart = ref(null);//柱状图
const broken = ref(null);//折线图
const cake = ref(null);//饼状图
const scatter = ref(null);//散点图

onMounted(() => {
  // ECharts 配置项
  const myChart = echarts.init(chart.value, 'dark');//'dark'  深色效果 通用
  const option = {
    // 全局调色盘 柱条的颜色
    color: ['#c23531', '#2f4554', '#61a0a8', '#d48265', '#91c7ae', '#749f83', '#ca8622', '#bda29a', '#6e7074', '#546570', '#c4ccd3'],
    borderColor: '#333333',//柱条的描边颜色
    borderWidth: 10,//柱条的描边宽度
    borderType: 'solid',//描边类型
    title: {
      text: 'ECharts 柱状图示例'
    },
    tooltip: {},//鼠标放上去的提示框
    xAxis: {
      // type: 'category',
      data: ['衬衫', '羊毛衫', '雪纺衫', '裤子', '高跟鞋', '袜子']
    },
    yAxis: {},
    //用来管理数据的组件
    series: [
      //第一组
      {
        name: '销量',
        type: 'bar',//柱状图类型
        // stack:'x',//堆叠
        data: [5, 20,
          {
            value: 36,
            // 设置单个柱子的样式
            itemStyle: {
              color: '#91cc75',
              shadowColor: '#91cc75',
              borderType: 'dashed',
              opacity: 0.5
            }
          },
          10, 10, 20],
        //其他柱条样式
        itemStyle: {
          barBorderRadius: 5,//柱条圆角
          borderWidth: 1,//柱条的边框宽度
          borderType: 'solid',//边框类型
          borderColor: '#73c0de',//边框颜色
          shadowColor: '#5470c6',//阴影颜色
          shadowBlur: 3//阴影模糊度
        },
      },
      //第二组
      {
        name: '销量2',
        type: 'bar',
        data: [26, 24, 18, 22, 23, 20, 27],
        barWidth: '20%',//柱条的宽度
        barCategoryGap: '40%',//柱条的间距 默认为20%
        //  showBackground: true,//柱条的背景开启
        // backgroundStyle: {
        //   color: 'rgba(220, 220, 220, 0.8)'
        // }
        // stack:'x' //堆叠 两个都要加
      }

    ],


    // 高亮样式.
    emphasis: {
      itemStyle: {
        // 高亮时点的颜色.
        color: 'pink'
      },
      label: {
        show: true,
        // 高亮时标签的文字.
        formatter: '高亮时标签的文字.'
      }
    }
  };


  // 使用刚指定的配置项和数据显示图表.
  myChart.setOption(option);
  // 处理点击事件并且跳转到相应的百度搜索页面   其他参数https://echarts.apache.org/handbook/zh/concepts/event
  myChart.on('click', function (params) {
    window.open('https://www.baidu.com/s?wd=' + encodeURIComponent(params.name));
  });
});
onMounted(() => {
  const myChart = echarts.init(broken.value);
  const option = {
    xAxis: {
      type: 'category', // x轴类型
      data: ['A', 'B', 'C', 'D', 'F', 'G']
    },
    yAxis: {
      type: 'value'  // y轴类型
    },
    series: [
      {
        data: [30, '-', 120, 200, 150],//'-'代表空数据
        type: 'line',  // 折线图
        stack: 'x',// 堆叠
        areaStyle: {},//区域面积图
        lineStyle: { // 线条样式
          normal: {
            color: 'green',
            width: 4,
            type: 'dashed'  //线条类型
          }
        },
        label: {  //数据值样式
          show: true,
          position: 'bottom',
          textStyle: {
            fontSize: 20
          }
        }
      },
      {
        data: [30, 80, 120, 200, 150],
        type: 'line',
        stack: 'x',  // 堆叠
        areaStyle: {//区域面积图  里面可以填写样式
          color: '#ff0',
          opacity: 0.5
        },
        smooth: true //开启平滑曲线
        // step: 阶梯曲图  看文档
      }
      //坐标系线ßß
      // {
      //   data: [
      //     [20, 120],
      //     [50, 200],
      //     [40, 50]
      //   ],
      //   type: 'line'
      // }
    ]
  };
  myChart.setOption(option);
});
onMounted(() => {
  const myChart = echarts.init(cake.value);
  const option = {
    //   title: {
    //   text: '圆环图的例子',
    //   left: 'center',
    //   top: 'center'
    // },
    legend: {//旁边图例
      orient: 'vertical',
      x: 'left',
      data: ['搜索引擎', '直接访问', '邮件营销', '联盟广告']
    },
    label: { // 鼠标放上去显示饼状图的文字在圆圈中
      show: false,
      position: 'center'
    },
    labelLine: {//鼠标放上去的线
      show: false  // 不显示
    },
    series: [
      {
        type: 'pie', //饼状图
        radius: ['40%', '70%'],//饼状图的半径 50%则为饼图  ['40%', '70%']则为环状图 
        // stillShowZeroSum: false,//如果希望扇形对应的标签也不显示
        avoidLabelOverlap: false,//不允许标签重叠
        // roseType: 'area',  实现南丁格尔图 从小到大
        data: [
          { value: 1048, name: '搜索引擎' },//如果数据为0 则不显示
          { value: 735, name: '直接访问' },
          { value: 580, name: '邮件营销' },
          { value: 484, name: '联盟广告' },
        ]
      }
    ]
  }
  myChart.setOption(option);
});
onMounted(() => {
  const myChart = echarts.init(scatter.value);
  const option = {
    xAxis: {
      data: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    },
    yAxis: {},
    series: [
      {
        type: 'scatter',
        data: [220, 182, 191, 234, 290, 330, 310],
        symbol: 'rect',//设置图形 还有圆形、方形、箭头... 还可以使用image svg 看文档
        symbolSize: 20,//图形的大小
        itemStyle: {
          color: 'red'
        }
      }
      //使用坐标
      // {
      //   type: 'scatter',
      //   data: [
      //     [10, 5],
      //     [0, 8],
      //     [6, 10],
      //     [2, 12],
      //     [8, 9]
      //   ]
      // }
    ]
  };
  myChart.setOption(option);
});
</script>
<style></style>