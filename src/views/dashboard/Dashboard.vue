<template>
  <div class="dashboard">
    <h2 class="page-title">工作台</h2>
    
    <!-- 数据概览 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :xs="12" :sm="6" class="stats-item">
        <div class="stats-card">
          <div class="stats-icon visit">
            <el-icon><Position /></el-icon>
          </div>
          <div class="stats-content">
            <div class="stats-number">{{ todayVisits }}</div>
            <div class="stats-label">今日拜访</div>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="6" class="stats-item">
        <div class="stats-card">
          <div class="stats-icon customer">
            <el-icon><UserFilled /></el-icon>
          </div>
          <div class="stats-content">
            <div class="stats-number">{{ todayCustomers }}</div>
            <div class="stats-label">今日新增客户</div>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="6" class="stats-item">
        <div class="stats-card">
          <div class="stats-icon sales">
            <el-icon><GoodsFilled /></el-icon>
          </div>
          <div class="stats-content">
            <div class="stats-number">{{ todaySales }}</div>
            <div class="stats-label">今日销售</div>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="6" class="stats-item">
        <div class="stats-card">
          <div class="stats-icon total">
            <el-icon><DataAnalysis /></el-icon>
          </div>
          <div class="stats-content">
            <div class="stats-number">{{ totalCustomers }}</div>
            <div class="stats-label">总客户数</div>
          </div>
        </div>
      </el-col>
    </el-row>
    
    <!-- 快捷操作 -->
    <div class="quick-actions">
      <h3 class="section-title">快捷操作</h3>
      <el-row :gutter="20">
        <el-col :xs="6" :sm="3" class="action-item">
          <el-button type="primary" @click="navigateTo('/customer/add')" class="action-btn">
            <el-icon><Plus /></el-icon>
            <span>新增客户</span>
          </el-button>
        </el-col>
        <el-col :xs="6" :sm="3" class="action-item">
          <el-button type="success" @click="navigateTo('/visit/checkin')" class="action-btn">
            <el-icon><Position /></el-icon>
            <span>拜访打卡</span>
          </el-button>
        </el-col>
        <el-col :xs="6" :sm="3" class="action-item">
          <el-button type="warning" @click="navigateTo('/sales/add')" class="action-btn">
            <el-icon><GoodsFilled /></el-icon>
            <span>销售录入</span>
          </el-button>
        </el-col>
        <el-col :xs="6" :sm="3" class="action-item">
          <el-button type="info" @click="navigateTo('/statistics')" class="action-btn">
            <el-icon><DataAnalysis /></el-icon>
            <span>数据统计</span>
          </el-button>
        </el-col>
      </el-row>
    </div>
    

    
    <!-- 团队概览 -->
    <div class="team-section">
      <h3 class="section-title">团队概览</h3>
      <el-table :data="teamStats" stripe style="width: 100%">
        <el-table-column prop="name" label="销售人员" width="150" />
        <el-table-column prop="visits" label="本周拜访" width="100" />
        <el-table-column prop="customers" label="新增客户" width="100" />
        <el-table-column prop="sales" label="销售金额" width="150" />
        <el-table-column prop="rank" label="排名" width="80">
          <template #default="scope">
            <el-tag type="info">{{ scope.row.rank }}</el-tag>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Position, UserFilled, GoodsFilled, DataAnalysis, Plus } from '@element-plus/icons-vue'

const router = useRouter()

// 模拟数据
const todayVisits = ref(5)
const todayCustomers = ref(2)
const todaySales = ref(12800)
const totalCustomers = ref(156)



// 团队概览数据
const teamStats = ref([
  { name: '张三', visits: 12, customers: 3, sales: 35000, rank: 1 },
  { name: '李四', visits: 10, customers: 2, sales: 28000, rank: 2 },
  { name: '王五', visits: 8, customers: 1, sales: 22000, rank: 3 },
  { name: '赵六', visits: 7, customers: 1, sales: 18000, rank: 4 },
  { name: '钱七', visits: 5, customers: 0, sales: 12000, rank: 5 },
])

// 导航到指定页面
const navigateTo = (path: string) => {
  router.push(path)
}
</script>

<style scoped>
.dashboard {
  padding: 20px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.page-title {
  margin-bottom: 20px;
  font-size: 20px;
  font-weight: bold;
  color: #333;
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

.stats-icon.visit {
  background-color: #1890ff;
}

.stats-icon.customer {
  background-color: #52c41a;
}

.stats-icon.sales {
  background-color: #faad14;
}

.stats-icon.total {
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

.quick-actions {
  margin-bottom: 30px;
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-bottom: 15px;
}

.action-item {
  margin-bottom: 10px;
}

.action-btn {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 15px 10px;
}

.action-btn span {
  margin-top: 5px;
  font-size: 12px;
}

.todo-section {
  margin-bottom: 30px;
}

.team-section {
  margin-bottom: 20px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .dashboard {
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
  
  .action-btn {
    padding: 10px 5px;
  }
  
  .action-btn span {
    font-size: 10px;
  }
  
  .el-table {
    font-size: 12px;
  }
  
  .el-table-column {
    width: auto !important;
  }
}
</style>