<template>
  <div>
    <h1>学校名称:{{name}}</h1>
    <h1>学校地址:{{address}}</h1>
    <button @click="showinfo">点击输出全部信息</button>
  </div>
</template>

<script>
import mixin from '../mixin'
export default {
name:'school',
data(){
    return{
        name:"磐石小学",
        address:"北京市海淀区北四环中路10号"
    }
},
mixins: [mixin]
}
</script>

<style>

</style>