<template>
  <div>
    <h1>人员列表</h1>
    <input type="text" v-model="name">
    <button @click="addperson">添加人员</button>
    <button @click="addpersonwang">添加一个姓王的人</button>
   <button @click="addpersonserve">随便添加一个人</button>
    <h2>第一个人的名字是:{{firstnames}}</h2>
    <h4>当前的和为:{{count}}</h4>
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
         this.$store.commit('PersonsAbout/ADDPERSON',obj)
         this.name=""
    },
    addpersonwang(){
        const obj2={id:nanoid(),name:this.name}
        this.$store.dispatch("PersonsAbout/addwang",obj2)
        this.name=""
    },  
    addpersonserve(){
        this.$store.dispatch("PersonsAbout/addpersonserver")
    }
},
computed:{
    personlist(){
        return this.$store.state.PersonsAbout.personslist
    },
    firstnames(){
       return this.$store.getters['PersonsAbout/firstname']   
     },
     count(){
       return this.$store.state.CountAbout.count

     }
},
mounted(){
    console.log(this)
}

}
</script>

<style>

</style>