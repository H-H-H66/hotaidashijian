<template>
  <div>
    <ul>
      <li v-for="m in messagelist" :key="m.id">
        <!-- <router-link :to="`/home/message/detail?id=${m.id}&title=${m.title}`">{{m.title}}</router-link>&nbsp;&nbsp; -->
       
       
        <!-- <router-link :to="`/home/message/detail/${m.id}/${m.title}`">{{m.title}}</router-link>&nbsp;&nbsp; -->
      <router-link 
      :to="{
        //path:'/home/message/detail',
        name:'xiangqing',
        query:{
          id:m.id,
          title:m.title
        }

      }">
      {{m.title}}
      </router-link>


 <!-- <router-link 
      :to="{
        //path:'/home/message/detail',
        name:'xiangqing',
        params:{
          id:m.id,
          title:m.title
        }

      }">
      {{m.title}}
      </router-link> -->
      <button @click="forword(m)">push</button>
      <button @click="replacedata(m)">replace</button>
      </li>
    </ul>
     <router-view></router-view>
    </div>
   
</template>

<script>
export default {
name: 'Message',
data(){
  return{
    messagelist:[
      {id:"001",title:"我是小明"},
      {id:"002",title:"我是小红"},
      {id:"003",title:"我是小刚"}
    ]
  }
},
methods:{
  forword(m){
    this.$router.push({
      name:"xiangqing",
      query:{
        id:m.id,
        title:m.title
      }
      })
  },
  replacedata(m){
  this.$router.replace({
      name:"xiangqing",
      query:{
        id:m.id,
        title:m.title
      }
})
}
},
beforeDestroy(){
  console.log("组件销毁")
}
}
</script>

<style>

</style>