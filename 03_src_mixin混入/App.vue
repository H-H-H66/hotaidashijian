<template>
  <div >
    <h1 v-text="name"></h1>
   <school></school>
    <Student></Student>
  </div>
</template>

<script>
import Student from './components/Student.vue'
import School from './components/School.vue';
export default {
    data(){
        return{
            name:"学生管理系统"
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