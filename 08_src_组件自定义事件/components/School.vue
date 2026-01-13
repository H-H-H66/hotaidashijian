<template>
  <div>
    <h1>学校信息</h1>
    <h2>学校名称:{{name}}</h2>
    <h2>学校地址:{{adress}}</h2>
    <button @click="change">把学校名称给App组件</button>
  </div>
</template>

<script>
export default {
name: 'School',
props:["changename"],
data() {
  return {
    name:"盘是小学",
    adress:"北京市海淀区"
  }
},
methods: {
    change(){
        this.changename(this.name);
    }
}
}
</script>

<style>

</style>