<template>
  <div class="customer-detail">
    <div class="page-header">
      <h2 class="page-title">客户详情</h2>
      <el-button type="primary" @click="navigateTo('/customer/list')">
        <el-icon><ArrowLeft /></el-icon>
        <span>返回列表</span>
      </el-button>
    </div>
    
    <!-- 客户基本信息 -->
    <div class="info-section">
      <h3 class="section-title">基本信息</h3>
      <el-form :model="customerInfo" label-width="120px" class="info-form">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="客户名称">
              <el-input v-model="customerInfo.name" disabled />
            </el-form-item>
            <el-form-item label="客户等级">
              <el-tag :type="getLevelType(customerInfo.level)">{{ customerInfo.level }}</el-tag>
            </el-form-item>
            <el-form-item label="联系人">
              <el-input v-model="customerInfo.contact" disabled />
            </el-form-item>
            <el-form-item label="联系电话">
              <el-input v-model="customerInfo.phone" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="负责人">
              <el-input v-model="customerInfo.owner" disabled />
            </el-form-item>
            <el-form-item label="创建时间">
              <el-input v-model="customerInfo.createTime" disabled />
            </el-form-item>
            <el-form-item label="地址">
              <el-input v-model="customerInfo.address" disabled />
            </el-form-item>
            <el-form-item label="备注">
              <el-input v-model="customerInfo.remark" type="textarea" rows="3" disabled />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    
    <!-- 历史拜访记录 -->
    <div class="visit-section">
      <h3 class="section-title">历史拜访记录</h3>
      <el-table :data="visitList" stripe style="width: 100%">
        <el-table-column prop="id" label="拜访ID" width="100" />
        <el-table-column prop="visitTime" label="拜访时间" width="180" />
        <el-table-column prop="content" label="拜访内容" />
        <el-table-column prop="visitor" label="拜访人" width="120" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === '已完成' ? 'success' : 'warning'">{{ scope.row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120">
          <template #default="scope">
            <el-button type="primary" size="small" @click="viewVisitDetail(scope.row.id)">查看</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    
    <!-- 销售记录 -->
    <div class="sales-section">
      <h3 class="section-title">销售记录</h3>
      <el-table :data="salesList" stripe style="width: 100%">
        <el-table-column prop="id" label="订单ID" width="100" />
        <el-table-column prop="orderTime" label="订单时间" width="180" />
        <el-table-column prop="product" label="产品" />
        <el-table-column prop="quantity" label="数量" width="100" />
        <el-table-column prop="amount" label="金额" width="120" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === '已完成' ? 'success' : 'warning'">{{ scope.row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120">
          <template #default="scope">
            <el-button type="primary" size="small" @click="viewSalesDetail(scope.row.id)">查看</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ArrowLeft } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

// 客户信息
const customerInfo = ref({
  id: 1,
  name: '新疆石油公司',
  level: '战略客户',
  contact: '张经理',
  phone: '13800138001',
  owner: '张三',
  createTime: '2026-03-01 10:00',
  address: '新疆乌鲁木齐市新市区北京南路',
  remark: '重要客户，长期合作'
})

// 历史拜访记录
const visitList = ref([
  { id: 1, visitTime: '2026-03-01 10:00', content: '初次拜访，了解需求', visitor: '张三', status: '已完成' },
  { id: 2, visitTime: '2026-03-10 14:30', content: '跟进合作事宜', visitor: '张三', status: '已完成' },
  { id: 3, visitTime: '2026-03-20 09:15', content: '签订合同', visitor: '张三', status: '已完成' }
])

// 销售记录
const salesList = ref([
  { id: 1, orderTime: '2026-03-20 10:00', product: '非油产品A', quantity: 100, amount: 50000, status: '已完成' },
  { id: 2, orderTime: '2026-03-25 14:30', product: '非油产品B', quantity: 50, amount: 25000, status: '已完成' },
  { id: 3, orderTime: '2026-04-01 09:15', product: '非油产品C', quantity: 80, amount: 40000, status: '待处理' }
])

// 根据客户等级返回标签类型
const getLevelType = (level: string) => {
  switch (level) {
    case '战略客户':
      return 'danger'
    case 'A类客户':
      return 'warning'
    case 'B类客户':
      return 'info'
    case 'C类客户':
      return 'success'
    default:
      return ''
  }
}

// 导航到指定页面
const navigateTo = (path: string) => {
  router.push(path)
}

// 查看拜访详情
const viewVisitDetail = (id: number) => {
  router.push(`/visit/detail/${id}`)
}

// 查看销售详情
const viewSalesDetail = (id: number) => {
  router.push(`/sales/detail/${id}`)
}

// 页面加载时获取客户信息
onMounted(() => {
  const id = route.params.id
  // 这里应该根据ID获取客户信息，现在只是模拟
  console.log('获取客户ID:', id)
})
</script>

<style scoped>
.customer-detail {
  padding: 20px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-title {
  font-size: 20px;
  font-weight: bold;
  color: #333;
  margin: 0;
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin: 20px 0 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e8e8e8;
}

.info-section {
  margin-bottom: 30px;
}

.info-form {
  background-color: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
}

.visit-section {
  margin-bottom: 30px;
}

.sales-section {
  margin-bottom: 20px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .customer-detail {
    padding: 10px;
  }
  
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .info-form {
    padding: 10px;
  }
  
  .el-row {
    flex-direction: column;
  }
  
  .el-col {
    width: 100% !important;
  }
  
  .el-table {
    font-size: 12px;
  }
  
  .el-table-column {
    width: auto !important;
  }
}
</style>