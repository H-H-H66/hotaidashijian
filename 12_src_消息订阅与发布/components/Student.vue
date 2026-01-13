<template>
  <div>
    <h1>学生信息</h1>
    <h1>学校名字:{{schoolName}}</h1>
    <p>姓名：{{name}}</p>
    <p>年龄：{{age}}</p>
    <p>性别：{{sex}}</p>
  </div>
</template>

<script>
import pubsub from 'pubsub-js'
export default {
name: 'Student',
data() {
  return {
    schoolName:"",
    name:"hhh",
    age:18,
    sex:"男"
  }
},
mounted(){
 this.pubId= pubsub.subscribe("changeName",(msg,name)=>{
    console.log(msg,name);
    this.schoolName = name;
  })
},
beforeDestroy(){
  pubsub.unsubscribe("pubId");
}
}

</script>

<style>

</style>