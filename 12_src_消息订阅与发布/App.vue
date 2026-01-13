<template>
  <div>
    <h1>{{name}}</h1>
    <School></School>
    <Student></Student>
  </div>
</template>

<script>
import School from "./components/School.vue";
import Student from "./components/Student.vue";
export default {
    name: "App",
    data(){
        return{
          
            name:"我是APP组件"
        }
    },
components:{
    School,
    Student
},



}
</script>

<style>

</style>