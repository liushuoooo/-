<template>
  <el-row :gutter="40" class="panel-group">
    <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
      <div class="card-panel" @click="handleSetLineChartData('newVisitis')">
        <div class="card-panel-icon-wrapper icon-people">
          <svg-icon name="monitor" class-name="card-panel-icon" />
        </div>
        <div class="card-panel-description">
          <el-statistic :value="state.onlineNum.count1" title="申报待提交项目" />
        </div>
      </div>
    </el-col>
    <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
      <div class="card-panel" @click="handleSetLineChartData('messages')">
        <div class="card-panel-icon-wrapper icon-message">
          <svg-icon name="checkbox" class-name="card-panel-icon" />
        </div>
        <div class="card-panel-description">
          <el-statistic :value="state.onlineNum.count2" title="待签订任务书项目"> </el-statistic>
        </div>
      </div>
    </el-col>
    <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
      <div class="card-panel" @click="handleSetLineChartData('purchases')">
        <div class="card-panel-icon-wrapper icon-money">
          <svg-icon name="list" class-name="card-panel-icon" />
        </div>
        <div class="card-panel-description">
          <el-statistic :value="0" title="待验收申请项目"> </el-statistic>
        </div>
      </div>
    </el-col>
    <el-col :xs="12" :sm="12" :lg="6" class="card-panel-col">
      <div class="card-panel" @click="handleSetLineChartData('shoppings')">
        <div class="card-panel-icon-wrapper icon-shopping">
          <svg-icon name="skill" class-name="card-panel-icon" />
        </div>
        <div class="card-panel-description">
          <el-statistic :value="state.order" title="待验收项目"> </el-statistic>
        </div>
      </div>
    </el-col>
  </el-row>
</template>

<script setup>
import useUserStore from '@/store/modules/user'
import { getProjectCountApi } from '@/api/system/user'
const emit = defineEmits(['handleSetLineChartData'])
const userStore = useUserStore()
const state = reactive({
  chatNum: 1390,
  onlineNum: {},
  amount: 99998,
  order: 0
})
function handleSetLineChartData(type) {
  emit('handleSetLineChartData', type)
}
onMounted(() => {
  if(userStore.userInfo.userType == '2' || userStore.userInfo.userType == '4'){
    getProjectCountApi().then((res) => {
      res.code == 200 && (state.onlineNum = res.data)
    })
  }
})
</script>

<style lang="scss" scoped>
.panel-group {
  margin-top: 18px;

  .card-panel-col {
    margin-bottom: 32px;
  }

  .card-panel {
    height: 90px;
    cursor: pointer;
    font-size: 12px;
    position: relative;
    overflow: hidden;
    color: #666;
    // background: var(--base-bg-main);
    box-shadow: 4px 4px 40px rgba(0, 0, 0, 0.05);
    border-color: rgba(0, 0, 0, 0.05);
    display: flex;
    justify-content: space-between;
    align-items: center;

    &:hover {
      .card-panel-icon-wrapper {
        color: #fff;
      }

      .icon-people {
        background: #40c9c6;
      }

      .icon-message {
        background: #36a3f7;
      }

      .icon-money {
        background: #f4516c;
      }

      .icon-shopping {
        background: #34bfa3;
      }
    }

    .icon-people {
      color: #40c9c6;
    }

    .icon-message {
      color: #36a3f7;
    }

    .icon-money {
      color: #f4516c;
    }

    .icon-shopping {
      color: #34bfa3;
    }

    .card-panel-icon-wrapper {
      // float: left;
      margin: 0px 0 0 14px;
      padding: 16px;
      transition: all 0.38s ease-out;
      border-radius: 6px;
    }

    .card-panel-icon {
      float: left;
      font-size: 28px;
    }

    .card-panel-description {
      // float: right;
      font-weight: bold;
      margin-right: 20px;
      margin-left: 0px;

      .card-panel-text {
        line-height: 18px;
        color: var(--base-color-white);
        font-size: 16px;
        margin-bottom: 12px;
      }

      .card-panel-num {
        font-size: 20px;
        color: var(--base-color-white);
      }
    }
  }
}

@media (max-width: 550px) {
  .card-panel-description {
    display: none;
  }

  .card-panel-icon-wrapper {
    float: none !important;
    width: 100%;
    height: 100%;
    margin: 0 !important;

    .svg-icon {
      display: block;
      margin: 14px auto !important;
      float: none !important;
    }
  }
}
</style>
