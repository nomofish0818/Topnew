<template>
    <div>
        <router-view></router-view>

        <div class="container-footer">
            <van-tabbar router  fixed placeholder>
                <van-tabbar-item name="news" to="/newsHome" icon="notes-o">新闻</van-tabbar-item>
                <van-tabbar-item name="weather"  to="/weatherHome"  icon="fire-o">天气</van-tabbar-item>
                <van-tabbar-item name="info" icon="contact-o">个人中心</van-tabbar-item>
            </van-tabbar>
        </div>

    </div>

</template>

<script setup>
import { ref } from 'vue'
// let active=ref('news')
</script>

<style>
/******************** css reset ********************/
html,
body,
div,
header,
nav,
h1,
h2,
h3,
h4,
h5,
h6,
ul,
li {
    margin: 0;
    padding: 0;
    font-family: "微软雅黑";
}

ul {
    list-style: none;
}

a {
    text-decoration: none;
}
</style>