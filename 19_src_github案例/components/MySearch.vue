<template>
    <section class="jumbotron">
      <h3 class="jumbotron-heading">Search Github Users</h3>
      <div>
        <input type="text" placeholder="enter the name you search" v-model="keyword"/>&nbsp;
        <button @click="dataSearch">Search</button>
      </div>
    </section>
</template>

<script>
import pubsub from 'pubsub-js'
import axios from 'axios'
export default {
name: 'Search',
data(){
  return {
    keyword: ''
  }
},
methods: {
//   dataSearch() {
//     this.$bus.$emit("searchdata", {first:false,content:true,message:"",users:[]})
// axios.get(`https://api.github.com/search/users?q=${this.keyword}`).then(
//   response => {
//     this.$bus.$emit("searchdata", {content:false,message:"",users:response.data.items})
//   },
//   error => {
//     console.log(error)
//     this.$bus.$emit("searchdata", {content:false,message:"Error: "+error,users:[]})
//   }
// )
//   }
  dataSearch() {
    pubsub.publish("searchdata", {first:false,content:true,message:"",users:[]})
    axios.get(`https://api.github.com/search/users?q=${this.keyword}`).then(
      response => {
        pubsub.publish("searchdata", {content:false,message:"",users:response.data.items})
      },
      error => {
        console.log(error)
        pubsub.publish("searchdata", {content:false,message:"Error: "+error,users:[]})
      }
    )
  }
},

}


</script>

<style>

</style>