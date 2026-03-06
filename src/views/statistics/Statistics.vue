<template>
  <div class="statistics">
    <div class="page-header">
      <h2 class="page-title">数据统计</h2>
    </div>
    
    <!-- 数据概览 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :xs="12" :sm="6" class="stats-item">
        <div class="stats-card">
          <div class="stats-icon customer">
            <el-icon><UserFilled /></el-icon>
          </div>
          <div class="stats-content">
            <div class="stats-number">{{ totalCustomers }}</div>
            <div class="stats-label">总客户数</div>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="6" class="stats-item">
        <div class="stats-card">
          <div class="stats-icon visit">
            <el-icon><Position /></el-icon>
          </div>
          <div class="stats-content">
            <div class="stats-number">{{ totalVisits }}</div>
            <div class="stats-label">总拜访次数</div>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="6" class="stats-item">
        <div class="stats-card">
          <div class="stats-icon sales">
            <el-icon><GoodsFilled /></el-icon>
          </div>
          <div class="stats-content">
            <div class="stats-number">{{ totalSales }}</div>
            <div class="stats-label">总销售额</div>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="6" class="stats-item">
        <div class="stats-card">
          <div class="stats-icon success">
            <el-icon><Check /></el-icon>
          </div>
          <div class="stats-content">
            <div class="stats-number">{{ successRate }}%</div>
            <div class="stats-label">成交率</div>
          </div>
        </div>
      </el-col>
    </el-row>
    
    <!-- 销售趋势 -->
    <div class="chart-section">
      <h3 class="section-title">销售趋势</h3>
      <div class="chart-container">
        <div ref="salesTrendChart" class="chart"></div>
      </div>
    </div>
    
    <!-- 客户等级分布 -->
    <div class="chart-section">
      <h3 class="section-title">客户等级分布</h3>
      <div class="chart-container">
        <div ref="customerLevelChart" class="chart"></div>
      </div>
    </div>
    
    <!-- 销售人员业绩排名 -->
    <div class="chart-section">
      <h3 class="section-title">销售人员业绩排名</h3>
      <div class="chart-container">
        <div ref="salesRankChart" class="chart"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import * as echarts from 'echarts'
import { UserFilled, Position, GoodsFilled, Check } from '@element-plus/icons-vue'

// 数据概览
const totalCustomers = ref(156)
const totalVisits = ref(328)
const totalSales = ref(1250000)
const successRate = ref(68)

// 图表引用
const salesTrendChart = ref()
const customerLevelChart = ref()
const salesRankChart = ref()

// 初始化销售趋势图表
const initSalesTrendChart = () => {
  const chart = echarts.init(salesTrendChart.value)
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['销售额']
    },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
    },
    yAxis: {
      type: 'value'
    },
    series: [{
      name: '销售额',
      type: 'line',
      data: [80000, 95000, 120000, 105000, 130000, 150000, 140000, 160000, 180000, 170000, 190000, 200000],
      smooth: true
    }]
  }
  chart.setOption(option)
  
  // 响应式调整
  window.addEventListener('resize', () => {
    chart.resize()
  })
}

// 初始化客户等级分布图表
const initCustomerLevelChart = () => {
  const chart = echarts.init(customerLevelChart.value)
  const option = {
    tooltip: {
      trigger: 'item'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [{
      name: '客户等级',
      type: 'pie',
      radius: '50%',
      data: [
        { value: 20, name: '战略客户' },
        { value: 35, name: 'A类客户' },
        { value: 50, name: 'B类客户' },
        { value: 51, name: 'C类客户' }
      ],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }]
  }
  chart.setOption(option)
  
  // 响应式调整
  window.addEventListener('resize', () => {
    chart.resize()
  })
}

// 初始化销售人员业绩排名图表
const initSalesRankChart = () => {
  const chart = echarts.init(salesRankChart.value)
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    xAxis: {
      type: 'category',
      data: ['张三', '李四', '王五', '赵六', '钱七']
    },
    yAxis: {
      type: 'value'
    },
    series: [{
      name: '销售额',
      type: 'bar',
      data: [350000, 280000, 220000, 180000, 120000]
    }]
  }
  chart.setOption(option)
  
  // 响应式调整
  window.addEventListener('resize', () => {
    chart.resize()
  })
}

// 页面加载时初始化图表
onMounted(() => {
  nextTick(() => {
    initSalesTrendChart()
    initCustomerLevelChart()
    initSalesRankChart()
  })
})
</script>

<style scoped>
.statistics {
  padding: 20px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.page-header {
  margin-bottom: 20px;
}

.page-title {
  font-size: 20px;
  font-weight: bold;
  color: #333;
  margin: 0;
}

.stats-row {
  margin-bottom: 30px;
}

.stats-card {
  display: flex;
  align-items: center;
  padding: 20px;
  background-color: #f5f5f5;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease;
}

.stats-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.stats-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
  font-size: 24px;
  color: #fff;
}

.stats-icon.customer {
  background-color: #52c41a;
}

.stats-icon.visit {
  background-color: #1890ff;
}

.stats-icon.sales {
  background-color: #faad14;
}

.stats-icon.success {
  background-color: #722ed1;
}

.stats-number {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
}

.stats-label {
  font-size: 14px;
  color: #666;
}

.chart-section {
  margin-bottom: 30px;
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin: 20px 0 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e8e8e8;
}

.chart-container {
  background-color: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.chart {
  width: 100%;
  height: 400px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .statistics {
    padding: 10px;
  }
  
  .stats-card {
    flex-direction: column;
    text-align: center;
  }
  
  .stats-icon {
    margin-right: 0;
    margin-bottom: 10px;
  }
  
  .chart-container {
    padding: 10px;
  }
  
  .chart {
    height: 300px;
  }
}
</style>