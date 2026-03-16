<template>
    <!-- 新闻首页主容器 -->
    <div class="container">
        <!-- 顶部导航栏 -->
        <div class="container-top">
            <!-- 使用 Vant 的 NavBar 组件创建固定顶部导航 -->
            <van-nav-bar fixed title="新闻资讯" left-text="返回" left-arrow @click-left="onClickLeft" placeholder />
        </div>
        <!-- 菜单栏区域 -->
        <div class="container-menus">
            <van-tabs :active="activeName" @click-tab="onClickTab">
                <van-tab title="头条热榜新闻" name="topNews"></van-tab>
                <van-tab title="分类新闻"  name="classificationNews"></van-tab>
            </van-tabs>
        </div>
        <!-- 主体内容区域 -->
        <div class="container-main">
            <router-view></router-view>
        </div>
    </div>
</template>

<script setup>
// 导入 Vue 的 ref 函数用于创建响应式变量
import { ref } from 'vue'
import { useRouter  } from 'vue-router';
let router=useRouter()
/**
 * 处理导航栏左侧返回按钮点击事件
 * 调用浏览器历史记录的 back 方法返回上一页
 */
let onClickLeft = () => {
    history.back();
};

let activeName = ref('topNews')

let onClickTab=({ title })=>{
    if(title=='分类新闻'){
        router.push('/newsHome/classificationNews')
    }else if(title=='头条热榜新闻'){
        router.push('/newsHome/topNews')
    }
}
</script>

<style scoped>
/* 主容器样式 */
.container {
    width: 100%;
    height: 100%;
}

/* 顶部导航栏容器样式 */
.container .container-top {
    height: 50px;
    /* background-color: red; */
}

/* 菜单栏容器样式 */
.container .container-menus {
    height: 80px;
    width: 100%;
    top: 46px;
    position: fixed;
}

.container .container-main {
    height: 100%;
    width: 100%;
    padding-top: 80px;
    /* background-color: blue; */
}
</style>