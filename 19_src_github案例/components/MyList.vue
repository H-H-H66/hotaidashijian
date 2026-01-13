<template>
     <div class="row" >
      <div class="card" v-for="user in info.users" :key="user.login">
        <a :href="user.html_url" target="_blank">
          <img :src="user.avatar_url" style='width: 100px'/>
        </a>
        <p class="card-text">{{user.login}}</p>
      </div>
      <h1 v-show="info.first">欢迎来到github用户列表</h1>
      <h1 v-show="info.content">加载中......</h1>
      <h1 v-show="info.message">{{info.message}}</h1>
    </div>
</template>

<script>
import pubsub from 'pubsub-js'
export default {
name: 'List',
data() {
  return {
    info:{
      first:true,
      content:false,
      message:"",
       users:[]
    }
   
  }
},
mounted(){
  // this.$bus.$on("searchdata", (data) => {
  //  this.info={...this.info,...data}
  // })
  this.pubId=pubsub.subscribe("searchdata",(_,data)=>{
    this.info={...this.info,...data}
  })
},
beforeDestroy(){
  pubsub.unsubscribe("pubId")
}
}
</script>

<style>
.album {
  min-height: 50rem; /* Can be removed; just added for demo purposes */
  padding-top: 3rem;
  padding-bottom: 3rem;
  background-color: #f7f7f7;
}

.card {
  float: left;
  width: 33.333%;
  padding: .75rem;
  margin-bottom: 2rem;
  border: 1px solid #efefef;
  text-align: center;
}

.card > img {
  margin-bottom: .75rem;
  border-radius: 100px;
}

.card-text {
  font-size: 85%;
}

</style>