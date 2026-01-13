<template>
  <div>
    <h1>学生信息</h1>
    <p>姓名：{{name}}</p>
    <p>年龄：{{age}}</p>
    <p>性别：{{sex}}</p>
    <button @click="changeschool">把学生名字给School组件</button>
    <button @click="changeName">点我解绑changeNmae事件</button>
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
  changeschool() {
   this.$bus.$emit("changeName", this.name)
   this.$emit("changeName", this.name)
  },
  changeName(){
    this.$off("changeName")
  }
}
}
</script>

<style>

</style>