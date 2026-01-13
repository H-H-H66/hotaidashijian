<template>
  <div>
    <h1>学校信息</h1>
    <h2>学校名称:{{name}}</h2>
    <h2>学校地址:{{adress}}</h2>
    <h2>学生的名字:{{studentname}}</h2>
    
  </div>
</template>

<script>
export default {
name: 'School',
props:["changename"],
data() {
  return {
    studentname:"",
    name:"盘是小学",
    adress:"北京市海淀区"
  }
},
mounted(){
  this.$bus.$on("changeName",(name)=>{
    this.studentname=name
  })
},
beforeDestroy(){
  this.$bus.$off("changeName")
}
}
</script>

<style>

</style>