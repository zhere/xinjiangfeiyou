<template>
  <div class="sales-detail">
    <div class="page-header">
      <h2 class="page-title">销售详情</h2>
      <el-button type="primary" @click="navigateTo('/sales/list')">
        <el-icon><ArrowLeft /></el-icon>
        <span>返回列表</span>
      </el-button>
    </div>
    
    <!-- 销售基本信息 -->
    <div class="info-section">
      <h3 class="section-title">基本信息</h3>
      <el-form :model="salesInfo" label-width="120px" class="info-form">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="订单ID">
              <el-input v-model="salesInfo.id" disabled />
            </el-form-item>
            <el-form-item label="客户名称">
              <el-input v-model="salesInfo.customer" disabled />
            </el-form-item>
            <el-form-item label="产品名称">
              <el-input v-model="salesInfo.product" disabled />
            </el-form-item>
            <el-form-item label="数量">
              <el-input v-model="salesInfo.quantity" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单价">
              <el-input v-model="salesInfo.price" disabled />
            </el-form-item>
            <el-form-item label="金额">
              <el-input v-model="salesInfo.amount" disabled />
            </el-form-item>
            <el-form-item label="订单时间">
              <el-input v-model="salesInfo.orderTime" disabled />
            </el-form-item>
            <el-form-item label="状态">
              <el-tag :type="salesInfo.status === '已完成' ? 'success' : 'warning'">{{ salesInfo.status }}</el-tag>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    
    <!-- 产品详情 -->
    <div class="product-section">
      <h3 class="section-title">产品详情</h3>
      <el-table :data="productDetails" stripe style="width: 100%">
        <el-table-column prop="id" label="序号" width="80" />
        <el-table-column prop="productName" label="产品名称" />
        <el-table-column prop="quantity" label="数量" width="100" />
        <el-table-column prop="price" label="单价" width="100" />
        <el-table-column prop="subtotal" label="小计" width="120" />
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

// 销售信息
const salesInfo = ref({
  id: 1,
  customer: '新疆石油公司',
  product: '非油产品A',
  quantity: 100,
  price: 500,
  amount: 50000,
  orderTime: '2026-03-01 10:00',
  status: '已完成'
})

// 产品详情
const productDetails = ref([
  { id: 1, productName: '非油产品A', quantity: 50, price: 500, subtotal: 25000 },
  { id: 2, productName: '非油产品A', quantity: 50, price: 500, subtotal: 25000 }
])

// 导航到指定页面
const navigateTo = (path: string) => {
  router.push(path)
}

// 页面加载时获取销售信息
onMounted(() => {
  const id = route.params.id
  // 这里应该根据ID获取销售信息，现在只是模拟
  console.log('获取销售ID:', id)
})
</script>

<style scoped>
.sales-detail {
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

.product-section {
  margin-bottom: 20px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .sales-detail {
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