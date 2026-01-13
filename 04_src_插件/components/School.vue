<template>
  <div>
    <h1>学校名称:{{name}}</h1>
    <h1>学校地址:{{address | myslice}}</h1>
    <input type="text" v-focus="name"><br>
    <button @click="showinfo">点击输出学校信息</button>
    <button @click="number++">点击number++</button>
  </div>
</template>

<script>

export default {
name:'school',
data(){
    return{
      number:0,
        name:"磐石小学",
        address:"北京市海淀区北四环中路10号"
    }
},
methods:{
    showinfo(){
        console.log(this.name,this.address);
    }
  }
}
</script>

<style>

</style>