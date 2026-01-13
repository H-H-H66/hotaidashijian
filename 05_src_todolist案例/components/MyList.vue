<template>
<ul class="todo-main">
<MyItem v-for="todolist in todos" :key="todolist.id" 
:todos="todolist"
:todoDone="todoDone"
:deleTodo="deleTodo"
>
</MyItem>
  </ul>
</template>

<script>
import MyItem from './MyItem'
export default {
name: 'MyList',
props:["todos","todoDone","deleTodo"],
components:{
  MyItem
}
}
</script>

<style>
/*main*/
.todo-main {
  margin-left: 0px;
  border: 1px solid #ddd;
  border-radius: 2px;
  padding: 0px;
}

.todo-empty {
  height: 40px;
  line-height: 40px;
  border: 1px solid #ddd;
  border-radius: 2px;
  padding-left: 5px;
  margin-top: 10px;
}
</style>