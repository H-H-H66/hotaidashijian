<template>
  <div>
    <ul>
      <li v-for="m in messagelist" :key="m.id">
        <!-- <router-link :to="`/home/message/detail?id=${m.id}&title=${m.title}`">{{m.title}}</router-link>&nbsp;&nbsp; -->
       
       
       
        <!-- <router-link :to="`/home/message/detail/${m.id}/${m.title}`">{{m.title}}</router-link>&nbsp;&nbsp; -->
      
      <!-- <router-link 
      :to="{
        //path:'/home/message/detail',
        name:'xiangqing',
        query:{
          id:m.id,
          title:m.title
        }

      }">
      {{m.title}}
      </router-link> -->


 <router-link 
      :to="{
        //path:'/home/message/detail',
        name:'xiangqing',
        params:{
          id:m.id,
          title:m.title
        }

      }">
      {{m.title}}
      </router-link>

      &nbsp;&nbsp;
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

}
</script>

<style>

</style>