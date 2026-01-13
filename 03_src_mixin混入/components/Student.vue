<template>
  <div>
    <h1>学生信息</h1>
    <p>姓名：{{name}}</p>
    <p>年龄：{{age}}</p>
    <p>性别：{{gender}}</p>
    <button @click="showinfo">点击输出全部信息</button>
  </div>
</template>

<script>
import mixin from '../mixin'
export default {
name: 'Student',
data(){
    return{
       name:'张三',
       age:20,
       gender:'男'
    }
},
mixins: [mixin],
}
</script>

<style>

</style>