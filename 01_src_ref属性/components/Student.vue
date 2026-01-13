<template>
  <div>
    <h1>学生信息</h1>
    <p>姓名：{{name}}</p>
    <p>年龄：{{age}}</p>
    <p>性别：{{gender}}</p>
  </div>
</template>

<script>
export default {
name: 'Student',
data(){
    return{
        name: '张三',
        age: 20,
        gender: '男'
    }
}
}
</script>

<style>

</style>