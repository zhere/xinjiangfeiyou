<template>
  <div class="customer-edit">
    <div class="page-header">
      <h2 class="page-title">编辑客户</h2>
      <el-button type="primary" @click="navigateTo('/customer/list')">
        <el-icon><ArrowLeft /></el-icon>
        <span>返回列表</span>
      </el-button>
    </div>
    
    <!-- 客户表单 -->
    <div class="form-section">
      <el-form :model="customerForm" :rules="rules" ref="formRef" label-width="120px" class="customer-form">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="客户名称" prop="name">
              <el-input v-model="customerForm.name" placeholder="请输入客户名称" />
            </el-form-item>
            <el-form-item label="客户等级" prop="level">
              <el-select v-model="customerForm.level" placeholder="请选择客户等级">
                <el-option label="战略客户" value="战略客户" />
                <el-option label="A类客户" value="A类客户" />
                <el-option label="B类客户" value="B类客户" />
                <el-option label="C类客户" value="C类客户" />
              </el-select>
            </el-form-item>
            <el-form-item label="联系人" prop="contact">
              <el-input v-model="customerForm.contact" placeholder="请输入联系人" />
            </el-form-item>
            <el-form-item label="联系电话" prop="phone">
              <el-input v-model="customerForm.phone" placeholder="请输入联系电话" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="负责人" prop="owner">
              <el-select v-model="customerForm.owner" placeholder="请选择负责人">
                <el-option label="张三" value="张三" />
                <el-option label="李四" value="李四" />
                <el-option label="王五" value="王五" />
              </el-select>
            </el-form-item>
            <el-form-item label="地址" prop="address">
              <el-input v-model="customerForm.address" placeholder="请输入地址" />
            </el-form-item>
            <el-form-item label="备注" prop="remark">
              <el-input v-model="customerForm.remark" type="textarea" rows="3" placeholder="请输入备注" />
            </el-form-item>
          </el-col>
        </el-row>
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
import { useRouter, useRoute } from 'vue-router'
import { ArrowLeft } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()
const formRef = ref()

// 客户表单
const customerForm = ref({
  id: 0,
  name: '',
  level: '',
  contact: '',
  phone: '',
  owner: '',
  address: '',
  remark: ''
})

// 表单验证规则
const rules = ref({
  name: [
    { required: true, message: '请输入客户名称', trigger: 'blur' }
  ],
  level: [
    { required: true, message: '请选择客户等级', trigger: 'change' }
  ],
  contact: [
    { required: true, message: '请输入联系人', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' }
  ],
  owner: [
    { required: true, message: '请选择负责人', trigger: 'change' }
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
      // 这里应该调用更新接口，现在只是模拟
      ElMessage.success('更新成功')
      router.push('/customer/list')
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

// 页面加载时获取客户信息
onMounted(() => {
  const id = route.params.id
  // 这里应该根据ID获取客户信息，现在只是模拟
  console.log('获取客户ID:', id)
  // 模拟数据
  customerForm.value = {
    id: 1,
    name: '新疆石油公司',
    level: '战略客户',
    contact: '张经理',
    phone: '13800138001',
    owner: '张三',
    address: '新疆乌鲁木齐市新市区北京南路',
    remark: '重要客户，长期合作'
  }
})
</script>

<style scoped>
.customer-edit {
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

.customer-form {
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
  .customer-edit {
    padding: 10px;
  }
  
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .customer-form {
    padding: 10px;
  }
  
  .el-row {
    flex-direction: column;
  }
  
  .el-col {
    width: 100% !important;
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