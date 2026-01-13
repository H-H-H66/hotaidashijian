<template>
  <div>
    <h1>学生信息</h1>
    <p>姓名：{{name}}</p>
    <p>年龄：{{age+9}}</p>
    <p>性别：{{gender}}</p>
  </div>
</template>

<script>
export default {
name: 'Student',
// props:["name","age","gender"],
// props:{name:String,age:Number,gender:String},
props:{
  name:{
    type:String,
    required:true
  },
  age:{
    type:Number,
    default:18
  },
  gender:{
    type:String,
    default:"男"  
  
  }
},
data(){
    return{
       
    }
},

}

</script>

<style>

</style>