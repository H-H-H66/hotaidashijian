<template>
  <div>
    <h1>学校信息</h1>
    <h2>学校名称:{{name}}</h2>
    <h2>学校地址:{{adress}}</h2>
    <button @click="changename">点我把学校名给student组件</button>
  </div>
</template>

<script>
import  pubsub from 'pubsub-js';
export default {
name: 'School',

data() {
  return {
    studentname:"",
    name:"盘是小学",
    adress:"北京市海淀区"
  }
},
methods:{
  changename(){
  pubsub.publish('changeName',this.name);
  }
}
}
</script>

<style>

</style>