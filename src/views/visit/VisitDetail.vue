<template>
  <div class="visit-detail">
    <div class="page-header">
      <h2 class="page-title">拜访详情</h2>
      <el-button type="primary" @click="navigateTo('/visit/list')">
        <el-icon><ArrowLeft /></el-icon>
        <span>返回列表</span>
      </el-button>
    </div>
    
    <!-- 拜访基本信息 -->
    <div class="info-section">
      <h3 class="section-title">基本信息</h3>
      <el-form :model="visitInfo" label-width="120px" class="info-form">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="客户名称">
              <el-input v-model="visitInfo.customer" disabled />
            </el-form-item>
            <el-form-item label="拜访时间">
              <el-input v-model="visitInfo.visitTime" disabled />
            </el-form-item>
            <el-form-item label="拜访人">
              <el-input v-model="visitInfo.visitor" disabled />
            </el-form-item>
            <el-form-item label="打卡位置">
              <el-input v-model="visitInfo.location" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="拜访内容">
              <el-input v-model="visitInfo.content" type="textarea" rows="3" disabled />
            </el-form-item>
            <el-form-item label="客户需求">
              <el-input v-model="visitInfo.needs" type="textarea" rows="3" disabled />
            </el-form-item>
            <el-form-item label="状态">
              <el-tag :type="visitInfo.status === '已完成' ? 'success' : 'warning'">{{ visitInfo.status }}</el-tag>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    
    <!-- 拜访照片 -->
    <div class="photos-section">
      <h3 class="section-title">拜访照片</h3>
      <div class="photos-container">
        <el-image
          v-for="(photo, index) in visitPhotos"
          :key="index"
          :src="photo"
          fit="cover"
          class="visit-photo"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ArrowLeft } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

// 拜访信息
const visitInfo = ref({
  id: 1,
  customer: '新疆石油公司',
  visitTime: '2026-03-01 10:00',
  visitor: '张三',
  location: '新疆乌鲁木齐市新市区北京南路',
  content: '初次拜访，了解客户需求，介绍公司产品和服务，讨论合作可能性',
  needs: '客户需要非油产品A和B，希望能够提供优惠价格和定期配送服务',
  status: '已完成'
})

// 拜访照片
const visitPhotos = ref([
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=business%20meeting%20in%20office&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=product%20demonstration%20to%20customer&image_size=square',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=business%20discussion%20with%20clients&image_size=square'
])

// 导航到指定页面
const navigateTo = (path: string) => {
  router.push(path)
}

// 页面加载时获取拜访信息
onMounted(() => {
  const id = route.params.id
  // 这里应该根据ID获取拜访信息，现在只是模拟
  console.log('获取拜访ID:', id)
})
</script>

<style scoped>
.visit-detail {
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

.photos-section {
  margin-bottom: 20px;
}

.photos-container {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.visit-photo {
  width: 200px;
  height: 150px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .visit-detail {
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
  
  .photos-container {
    justify-content: center;
  }
  
  .visit-photo {
    width: 150px;
    height: 120px;
  }
}
</style>