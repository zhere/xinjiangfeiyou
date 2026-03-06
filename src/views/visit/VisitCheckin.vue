<template>
  <div class="visit-checkin">
    <div class="page-header">
      <h2 class="page-title">拜访打卡</h2>
      <el-button type="primary" @click="navigateTo('/visit/list')">
        <el-icon><ArrowLeft /></el-icon>
        <span>返回列表</span>
      </el-button>
    </div>
    
    <!-- 打卡表单 -->
    <div class="form-section">
      <el-form :model="checkinForm" :rules="rules" ref="formRef" label-width="120px" class="checkin-form">
        <el-form-item label="客户名称" prop="customer">
          <el-select v-model="checkinForm.customer" placeholder="请选择客户">
            <el-option label="新疆石油公司" value="新疆石油公司" />
            <el-option label="乌鲁木齐燃气公司" value="乌鲁木齐燃气公司" />
            <el-option label="新疆电力公司" value="新疆电力公司" />
            <el-option label="新疆化工集团" value="新疆化工集团" />
            <el-option label="新疆矿业集团" value="新疆矿业集团" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="拜访时间" prop="visitTime">
          <el-date-picker
            v-model="checkinForm.visitTime"
            type="datetime"
            placeholder="请选择拜访时间"
            style="width: 100%"
          />
        </el-form-item>
        
        <el-form-item label="打卡位置" prop="location">
          <el-input v-model="checkinForm.location" placeholder="自动获取位置" readonly />
          <el-button type="primary" plain @click="getLocation" style="margin-top: 10px">
            <el-icon><Position /></el-icon>
            <span>获取位置</span>
          </el-button>
        </el-form-item>
        
        <el-form-item label="拜访内容" prop="content">
          <el-input v-model="checkinForm.content" type="textarea" rows="3" placeholder="请输入拜访内容" />
        </el-form-item>
        
        <el-form-item label="客户需求" prop="needs">
          <el-input v-model="checkinForm.needs" type="textarea" rows="3" placeholder="请输入客户需求" />
        </el-form-item>
        
        <el-form-item label="上传照片">
          <el-upload
            class="upload-demo"
            action="#"
            :auto-upload="false"
            :on-change="handleFileChange"
            :file-list="fileList"
            list-type="picture-card"
            :limit="3"
          >
            <template #default>
              <el-icon><Plus /></el-icon>
              <div class="el-upload__text">上传照片</div>
            </template>
          </el-upload>
        </el-form-item>
        
        <div class="form-actions">
          <el-button type="primary" @click="submitForm">提交打卡</el-button>
          <el-button @click="resetForm">重置</el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Position, Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const router = useRouter()
const formRef = ref()

// 打卡表单
const checkinForm = ref({
  customer: '',
  visitTime: new Date(),
  location: '',
  content: '',
  needs: ''
})

// 表单验证规则
const rules = ref({
  customer: [
    { required: true, message: '请选择客户', trigger: 'change' }
  ],
  visitTime: [
    { required: true, message: '请选择拜访时间', trigger: 'change' }
  ],
  location: [
    { required: true, message: '请获取打卡位置', trigger: 'blur' }
  ],
  content: [
    { required: true, message: '请输入拜访内容', trigger: 'blur' }
  ]
})

// 文件列表
const fileList = ref([])

// 导航到指定页面
const navigateTo = (path: string) => {
  router.push(path)
}

// 获取位置
const getLocation = () => {
  // 模拟获取位置
  setTimeout(() => {
    checkinForm.value.location = '新疆乌鲁木齐市新市区北京南路'
    ElMessage.success('位置获取成功')
  }, 1000)
}

// 处理文件上传
const handleFileChange = (file: any, fileList: any) => {
  console.log('文件变化:', file, fileList)
  // 这里应该处理文件上传，现在只是模拟
}

// 提交表单
const submitForm = () => {
  formRef.value.validate((valid: boolean) => {
    if (valid) {
      // 这里应该调用打卡接口，现在只是模拟
      ElMessage.success('打卡成功')
      router.push('/visit/list')
    } else {
      ElMessage.error('请检查表单数据')
      return false
    }
  })
}

// 重置表单
const resetForm = () => {
  formRef.value.resetFields()
  fileList.value = []
}

// 页面加载时初始化拜访时间
onMounted(() => {
  checkinForm.value.visitTime = new Date()
})
</script>

<style scoped>
.visit-checkin {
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

.checkin-form {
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
  .visit-checkin {
    padding: 10px;
  }
  
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .checkin-form {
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