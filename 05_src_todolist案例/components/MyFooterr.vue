<template>
 
      <div class="todo-footer">
        <label>
          <input type="checkbox" @click="allShow" :checked="show"/>
        </label>
        <span>
          <span>已完成{{count}}</span> / {{todos.length}}
        </span>
        <button class="btn btn-danger" @click="cleartodo">清除已完成任务</button>
      </div>
  
</template>

<script>

export default {
  props:["todos","allDone","cleartodos"],
name: 'MyFooter',
computed:{
  count(){
    let count = 0;
     for(let i=0;i<this.todos.length;i++){
      if(this.todos[i].done==true){
        count++;
      }
     }
     return count;
    },
    show(){
      return this.count===this.todos.length && this.todos.length!=0;
    }
  },

  methods: {
  allShow(e) {
     this.allDone(e.target.checked);
    },
    cleartodo() {
      this.cleartodos();
    }
  }
}

</script>

<style>
/*footer*/
.todo-footer {
  height: 40px;
  line-height: 40px;
  padding-left: 6px;
  margin-top: 5px;
}

.todo-footer label {
  display: inline-block;
  margin-right: 20px;
  cursor: pointer;
}

.todo-footer label input {
  position: relative;
  top: -1px;
  vertical-align: middle;
  margin-right: 5px;
}

.todo-footer button {
  float: right;
  margin-top: 5px;
}
</style>