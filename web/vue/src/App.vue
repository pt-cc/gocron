<template>
  <el-container>
    <el-header height="60px">
      <app-nav-menu></app-nav-menu>
    </el-header>
    <el-main >
      <div id="main-container" v-cloak>
        <router-view/>
      </div>
    </el-main>
    <el-footer height="36px">
      <app-footer></app-footer>
    </el-footer>
  </el-container>
</template>

<script>
import installService from './api/install'
import appNavMenu from './components/common/navMenu.vue'
import appFooter from './components/common/footer.vue'

export default {
  name: 'App',
  data () {
    return {}
  },
  created () {
    installService.status((data) => {
      if (!data) {
        this.$router.push('/install')
      }
    })
  },
  components: {
    appNavMenu,
    appFooter
  }
}
</script>
<style>
  [v-cloak] {
    display: none !important;
  }
  body {
    margin: 0;
    background: #eef1f6;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      "Helvetica Neue", Arial, "PingFang SC", "Hiragino Sans GB",
      "Microsoft YaHei", sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .el-header {
    padding: 0;
    margin: 0;
  }
  .el-container {
    padding: 0;
    margin: 0;
    width: 100%;
  }
  .el-main {
    padding: 0;
    margin: 0;
  }

  /* 内容区: 侧边栏 + 白色卡片主体 */
  #main-container .el-main {
    height: calc(100vh - 148px);
    overflow: auto;
    margin: 16px 16px 0 16px;
    padding: 20px;
    background: #fff;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(31, 45, 61, 0.05);
  }
  #main-container .el-aside {
    padding: 16px 0 0 16px;
  }
  #main-container .el-aside .el-menu {
    border: none;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 2px 10px rgba(31, 45, 61, 0.05);
  }
  #main-container .el-aside .el-menu-item {
    height: 46px;
    line-height: 46px;
    font-size: 14px;
    color: #55617a;
  }
  #main-container .el-aside .el-menu-item i {
    color: #8a94a6;
  }
  #main-container .el-aside .el-menu-item:hover {
    background: #f2f6fc;
    color: #223a6b;
  }
  #main-container .el-aside .el-menu-item.is-active {
    position: relative;
    background: #edf3fd;
    color: #2563c9;
    font-weight: 500;
  }
  #main-container .el-aside .el-menu-item.is-active i {
    color: #2563c9;
  }
  #main-container .el-aside .el-menu-item.is-active::before {
    content: '';
    position: absolute;
    left: 0;
    top: 8px;
    bottom: 8px;
    width: 3px;
    border-radius: 0 3px 3px 0;
    background: linear-gradient(180deg, #1a2980, #26d0ce);
  }

  /* 表格 */
  .el-table th {
    background: #f7f9fc !important;
    color: #55617a;
    font-weight: 600;
  }
  .el-table {
    color: #3d4a5f;
  }
  .el-table--border,
  .el-table--border td,
  .el-table--border th {
    border-color: #ebeef5;
  }

  /* 控件 */
  .el-button {
    border-radius: 6px;
  }
  .el-input__inner,
  .el-textarea__inner {
    border-radius: 6px;
  }
  .el-pagination {
    margin: 14px 0;
  }
  .el-dialog {
    border-radius: 10px;
  }

  .el-footer {
    padding: 0;
  }
</style>
