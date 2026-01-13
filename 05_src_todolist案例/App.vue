<template>
    <body>
<div id="root">
  <div class="todo-container">
    <div class="todo-wrap">
       <MyHeader :addTodo="addTodo"></MyHeader>
      <MyList :todos="todos" :todoDone="todoDone" :deleTodo="deleTodo"></MyList>
     <MyFooterr :todos="todos" :allDone="allDone" :cleartodos="cleartodos"></MyFooterr>
    </div>
  </div>
</div>
</body>
</template>

<script>
import MyFooterr from './components/MyFooterr.vue';
import MyHeader from './components/MyHeader.vue';
import MyList from './components/MyList.vue';
export default {
name: 'App',
data(){
 return{
  todos:[
    {id:"001",title:"吃饭",done:true},
    {id:"002",title:"睡觉",done:true},
    {id:"003",title:"打豆豆",done:false},
  ],
 }
},
methods:{
  // 添加todo
  addTodo(listobj){
    this.todos.unshift(listobj)
  },
  //点击done取反
  todoDone(id){
    this.todos.forEach(todo=>{
      if(todo.id===id){
        todo.done=!todo.done
      }
    })
  },
  //删除todo
  deleTodo(id){
    this.todos=this.todos.filter(todo=>{
      return todo.id!==id
    })
  },
  //点击全选
  allDone(done){
    this.todos.forEach(todo=>{
      todo.done=done
    })
  },
  //清空已完成
  cleartodos(){
   this.todos= this.todos.filter(todo=>{
      return todo.done===false
    })
  }
 },
components:{
MyFooterr,
MyHeader,
MyList
},
}

</script>

<style>
/*base*/
body {
  background: #fff;
}

.btn {
  display: inline-block;
  padding: 4px 12px;
  margin-bottom: 0;
  font-size: 14px;
  line-height: 20px;
  text-align: center;
  vertical-align: middle;
  cursor: pointer;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 1px 2px rgba(0, 0, 0, 0.05);
  border-radius: 4px;
}

.btn-danger {
  color: #fff;
  background-color: #da4f49;
  border: 1px solid #bd362f;
}

.btn-danger:hover {
  color: #fff;
  background-color: #bd362f;
}

.btn:focus {
  outline: none;
}

.todo-container {
  width: 600px;
  margin: 0 auto;
}
.todo-container .todo-wrap {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
}







</style>