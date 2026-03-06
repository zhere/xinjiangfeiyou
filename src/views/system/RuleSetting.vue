<template>
  <div class="rule-setting">
    <div class="page-header">
      <h2 class="page-title">规则设置</h2>
    </div>
    
    <!-- 客户等级规则设置 -->
    <div class="rule-section">
      <h3 class="section-title">客户等级规则</h3>
      <el-form :model="ruleForm" :rules="rules" ref="formRef" label-width="120px" class="rule-form">
        <el-form-item label="战略客户" prop="strategic">
          <el-input v-model.number="ruleForm.strategic" placeholder="请输入战略客户的销售额阈值" type="number" />
          <div class="rule-hint">销售额达到此阈值的客户将被自动标记为战略客户</div>
        </el-form-item>
        
        <el-form-item label="A类客户" prop="typeA">
          <el-input v-model.number="ruleForm.typeA" placeholder="请输入A类客户的销售额阈值" type="number" />
          <div class="rule-hint">销售额达到此阈值的客户将被自动标记为A类客户</div>
        </el-form-item>
        
        <el-form-item label="B类客户" prop="typeB">
          <el-input v-model.number="ruleForm.typeB" placeholder="请输入B类客户的销售额阈值" type="number" />
          <div class="rule-hint">销售额达到此阈值的客户将被自动标记为B类客户</div>
        </el-form-item>
        
        <el-form-item label="C类客户" prop="typeC">
          <el-input v-model.number="ruleForm.typeC" placeholder="请输入C类客户的销售额阈值" type="number" />
          <div class="rule-hint">销售额达到此阈值的客户将被自动标记为C类客户</div>
        </el-form-item>
        
        <div class="form-actions">
          <el-button type="primary" @click="submitForm">保存设置</el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const formRef = ref()

// 规则表单
const ruleForm = ref({
  strategic: 1000000,
  typeA: 500000,
  typeB: 200000,
  typeC: 100000
})

// 表单验证规则
const rules = ref({
  strategic: [
    { required: true, message: '请输入战略客户的销售额阈值', trigger: 'blur' },
    { type: 'number', message: '请输入有效数字', trigger: 'blur' }
  ],
  typeA: [
    { required: true, message: '请输入A类客户的销售额阈值', trigger: 'blur' },
    { type: 'number', message: '请输入有效数字', trigger: 'blur' }
  ],
  typeB: [
    { required: true, message: '请输入B类客户的销售额阈值', trigger: 'blur' },
    { type: 'number', message: '请输入有效数字', trigger: 'blur' }
  ],
  typeC: [
    { required: true, message: '请输入C类客户的销售额阈值', trigger: 'blur' },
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
.rule-setting {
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

.rule-section {
  margin-bottom: 30px;
}

.rule-form {
  background-color: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
}

.rule-hint {
  font-size: 12px;
  color: #666;
  margin-top: 5px;
}

.form-actions {
  display: flex;
  justify-content: center;
  margin-top: 30px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .rule-setting {
    padding: 10px;
  }
  
  .rule-form {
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