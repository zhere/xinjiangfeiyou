<template>
  <div class="account-management">
    <div class="page-header">
      <h2 class="page-title">账号管理</h2>
      <el-button type="primary" @click="addUser">
        <el-icon><Plus /></el-icon>
        <span>新增用户</span>
      </el-button>
    </div>
    
    <!-- 筛选条件 -->
    <div class="filter-section">
      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item label="用户名">
          <el-input v-model="filterForm.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="角色">
          <el-select v-model="filterForm.role" placeholder="请选择角色">
            <el-option label="销售人员" value="销售人员" />
            <el-option label="地市公司管理员" value="地市公司管理员" />
            <el-option label="省公司管理员" value="省公司管理员" />
            <el-option label="系统管理员" value="系统管理员" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="resetFilter">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    
    <!-- 用户列表 -->
    <div class="table-section">
      <el-table :data="userList" stripe style="width: 100%">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="id" label="用户ID" width="100" />
        <el-table-column prop="username" label="用户名" />
        <el-table-column prop="name" label="姓名" width="120" />
        <el-table-column prop="role" label="角色" width="150" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === '启用' ? 'success' : 'danger'">{{ scope.row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="scope">
            <el-button type="primary" size="small" @click="editUser(scope.row.id)">编辑</el-button>
            <el-button type="danger" size="small" @click="deleteUser(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 筛选表单
const filterForm = ref({
  username: '',
  role: ''
})

// 分页数据
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(50)

// 模拟用户数据
const userList = ref([
  { id: 1, username: 'zhangsan', name: '张三', role: '销售人员', status: '启用' },
  { id: 2, username: 'lisi', name: '李四', role: '销售人员', status: '启用' },
  { id: 3, username: 'wangwu', name: '王五', role: '销售人员', status: '启用' },
  { id: 4, username: 'zhaoliu', name: '赵六', role: '地市公司管理员', status: '启用' },
  { id: 5, username: 'qianqi', name: '钱七', role: '省公司管理员', status: '启用' },
  { id: 6, username: 'system', name: '系统管理员', role: '系统管理员', status: '启用' }
])

// 新增用户
const addUser = () => {
  // 这里应该打开新增用户对话框，现在只是模拟
  ElMessage.success('新增用户功能开发中')
}

// 编辑用户
const editUser = (_id: number) => {
  // 这里应该打开编辑用户对话框，现在只是模拟
  ElMessage.success('编辑用户功能开发中')
}

// 删除用户
const deleteUser = (_id: number) => {
  ElMessageBox.confirm('确定要删除该用户吗？', '提示', {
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

// 处理搜索
const handleSearch = () => {
  // 这里应该调用搜索接口，现在只是模拟
  ElMessage.success('搜索成功')
}

// 重置筛选条件
const resetFilter = () => {
  filterForm.value = {
    username: '',
    role: ''
  }
}

// 处理分页大小变化
const handleSizeChange = (size: number) => {
  pageSize.value = size
  // 这里应该重新获取数据
}

// 处理当前页码变化
const handleCurrentChange = (current: number) => {
  currentPage.value = current
  // 这里应该重新获取数据
}
</script>

<style scoped>
.account-management {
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

.filter-section {
  margin-bottom: 20px;
  padding: 15px;
  background-color: #f5f5f5;
  border-radius: 8px;
}

.filter-form {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.table-section {
  margin-bottom: 20px;
}

.pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .account-management {
    padding: 10px;
  }
  
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .filter-form {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .el-form-item {
    width: 100%;
  }
  
  .el-input, .el-select {
    width: 100%;
  }
  
  .pagination {
    justify-content: center;
  }
  
  .el-table {
    font-size: 12px;
  }
  
  .el-table-column {
    width: auto !important;
  }
}
</style>