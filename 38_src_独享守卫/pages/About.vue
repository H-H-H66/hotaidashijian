<template>
  <div>
  <h2>我是About的内容</h2>
  </div>
</template>

<script>
export default {
naame: 'About',
// mounted(){
//   console.log("About页面加载完成")
// },
// beforeDestroy(){
//   console.log("About页面即将销毁")
// }
mounted(){
  window.aboutRoute=this.$route
  window.aboutRouter=this.$router
}
}
</script>

<style>

</style>