<template>
  <div>
    <h1>当前求和为:{{count}}</h1>
    <h2>当前和放大10倍为:{{bigsum}}</h2>
    <h3>我在{{school}}上学,专业是{{subject}}</h3>
    <h4>当前人数为:{{personslist.length}}</h4>
    <select v-model="sum">
        <option :value="1">1</option>
        <option :value="2">2</option>
        <option :value="3">3</option>
    </select>
    <button @click="addCount(sum)">加1</button>
    <button @click="unaddCount(sum)">减1</button>
     <button @click="jishujia(sum)">当前为奇数再加</button>
    <button @click="dedejia(sum)">等等再加</button>
  </div>
</template>

<script>
import {mapState,mapGetters,mapMutations,mapActions} from 'vuex'
export default {
data(){
    return{
       sum:1
    }
    },
    computed:{
        // count(){
        //     return this.$store.state.count
        // },
        // bigsum(){
        //     return this.$store.getters.bigsum
        // },
        // school(){
        //     return this.$store.state.school
        // },
        // subject(){
        //     return this.$store.state.subject
        // }

        // ...mapState({count:"count",school:"school",subject:"subject",bigsum:"bigsum"})
        ...mapState("CountAbout",["count","school","subject"]),
        // ...mapGetters(["bigsum"])
        ...mapGetters("CountAbout",{bigsum:"bigsum"}),

        // ...mapState("PersonsAbout",{people:"personslist"})
        ...mapState("PersonsAbout",["personslist"]),
    
      },

    methods:{
        // addCount(){
        //  this.$store.dispatch("jia",this.sum)
         // this.$store.commit("JIA",this.sum)
        // },
        // unaddCount(){
        //     // this.$store.dispatch("jian",this.sum)
        //      this.$store.commit("JIAN",this.sum)
        // },
        // jishujia(){
        //     this.$store.dispatch("jishu",this.sum)
        // },
        // dedejia(){
            
        // this.$store.dispatch("addwait",this.sum)
            
        // }

         ...mapMutations("CountAbout",{addCount:"JIA"}),
        //  ...mapMutations(["JIA"])

        ...mapMutations("CountAbout",{unaddCount:"JIAN"}),
        //  ...mapMutations(["JIAN"])

        ...mapActions("CountAbout",{jishujia:"jishu"}),
        //  ...mapActions(["jishu"])

        ...mapActions("CountAbout",{dedejia:"addwait"})
        //  ...mapActions(["addwait"])
    },

}
</script>

<style>

</style>