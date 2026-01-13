<template>


<div class="content">
  <Category title="美食">
    
   <img slot="demo1" src="./assets/logo.png" alt="">
   <template v-slot:foot> 
    <a href="http://www.baidu.com">去百度</a>
   <a href="http://www.baidu.com">去百度</a>
   <a href="http://www.baidu.com">去百度</a>
   </template>
   
  </Category>
  <Category title="游戏">
    <ul slot="demo1">
        <li v-for="item in games" :key="item">{{item}}</li>
    </ul>
    <div slot="foot">
    <a href="http://www.baidu.com">单机游戏</a>
   <a href="http://www.baidu.com">网络游戏</a>
    </div>
  </Category>
  <Category title="电影">
     <img slot="demo1" src="./assets/logo.png" alt="">
     <div slot="foot" class="move">
    <a href="http://www.baidu.com">经典</a>
   <a href="http://www.baidu.com">热门</a>
   <a href="http://www.baidu.com">推荐</a>
     </div>
  </Category>
</div>
</template>

<script>
import Category from './components/Category.vue';
export default {
name: "App",
data(){
  return{
    foods:["苹果","香蕉","橘子","草莓"],
    games:["暗黑破壞神3","刺客信条","星际争霸2"],
    move:["飞行棋","五子棋","象棋","围棋"]
  }
},
components:{
  Category
}
}
</script>

<style>
.content{
  display: flex;
  justify-content: space-around;
  align-items: center;
}
img{
  display: block;
  width: 100px;
  margin-top:50px;
  margin-left:40px;
}
a{
  margin-left:15px;
}
.move a{
  margin-left:25px;
} 
</style>