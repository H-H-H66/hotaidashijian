<template>
  <div>
    <h1>学生信息</h1>
    <p>姓名：{{name}}</p>
    <p>年龄：{{age}}</p>
    <p>性别：{{sex}}</p>
    <button @click="changeapp">把学生名字给App组件</button>
  </div>
</template>

<script>
export default {
name: 'Student',
data() {
  return {
    name:"hhh",
    age:18,
    sex:"男"
  }
},
methods: {
  changeapp() {
    this.$emit("atguigu", this.name)
  }
}
}
</script>

<style>

</style>