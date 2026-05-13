<template>
  <div id ="globalHeader">
    <a-row :wrap="false" >
    <a-col flex="200px">
        <router-link to="/" >
            <div class="title-bar">
                <img class="logo" src="../assets/logo.png" alt="logo" />
                <div class="title">小帅云图库</div>
            </div>
        </router-link>
    </a-col>
    <a-col flex="auto">
        <a-menu v-model:selectedKeys="current" mode="horizontal" :items="items" @Click="doMenuClick"/>
    </a-col>
    <a-col flex="100px">
        <div class="user-login-status">
            <div v-if = "loginUserStore.loginUser.id">
                {{loginUserStore.loginUser.username ?? '小帅'}}
            </div>
            <div v-else>
                <a-button type="primary" href="/user/login">登录</a-button>
            </div>
            
        </div>
    </a-col>
    </a-row>
    
    
    
  </div>
</template>
<script lang="ts" setup>
import { h, ref } from 'vue';
import { HomeOutlined } from '@ant-design/icons-vue';
import { MenuProps } from 'ant-design-vue';
import { useRouter } from 'vue-router';
import { useLoginUserStore } from '@/stores/useLoginUserStore';

const loginUserStore = useLoginUserStore();

const items = ref<MenuProps['items']>([
 {
    key: '/',
    icon: () => h(HomeOutlined),
    label: '主页',
    title: '主页',
 },
 {
    key: '/about',
    label: '关于',
    title: '关于',
 },
 {
    key: 'others',
    label: h('a', { href: 'https://blog.csdn.net/2302_80336078?spm=1000.2115.3001.5343', target: '_blank' }, '大学生小帅'),
    title: '大学生小帅',
 },
]);

const router = useRouter();
/*当前高亮菜单项*/
const current = ref<string[]>(['']);
/*监听路由变化，菜单高亮*/ 
router.afterEach((to) => {
    current.value = [to.path];
});
/*菜单点击事件，路由跳转*/
const doMenuClick = ({key}) =>{
    router.push({
        path: key
    })
};
</script>



<style scoped>
#globalHeader .title-bar{
    display: flex;
    align-self: center;
}
.title{
    color: black;
    font-size: 18px;
    margin-left: 10px;
}
.logo{
    height: 48px;
}
</style>
