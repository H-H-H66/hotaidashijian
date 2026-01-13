<template>
  <div>
    <h1>当前求和为:{{$store.state.count}}</h1>
    <select v-model="sum">
        <option :value="1">1</option>
        <option :value="2">2</option>
        <option :value="3">3</option>
    </select>
    <button @click="addCount">加1</button>
    <button @click="unaddCount">减1</button>
     <button @click="jishujia">当前为奇数再加</button>
    <button @click="dedejia">等等再加</button>
  </div>
</template>

<script>
export default {
data(){
    return{
       sum:1
    }
    },
    methods:{
        addCount(){
        //  this.$store.dispatch("jia",this.sum)
        this.$store.commit("JIA",this.sum)
        },
        unaddCount(){
            // this.$store.dispatch("jian",this.sum)
             this.$store.commit("JIAN",this.sum)
        },
        jishujia(){
            this.$store.dispatch("jishu",this.sum)
        },
        dedejia(){
            
        this.$store.dispatch("addwait",this.sum)
            
        }
    },
    // mounted(){
    //     console.log(this.$store)
    // }

}
</script>

<style>

</style>