<template>
  <div class="visit-list">
    <div class="page-header">
      <h2 class="page-title">拜访管理</h2>
      <el-button type="primary" @click="navigateTo('/visit/checkin')">
        <el-icon><Position /></el-icon>
        <span>拜访打卡</span>
      </el-button>
    </div>
    
    <!-- 筛选条件 -->
    <div class="filter-section">
      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item label="客户名称">
          <el-input v-model="filterForm.customer" placeholder="请输入客户名称" />
        </el-form-item>
        <el-form-item label="拜访人">
          <el-select v-model="filterForm.visitor" placeholder="请选择拜访人">
            <el-option label="张三" value="张三" />
            <el-option label="李四" value="李四" />
            <el-option label="王五" value="王五" />
          </el-select>
        </el-form-item>
        <el-form-item label="拜访时间">
          <el-date-picker
            v-model="filterForm.visitTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 240px"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="resetFilter">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    
    <!-- 拜访列表 -->
    <div class="table-section">
      <el-table :data="visitList" stripe style="width: 100%">
        <el-table-column prop="id" label="拜访ID" width="100" />
        <el-table-column prop="customer" label="客户名称" />
        <el-table-column prop="visitTime" label="拜访时间" width="180" />
        <el-table-column prop="visitor" label="拜访人" width="120" />
        <el-table-column prop="content" label="拜访内容" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === '已完成' ? 'success' : 'warning'">{{ scope.row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="scope">
            <el-button type="primary" size="small" @click="viewDetail(scope.row.id)">查看</el-button>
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
import { Position } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const router = useRouter()

// 筛选表单
const filterForm = ref({
  customer: '',
  visitor: '',
  visitTime: []
})

// 分页数据
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(50)

// 模拟拜访数据
const visitList = ref([
  { id: 1, customer: '新疆石油公司', visitTime: '2026-03-01 10:00', visitor: '张三', content: '初次拜访，了解需求', status: '已完成' },
  { id: 2, customer: '乌鲁木齐燃气公司', visitTime: '2026-03-02 14:30', visitor: '李四', content: '跟进合作事宜', status: '已完成' },
  { id: 3, customer: '新疆电力公司', visitTime: '2026-03-03 09:15', visitor: '张三', content: '技术交流', status: '已完成' },
  { id: 4, customer: '新疆化工集团', visitTime: '2026-03-04 16:45', visitor: '王五', content: '商务洽谈', status: '已完成' },
  { id: 5, customer: '新疆矿业集团', visitTime: '2026-03-05 11:20', visitor: '李四', content: '产品演示', status: '已完成' },
  { id: 6, customer: '新疆建筑工程公司', visitTime: '2026-03-06 10:30', visitor: '张三', content: '需求分析', status: '已完成' },
  { id: 7, customer: '新疆运输公司', visitTime: '2026-03-07 15:40', visitor: '王五', content: '合同谈判', status: '已完成' },
  { id: 8, customer: '新疆农业开发公司', visitTime: '2026-03-08 09:50', visitor: '李四', content: '项目规划', status: '已完成' },
  { id: 9, customer: '新疆旅游集团', visitTime: '2026-03-09 14:20', visitor: '张三', content: '方案讨论', status: '已完成' },
  { id: 10, customer: '新疆教育科技公司', visitTime: '2026-03-10 11:10', visitor: '王五', content: '技术支持', status: '已完成' }
])

// 导航到指定页面
const navigateTo = (path: string) => {
  router.push(path)
}

// 查看拜访详情
const viewDetail = (id: number) => {
  router.push(`/visit/detail/${id}`)
}

// 处理搜索
const handleSearch = () => {
  // 这里应该调用搜索接口，现在只是模拟
  ElMessage.success('搜索成功')
}

// 重置筛选条件
const resetFilter = () => {
  filterForm.value = {
    customer: '',
    visitor: '',
    visitTime: []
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
.visit-list {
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
  .visit-list {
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
  
  .el-input, .el-select, .el-date-picker {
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