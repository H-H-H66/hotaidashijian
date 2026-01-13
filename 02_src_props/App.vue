<template>
  <div >
    <h1 v-text="name"></h1>
   <school></school>
    <Student  name="张三" :age="20" gender="男"></Student>
  </div>
</template>

<script>
import Student from './components/Student.vue'
import School from './components/School.vue';
export default {
    data(){
        return{
            name:"学生管理系统",
            studentinfo:{
              name:"张三",
              age:20,
              gender:"男"
            }
        }
    },
    
components:{
Student,
School
},

}
</script>

<style>

</style>