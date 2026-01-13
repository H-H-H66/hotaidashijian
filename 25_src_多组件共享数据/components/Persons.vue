<template>
  <div>
    <h1>人员列表</h1>
    <input type="text" v-model="name">
    <button @click="addperson">添加人员</button>
    <ul>
        <li v-for="p in personlist" :key="p.id">{{p.name}}</li>
    </ul>
  </div>
</template>

<script>
import { nanoid } from 'nanoid';
export default {
data(){
    return{
        name:"",
    }
},
methods:{
    addperson(){
         const obj={id:nanoid(),name:this.name}
         this.$store.commit('ADDPERSON',obj)
         this.name=""
    }
},
computed:{
    personlist(){
        return this.$store.state.personslist
    }
},
mounted(){
    console.log(this)
}
}
</script>

<style>

</style>