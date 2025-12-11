<template>
	<view>
		<view class="classlist">
			<view class="loadingLayout" v-if="!classList.length && !noData">
				<uni-load-more status="more"></uni-load-more>
			</view>
			<view class="content">
				<navigator url="/pages/preview/preview" v-for="item in classList" :key="item._id" class="item">
					<image :src="item.smallPicurl" mode="aspectFill"></image>
				</navigator>
			</view>
			<view class="loadingLayout" v-if="classList.length || noData">
				<uni-load-more :status="noData?'nomore' : 'loading'"></uni-load-more>
			</view>
		</view>
	</view>
</template>

<script setup>
import {ref} from 'vue';
import {onLoad,onReachBottom} from "@dcloudio/uni-app"
import {apiGetClassList} from '@/api/apis.js'
const queryParams ={
	pageNum:1,
	pageSize:12
}
const classList =ref([]);
const noData = ref(false);
onLoad((e)=>{
	let {id=null,name=null} = e;
	queryParams.classid = id;
	uni.setNavigationBarTitle({
		title:name
	})
	getClassList()
})
	onReachBottom(()=>{
		if(noData.value) return;
		queryParams.pageNum++;
		getClassList();
	})
	const getClassList = async()=>{
		let res = await apiGetClassList(queryParams);
		classList.value = [...classList.value,...res.data]
		if(queryParams.pageSize > res.data.length) noData.value = true;
	}
</script>

<style lang="scss" scoped>
.classlist{
	.content{
		display: grid;
		grid-template-columns: repeat(3,1fr);
		gap: 5rpx;
		padding: 5rpx;	
		.item{
			height: 440rpx;
			image{
				width: 100%;
				height: 100%;
				display: block;
				object-fit: cover;
			}
		}
	}
}
</style>
