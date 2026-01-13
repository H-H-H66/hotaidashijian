<template>
  <div>
<body>
<div id="root">
  <div class="todo-container">
    <div class="todo-wrap">
      <MyHeader @atguigu="addTodo"></MyHeader>
       <MyList :todoObj="todos"></MyList>
       <MyFooter :todos="todos" :clearData="clearData" :seleTodo="seleTodo"></MyFooter>
    </div>
  </div>
</div>
</body>
  </div>
</template>

<script>
import pubsub from "pubsub-js";
import MyHeader from './components/MyHeader.vue';
import MyFooter from './components/MyFoote.vue';
import MyList from './components/MyList.vue';
export default {
    name: "App",
    data(){
        return{
          todos:JSON.parse(localStorage.getItem("todos")) || []
           
        }
    },
    components: {
        MyHeader,
        MyFooter,
        MyList
    },
    methods:{
      //添加一个数据
      addTodo(todoobj){
        this.todos.unshift(todoobj)
      },
      //空格响应式
      kgehh(id){
        this.todos.forEach((item)=>{
            if(item.id===id){
              item.done=!item.done
            }
        })
      },
      //编辑一个数据
       isEditData(id,title){
        this.todos.forEach((item)=>{
            if(item.id===id){
              item.title=title
            }
        })
      },
      //删除一个数据
      deleTodo(_,id){
       this.todos= this.todos.filter(todo=>{
          return todo.id!==id
        })
      },
      //清空数据
      clearData(){
      this.todos= this.todos.filter((item)=>{
          return item.done==false
        })
      },
      //全选或者全不选
      seleTodo(done){
        this.todos.forEach((item)=>{
          item.done=done
        })
      }
    },
    watch:{
      todos:{
         deep:true,
        handler(newvalue){
          localStorage.setItem("todos",JSON.stringify(newvalue))
        }
      }
    },
    mounted(){
      this.$bus.$on("kgehh",this.kgehh)
      // this.$bus.$on("deleTodo",this.deleTodo)
    this.pubId=pubsub.subscribe("deleTodo",this.deleTodo)
    this.$bus.$on("isEditData",this.isEditData)
    },
    beforeDestroy(){
      this.$bus.$off("kgehh",this.kgehh)
       this.$bus.$off("deleTodo",this.deleTodo)
       this.$bus.$off("isEditData",this.isEditData)
      pubsub.unsubscribe("pubId")
    }
    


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
.btn-Edit{
  color: #fff;
  background-color: skyblue;
  border: 1px solid red;
  margin-right: 10px;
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