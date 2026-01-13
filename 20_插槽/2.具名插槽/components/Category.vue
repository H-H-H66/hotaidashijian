<template>
  <div class="demo">
    <h2>{{title}}分类</h2>
    <slot name="demo1"></slot>
    <slot name="foot"></slot>
  </div>
</template>

<script>
export default {
props:["title","feilei"],
data(){
    return{}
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