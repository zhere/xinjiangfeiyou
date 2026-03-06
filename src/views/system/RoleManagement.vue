<template>
  <div class="role-management">
    <div class="page-header">
      <h2 class="page-title">角色管理</h2>
      <el-button type="primary" @click="addRole">
        <el-icon><Plus /></el-icon>
        <span>新增角色</span>
      </el-button>
    </div>
    
    <!-- 角色列表 -->
    <div class="table-section">
      <el-table :data="roleList" stripe style="width: 100%">
        <el-table-column prop="id" label="角色ID" width="100" />
        <el-table-column prop="name" label="角色名称" />
        <el-table-column prop="description" label="角色描述" />
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="scope">
            <el-button type="primary" size="small" @click="editRole(scope.row.id)">编辑</el-button>
            <el-button type="danger" size="small" @click="deleteRole(scope.row.id)">删除</el-button>
            <el-button type="info" size="small" @click="setPermissions(scope.row.id)">权限设置</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 模拟角色数据
const roleList = ref([
  { id: 1, name: '销售人员', description: '负责客户拜访和销售记录' },
  { id: 2, name: '地市公司管理员', description: '管理本地区销售团队' },
  { id: 3, name: '省公司管理员', description: '管理全省地市管理员' },
  { id: 4, name: '系统管理员', description: '管理账号和系统配置' }
])

// 新增角色
const addRole = () => {
  // 这里应该打开新增角色对话框，现在只是模拟
  ElMessage.success('新增角色功能开发中')
}

// 编辑角色
const editRole = (_id: number) => {
  // 这里应该打开编辑角色对话框，现在只是模拟
  ElMessage.success('编辑角色功能开发中')
}

// 删除角色
const deleteRole = (_id: number) => {
  ElMessageBox.confirm('确定要删除该角色吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    // 这里应该调用删除接口，现在只是模拟
    ElMessage.success('删除成功')
  }).catch(() => {
    // 取消删除
  })
}

// 权限设置
const setPermissions = (_id: number) => {
  // 这里应该打开权限设置对话框，现在只是模拟
  ElMessage.success('权限设置功能开发中')
}
</script>

<style scoped>
.role-management {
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

.table-section {
  margin-bottom: 20px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .role-management {
    padding: 10px;
  }
  
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .el-table {
    font-size: 12px;
  }
  
  .el-table-column {
    width: auto !important;
  }
}
</style>