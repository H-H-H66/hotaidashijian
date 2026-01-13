<template>
  <div>
    <h1>当前求和为:{{ count }}</h1>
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
        count:0,
        sum:1
    }
    },
    methods:{
        addCount(){
            this.count+=this.sum;
        },
        unaddCount(){
            this.count-=this.sum;
        },
        jishujia(){
            if(this.count%2!=0){
                this.count+=this.sum;
            }
        },
        dedejia(){
            setTimeout(() => {
                this.count+=this.sum;
            }, 1000);
        
            
        }
    }

}
</script>

<style>

</style>