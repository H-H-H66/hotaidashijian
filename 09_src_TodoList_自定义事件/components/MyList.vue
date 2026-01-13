<template>
  <div>
    <ul class="todo-main">
        <MyItem v-for="item in todoObj" 
        :key="item.id" 
        :todos="item"
        :kegehh="kegehh"
        :deleTodo="deleTodo">
        </MyItem>
      </ul>
    
  </div>
</template>

<script>
import MyItem from "./MyItem.vue";
export default {
name: "MyList",
props:["todoObj","kegehh","deleTodo"],
components: {
  MyItem,
}
}

</script>

<style scoped>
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