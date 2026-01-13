<template>
  <div class="demo">
    <h2>{{title}}分类</h2>
    <slot  :foods="foods"></slot>
    <slot  :games="games"></slot>
    <slot  :moves="move"></slot>
  </div>
</template>

<script>
export default {
props:["title"],
data(){
    return{
    foods:["苹果","香蕉","橘子","草莓"],
    games:["暗黑破壞神3","刺客信条","星际争霸2"],
    move:["飞行棋","五子棋","象棋","围棋"]
    }
}
}
</script>

<style>
.demo{
    width:200px;
    height:250px;
    background-color: skyblue;
}
h2{
    background-color: yellow;
    text-align: center;
    font-size: 30px;
}
</style>