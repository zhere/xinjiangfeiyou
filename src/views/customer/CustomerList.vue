<template>
  <div class="customer-list">
    <div class="page-header">
      <h2 class="page-title">客户管理</h2>
      <el-button type="primary" @click="navigateTo('/customer/add')">
        <el-icon><Plus /></el-icon>
        <span>新增客户</span>
      </el-button>
    </div>
    
    <!-- 筛选条件 -->
    <div class="filter-section">
      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item label="客户名称">
          <el-input v-model="filterForm.name" placeholder="请输入客户名称" />
        </el-form-item>
        <el-form-item label="客户等级">
          <el-select v-model="filterForm.level" placeholder="请选择客户等级">
            <el-option label="战略客户" value="战略客户" />
            <el-option label="A类客户" value="A类客户" />
            <el-option label="B类客户" value="B类客户" />
            <el-option label="C类客户" value="C类客户" />
          </el-select>
        </el-form-item>
        <el-form-item label="负责人">
          <el-select v-model="filterForm.owner" placeholder="请选择负责人">
            <el-option label="张三" value="张三" />
            <el-option label="李四" value="李四" />
            <el-option label="王五" value="王五" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="resetFilter">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    
    <!-- 客户列表 -->
    <div class="table-section">
      <el-table :data="customerList" stripe style="width: 100%">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="id" label="客户ID" width="100" />
        <el-table-column prop="name" label="客户名称" />
        <el-table-column prop="contact" label="联系人" width="120" />
        <el-table-column prop="phone" label="联系电话" width="150" />
        <el-table-column prop="level" label="客户等级" width="100">
          <template #default="scope">
            <el-tag :type="getLevelType(scope.row.level)">{{ scope.row.level }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="owner" label="负责人" width="100" />
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="scope">
            <el-button type="primary" size="small" @click="viewDetail(scope.row.id)">查看</el-button>
            <el-button type="success" size="small" @click="editCustomer(scope.row.id)">编辑</el-button>
            <el-button type="danger" size="small" @click="deleteCustomer(scope.row.id)">删除</el-button>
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
import { useRouter } from 'vue-router'
import { Plus } from '@element-plus/icons-vue'

const router = useRouter()

// 筛选表单
const filterForm = ref({
  name: '',
  level: '',
  owner: ''
})

// 分页数据
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(50)

// 模拟客户数据
const customerList = ref([
  { id: 1, name: '新疆石油公司', contact: '张经理', phone: '13800138001', level: '战略客户', owner: '张三', createTime: '2026-03-01 10:00' },
  { id: 2, name: '乌鲁木齐燃气公司', contact: '李总', phone: '13800138002', level: 'A类客户', owner: '李四', createTime: '2026-03-02 14:30' },
  { id: 3, name: '新疆电力公司', contact: '王工', phone: '13800138003', level: 'A类客户', owner: '张三', createTime: '2026-03-03 09:15' },
  { id: 4, name: '新疆化工集团', contact: '赵总', phone: '13800138004', level: 'B类客户', owner: '王五', createTime: '2026-03-04 16:45' },
  { id: 5, name: '新疆矿业集团', contact: '钱经理', phone: '13800138005', level: 'B类客户', owner: '李四', createTime: '2026-03-05 11:20' },
  { id: 6, name: '新疆建筑工程公司', contact: '孙工', phone: '13800138006', level: 'C类客户', owner: '张三', createTime: '2026-03-06 10:30' },
  { id: 7, name: '新疆运输公司', contact: '周总', phone: '13800138007', level: 'C类客户', owner: '王五', createTime: '2026-03-07 15:40' },
  { id: 8, name: '新疆农业开发公司', contact: '吴经理', phone: '13800138008', level: 'B类客户', owner: '李四', createTime: '2026-03-08 09:50' },
  { id: 9, name: '新疆旅游集团', contact: '郑总', phone: '13800138009', level: 'A类客户', owner: '张三', createTime: '2026-03-09 14:20' },
  { id: 10, name: '新疆教育科技公司', contact: '王老师', phone: '13800138010', level: 'C类客户', owner: '王五', createTime: '2026-03-10 11:10' }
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

// 查看客户详情
const viewDetail = (id: number) => {
  router.push(`/customer/detail/${id}`)
}

// 编辑客户
const editCustomer = (id: number) => {
  router.push(`/customer/edit/${id}`)
}

// 删除客户
const deleteCustomer = (_id: number) => {
  ElMessageBox.confirm('确定要删除该客户吗？', '提示', {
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
    name: '',
    level: '',
    owner: ''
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

// 导入需要的组件
import { ElMessageBox, ElMessage } from 'element-plus'
</script>

<style scoped>
.customer-list {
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
  .customer-list {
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