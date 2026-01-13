<template>
  <div>
    <h1>{{name}}</h1>
    <h2 v-show="schoolName">学校名称:{{schoolName}}</h2>
    <School :changename="changename"></School>
    <Student @atguigu="changeStudent"></Student>
  </div>
</template>

<script>
import School from "./components/School.vue";
import Student from "./components/Student.vue";
export default {
    name: "App",
    data(){
        return{
            schoolName:"",
            name:"我是APP组件"
        }
    },
components:{
    School,
    Student
},
methods:{
    changename(name){
        this.schoolName=name
    },
    changeStudent(){
        console.log("我是App组件的changeStudent方法")
    }
}
}
</script>

<style>

</style>