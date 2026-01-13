<template>
  <div>
    <h1>学生信息</h1>
    <p>姓名：{{name}}</p>
    <p>年龄：{{age}}</p>
    <p>性别：{{gender}}</p>
    <button @click="showinfo">点击输出学生信息</button>
    <button @click="showinfo1">点击输出hello信息</button>
  </div>
</template>

<script>

export default {
name: 'Student',
data(){
    return{
       name:'张三',
       age:20,
       gender:'男'
    }
},
methods:{
    showinfo(){
        console.log(this.name,this.age,this.gender);
    },
showinfo1(){
    console.log(this.hello());
}
  }
}
</script>

<style>

</style>