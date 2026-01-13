<template>
<ul>
        <!-- <li>消息的id:{{$route.query.id}}</li>
        <li>消息的标题:{{$route.query.title}}</li> -->

        <li>消息的id:{{id}}</li>
        <li>消息的标题:{{title}}</li>
    </ul>
</template>

<script>
export default {
props:['id','title'],
// mounted(){
//     console.log(this)
// }
 }
</script>

<style>

</style>