<template>


<div class="content">
  <Category title="美食">
    
   <img src="./assets/logo.png" alt="">
  </Category>
  <Category title="游戏">
    <ul>
        <li v-for="item in games" :key="item">{{item}}</li>
    </ul>
  </Category>
  <Category title="电影">
     <img src="./assets/logo.png" alt="">
  </Category>
</div>
</template>

<script>
import Category from '../components/Category.vue';
export default {
name: "App",
data(){
  return{
    foods:["苹果","香蕉","橘子","草莓"],
    games:["暗黑破壞神3","刺客信条","星际争霸2"],
    move:["飞行棋","五子棋","象棋","围棋","象棋"]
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
</style>