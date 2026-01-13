<template>
  <div>
      <h2>我是Home的内容</h2>
  </div>
</template>

<script>
export default {
name: 'Home',
// mounted(){
//   console.log("Home页面加载完成")
// },
// beforeDestroy(){
//   console.log("Home页面即将销毁")
// }
mounted(){
  window.homeRoute=this.$route
  window.homeRouter=this.$router
}
}
</script>

<style>

</style>