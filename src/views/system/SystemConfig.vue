<template>
  <div class="system-config">
    <div class="page-header">
      <h2 class="page-title">系统配置</h2>
    </div>
    
    <!-- 系统基础配置 -->
    <div class="config-section">
      <h3 class="section-title">基础配置</h3>
      <el-form :model="configForm" :rules="rules" ref="formRef" label-width="120px" class="config-form">
        <el-form-item label="系统名称" prop="systemName">
          <el-input v-model="configForm.systemName" placeholder="请输入系统名称" />
        </el-form-item>
        
        <el-form-item label="系统版本" prop="version">
          <el-input v-model="configForm.version" placeholder="请输入系统版本" />
        </el-form-item>
        
        <el-form-item label="最大上传文件大小" prop="maxFileSize">
          <el-input v-model.number="configForm.maxFileSize" placeholder="请输入最大上传文件大小（MB）" type="number" />
        </el-form-item>
        
        <el-form-item label="默认分页大小" prop="pageSize">
          <el-input v-model.number="configForm.pageSize" placeholder="请输入默认分页大小" type="number" />
        </el-form-item>
        
        <div class="form-actions">
          <el-button type="primary" @click="submitForm">保存配置</el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const formRef = ref()

// 配置表单
const configForm = ref({
  systemName: '新疆非油大客拜访与销售管理系统',
  version: '1.0.0',
  maxFileSize: 10,
  pageSize: 10
})

// 表单验证规则
const rules = ref({
  systemName: [
    { required: true, message: '请输入系统名称', trigger: 'blur' }
  ],
  version: [
    { required: true, message: '请输入系统版本', trigger: 'blur' }
  ],
  maxFileSize: [
    { required: true, message: '请输入最大上传文件大小', trigger: 'blur' },
    { type: 'number', message: '请输入有效数字', trigger: 'blur' }
  ],
  pageSize: [
    { required: true, message: '请输入默认分页大小', trigger: 'blur' },
    { type: 'number', message: '请输入有效数字', trigger: 'blur' }
  ]
})

// 提交表单
const submitForm = () => {
  formRef.value.validate((valid: boolean) => {
    if (valid) {
      // 这里应该调用保存接口，现在只是模拟
      ElMessage.success('保存成功')
    } else {
      ElMessage.error('请检查表单数据')
      return false
    }
  })
}
</script>

<style scoped>
.system-config {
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

.section-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin: 20px 0 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e8e8e8;
}

.config-section {
  margin-bottom: 30px;
}

.config-form {
  background-color: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
}

.form-actions {
  display: flex;
  justify-content: center;
  margin-top: 30px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .system-config {
    padding: 10px;
  }
  
  .config-form {
    padding: 10px;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .el-button {
    width: 100%;
  }
}
</style>