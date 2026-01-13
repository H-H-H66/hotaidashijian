<template>
  <div>
    <h1>{{name}}</h1>
    <School></School>
    <Student ref="studentname"></Student>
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
mounted(){
this.$refs.studentname.$on("changeName",(newName)=>{
    console.log("学生组件的新名字是"+newName)
})
}

}
</script>

<style>

</style>