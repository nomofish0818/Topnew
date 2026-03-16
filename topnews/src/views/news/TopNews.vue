<template>
  <div class="container">
    <div class="lunbo">
      <van-swipe class="my-swipe" :autoplay="3000" indicator-color="white">
        <van-swipe-item v-for="item in images" :key="item">
          <img :src="item" alt="">
        </van-swipe-item>
      </van-swipe>
    </div>
    <div class="news">
      <van-list finished-text="没有更多了"   @load="onLoad">
        <div class="news-item">
          <div class="news-item-img">
            <img src="https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg" alt="">
          </div>
          <div class="news-item-content">
            <p style="font-size:18px">这是一个p标签这是一个p标签这是一个p标签这是一个p标签这是一个p标签这是一个p标签</p>
            <p style="text-align: right;">日期日期日期日期日期日</p>
          </div>
        </div>
      </van-list>


    </div>
  </div>
</template>

<script setup>
import { getHotNews } from "@/api/newsApi";
import { onMounted,ref } from "vue";
const images =ref([
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg',
]) ;
let newsList=ref([])
let params={
  key:"38dc3730042905cc7b9676a8d7f65e5f",
  num:10,
  page:1
}
const onLoad =()=>{
  page++
  listNews()
}
let listNews=()=>{
  getHotNews(params).then(res=>{
    console.log(res)
    // newsList.value.push(res....)
  })
}


onMounted(()=>{
  listNews()
})

</script>

<style scoped>
.container {
  width: 100%;
  height: 100%;
}

.lunbo {
  width: 100%;
  height: 200px;
  /* background: #000; */
  
}


.van-swipe-item img {
  width: 100%;
  height: 200px;
}

.container .news {
  width: 100%;
  height: 100%;
}

.container .news .news-item {
  width: 100%;
  height: 180px;
  margin-top: 5px;
  /* background: red; */
  display: flex;
}
.news-item-img{
  background: red; 
  width: 40%;
  /* height: 100%; */
}
.news-item-img img{
  width: 100%;
  height: 100%;
}
.news-item-content{
  width: 60%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
</style>