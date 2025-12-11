<template>
	<view class="classLayout pageBG">
		<custom-nav-bar title="壁纸分类"></custom-nav-bar>
		<view class="picclassify">
			<theme-picitem v-for="item in classifyList" :key="item_id" :item="item"></theme-picitem>
		</view>
	</view>
</template>

<script setup>
	import {ref} from 'vue';
	import { apiGetPicClassify } from '../../api/apis.js';
	const classifyList = ref([]);
	const getPicClassify = async()=>{
		let res = await apiGetPicClassify({
			pageSize:15
		});
		classifyList.value = res.data
	}
	getPicClassify();
</script>

<style lang="scss" scoped>
.picclassify{
	padding: 30rpx;
	display: grid;
	grid-template-columns: repeat(3,1fr);
	gap:15rpx;
}
</style>
