<template>
   
        <li>
          <label>
            <input type="checkbox" :checked="todos.done" @click="undone(todos.id)"/>
            <span>{{ todos.title }}</span>
          </label>
          <button class="btn btn-danger" style="display" @click="deletodo(todos.id)">删除</button>
        </li>
      
</template>

<script>
export default {
  props:["todos","todoDone","deleTodo"],
name: 'MyItem',
methods:{
  undone(id){
    this.todoDone(id)
  },
  deletodo(id){
    if(!confirm("确定删除吗？")){
      return
    }
    
this.deleTodo(id)
  }
}
}
</script>

<style scoped>
/*item*/
li {
  list-style: none;
  height: 36px;
  line-height: 36px;
  padding: 0 5px;
  border-bottom: 1px solid #ddd;
}
li:hover{
  background-color: rgb(98, 114, 121);

}
li:hover button{
  display: block;
}

li label {
  float: left;
  cursor: pointer;
}

li label li input {
  vertical-align: middle;
  margin-right: 6px;
  position: relative;
  top: -1px;
}

li button {
  float: right;
  display: none;
  margin-top: 3px;
}

li:before {
  content: initial;
}

li:last-child {
  border-bottom: none;
}
</style>