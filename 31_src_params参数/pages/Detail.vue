<template>
<ul>
        <!-- <li>消息的id:{{$route.query.id}}</li>
        <li>消息的标题:{{$route.query.title}}</li> -->

        <li>消息的id:{{$route.params.id}}</li>
        <li>消息的标题:{{$route.params.title}}</li>
    </ul>
</template>

<script>
export default {
mounted(){
    console.log(this)
}
}
</script>

<style>

</style>