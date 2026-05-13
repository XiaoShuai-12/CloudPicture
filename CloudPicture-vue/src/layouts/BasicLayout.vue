<template>
    <div id = "basicLayout">
        <a-layout style="min-height: 100vh">
        <a-layout-header class="header">
            <GlobalHeader />
        </a-layout-header>
        <a-layout-content class="content">
            <router-view />
        </a-layout-content>
        <a-layout-footer class="footer">
            <a href="https://blog.csdn.net/2302_80336078?spm=1000.2115.3001.5343" target="_blank">大学生小帅 </a>
        </a-layout-footer>
        </a-layout>
    </div>
</template>


<script setup lang="ts">
import GlobalHeader from '@/components/GlobalHeader.vue';

</script>
<style scoped>
#basicLayout .header {
   background: white;
   color: unset;
   margin-bottom: 16px;
   padding-inline: 20px;
}
#basicLayout .content {
   padding: 20px;
   background: linear-gradient(to right, #fefefe,#fff);
   margin-bottom: 28px;
}
#basicLayout .footer {
   background: #efefef;
   padding: 16px;
   position: fixed;
   bottom: 0;
   left: 0;
   right: 0;
   text-align: center;
}
</style>