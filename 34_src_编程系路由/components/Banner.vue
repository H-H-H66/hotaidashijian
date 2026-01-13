<template>
  <div>
    <h1>我是路由组件</h1>
    <button @click="forword">前进</button>
    <button @click="back">后退</button>
  </div>
</template>

<script>
export default {
name: 'Banner',
methods: {
  forword() {
    this.$router.forward()
},
  back() {
    this.$router.back()
  }
}
}
</script>

<style>

</style>