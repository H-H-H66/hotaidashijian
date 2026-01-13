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
// mounted(){
//   window.aboutRoute=this.$route
//   window.aboutRouter=this.$router
// }

beforeRouteEnter(to,from,next){
  if(to.meta.isAuth){
    if(localStorage.getItem('name')==="atguigu"){
      next()
    }else{
      alert("请先登录")
    }
  }
},
beforeRouteLeave(to,from,next){
console.log(to,from,next)
next()
}
}
</script>

<style>

</style>