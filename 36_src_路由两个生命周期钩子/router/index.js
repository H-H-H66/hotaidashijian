import VueRouter from 'vue-router'
import About from "../pages/About.vue"
import Home from "../pages/Home.vue"
import News from "../pages/News.vue"
import Message from "../pages/Message.vue"
import Detail from "../pages/Detail.vue"
export default new VueRouter({
    routes:[
        {
            name:"guanyu",
            path:"/about",
            component:About
        },
        {
            path:"/home",
            component:Home,
            children:[
                {
                    path:"news",
                    component:News
                },
                {
                    path:"message",
                    component:Message,
                    children:[
                        {
                        name:"xiangqing",
                        // path:"detail/:id/:title",
                        path:"detail",
                        component:Detail,

                        //第一种写法：props值为对象，
                        // 该对象中所有的key-value的组合最终都会
                        // 通过props传给Detail组件
                        // props:{a:1,b:2}

                        //第二种写法：props值为true，
                       //props:true

                        //第三种写法：props值为函数，
                        // 函数返回一个对象，该对象中所有的key-value的组合最终都会
                        // 通过props传给Detail组件
                        
                        props($route){
                            return {
                                id:$route.query.id,
                                title:$route.query.title
                            }
                        }



                    }
                ]
                }
            ]
        }
    ]
})