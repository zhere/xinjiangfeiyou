<template>
  <div class="sales-add">
    <div class="page-header">
      <h2 class="page-title">新增销售</h2>
      <el-button type="primary" @click="navigateTo('/sales/list')">
        <el-icon><ArrowLeft /></el-icon>
        <span>返回列表</span>
      </el-button>
    </div>
    
    <!-- 销售表单 -->
    <div class="form-section">
      <el-form :model="salesForm" :rules="rules" ref="formRef" label-width="120px" class="sales-form">
        <el-form-item label="客户名称" prop="customer">
          <el-select v-model="salesForm.customer" placeholder="请选择客户">
            <el-option label="新疆石油公司" value="新疆石油公司" />
            <el-option label="乌鲁木齐燃气公司" value="乌鲁木齐燃气公司" />
            <el-option label="新疆电力公司" value="新疆电力公司" />
            <el-option label="新疆化工集团" value="新疆化工集团" />
            <el-option label="新疆矿业集团" value="新疆矿业集团" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="产品名称" prop="product">
          <el-select v-model="salesForm.product" placeholder="请选择产品">
            <el-option label="非油产品A" value="非油产品A" />
            <el-option label="非油产品B" value="非油产品B" />
            <el-option label="非油产品C" value="非油产品C" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="数量" prop="quantity">
          <el-input v-model.number="salesForm.quantity" placeholder="请输入数量" type="number" />
        </el-form-item>
        
        <el-form-item label="单价" prop="price">
          <el-input v-model.number="salesForm.price" placeholder="请输入单价" type="number" />
        </el-form-item>
        
        <el-form-item label="订单时间" prop="orderTime">
          <el-date-picker
            v-model="salesForm.orderTime"
            type="datetime"
            placeholder="请选择订单时间"
            style="width: 100%"
          />
        </el-form-item>
        
        <el-form-item label="状态" prop="status">
          <el-select v-model="salesForm.status" placeholder="请选择状态">
            <el-option label="已完成" value="已完成" />
            <el-option label="待处理" value="待处理" />
          </el-select>
        </el-form-item>
        
        <div class="form-actions">
          <el-button type="primary" @click="submitForm">提交</el-button>
          <el-button @click="resetForm">重置</el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const router = useRouter()
const formRef = ref()

// 销售表单
const salesForm = ref({
  customer: '',
  product: '',
  quantity: 0,
  price: 0,
  orderTime: new Date(),
  status: '已完成'
})

// 表单验证规则
const rules = ref({
  customer: [
    { required: true, message: '请选择客户', trigger: 'change' }
  ],
  product: [
    { required: true, message: '请选择产品', trigger: 'change' }
  ],
  quantity: [
    { required: true, message: '请输入数量', trigger: 'blur' },
    { type: 'number', message: '请输入有效数字', trigger: 'blur' }
  ],
  price: [
    { required: true, message: '请输入单价', trigger: 'blur' },
    { type: 'number', message: '请输入有效数字', trigger: 'blur' }
  ],
  orderTime: [
    { required: true, message: '请选择订单时间', trigger: 'change' }
  ],
  status: [
    { required: true, message: '请选择状态', trigger: 'change' }
  ]
})

// 导航到指定页面
const navigateTo = (path: string) => {
  router.push(path)
}

// 提交表单
const submitForm = () => {
  formRef.value.validate((valid: boolean) => {
    if (valid) {
      // 这里应该调用保存接口，现在只是模拟
      ElMessage.success('保存成功')
      router.push('/sales/list')
    } else {
      ElMessage.error('请检查表单数据')
      return false
    }
  })
}

// 重置表单
const resetForm = () => {
  formRef.value.resetFields()
}

// 页面加载时初始化订单时间
onMounted(() => {
  salesForm.value.orderTime = new Date()
})
</script>

<style scoped>
.sales-add {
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

.form-section {
  margin-bottom: 20px;
}

.sales-form {
  background-color: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
}

.form-actions {
  display: flex;
  justify-content: center;
  margin-top: 30px;
  gap: 20px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .sales-add {
    padding: 10px;
  }
  
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .sales-form {
    padding: 10px;
  }
  
  .form-actions {
    flex-direction: column;
    align-items: stretch;
  }
  
  .el-button {
    width: 100%;
  }
}
</style>