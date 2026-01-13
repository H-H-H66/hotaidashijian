<template>
  <div >
    <h1 v-text="name" ref="title"></h1>
    <button @click="show">点击输出ref</button>
    <Student ref="title2"></Student>
  </div>
</template>

<script>
import Student from './components/Student.vue'
export default {
    data(){
        return{
            name:"学生管理系统"
        }
    },
    
components:{
    Student
},
methods:{
   show(){
    console.log(this.$refs.title)
    console.log(this.$refs.title2)
   }
}
}
</script>

<style>

</style>