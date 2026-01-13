<template>


<div class="content">
  <Category title="美食">
    <template scope="atguigu">
<ul>
        <li v-for="item in atguigu.foods" :key="item">{{item}}</li>
    </ul>
    </template>
     
  </Category>
  <Category title="游戏" >
    <template scope="atguigu1">
    <ol >
        <li v-for="item in atguigu1.games" :key="item">{{item}}</li>
    </ol> 
    </template>
    
  </Category>
  <Category title="电影" >
    <template scope="atguigu2">
      <ul>
        <h4 v-for="item in atguigu2.moves" :key="item">{{item}}</h4>
    </ul>
    </template>
  
  </Category>
</div>
</template>

<script>
import Category from './components/Category.vue';
export default {
name: "App",
data(){
  return{
   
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