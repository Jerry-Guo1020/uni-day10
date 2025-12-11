<template>
	<view class="homeLayout pageBG">
		<custom-nav-bar></custom-nav-bar>
		<view class="banner">
			<swiper indicator-dots indicator-color="rgba(255,255,255,0.5)" indicator-active-color="#fff" autoplay circular="">
				<swiper-item>
					<image src="/common/images/banner1.png"></image>
				</swiper-item>
				<swiper-item>
					<image src="/common/images/banner2.png"></image>
				</swiper-item>
				<swiper-item>
					<image src="/common/images/banner3.png"></image>
				</swiper-item>
			</swiper>
		</view>
		<view class="notice">
			<view class="left">
				<uni-icons type="sound-filled" size="20" color="#3D7D6E"></uni-icons>
				<text class="text">公告</text>
			</view>
			<view class="center">
				<swiper vertical autoplay interval="1500" duration="300" circular>
					<swiper-item v-for="item in 3">
						<navigator url="/pages/notice/detail">
							文字内容123456789
						</navigator>
					</swiper-item>
				</swiper>
			</view>
			<view class="right">
				<uni-icons type="right" size="20" color="#3D7D6E"></uni-icons>
			</view>
		</view>
		<view class="select">
			<common-title>
				<template #name>每日推荐</template>
			</common-title>
			<view class="content">
				<scroll-view scroll-x=""> 
				<view class="box" v-for="item in 8" @click="goPreview">
					<image src="/common/images/c1.png"></image>
				</view>
				</scroll-view>
			</view>
		</view>
		<view class="theme">
			<common-title>
				<template #name>oppp find系统</template>
				<template #custom>
					<navigator url="" class="more">More+</navigator>
				</template>
			</common-title>
			<view class="content">
				<theme-item v-for="item in 8"></theme-item>
				<!--添加更多-->
				<theme-item :isMore="true"></theme-item>
			</view>
		</view>
		<view class="select">
			<common-title>
		         <template #name>精美壁纸</template>
				 <template #custom>
					 <navigator url="" class="more">More+</navigator>
				 </template>
		    </common-title>
			<view class="content">
				<scroll-view scroll-x>
					<view class="box" v-for="item in pictureList" :key="item._id">
						<image :src="item.picurl" mode="aspectFill"></image>
					</view>
				</scroll-view>
			</view>
		</view>
		
	</view>
</template>

<script setup>
const goPreview =()=>{
	uni.navigateTo({
		url:"/pages/preview/preview"
	})
}

import {ref} from 'vue';
import { apiGetPicture } from '../../api/apis';
const pictureList = ref([])
// const getPicture = async ()=>{
// 	let res = await uni.request({
// 		url:"https://tea.qingnian8.com/api/bizhi/homeBanner",
// 		header:{
// 			"access-key":""
// 		}
// 	})
// 	if(res.data.errCode === 0){
// 		pictureList.value = res.data.data
// 	}
// }
const getPicture = async ()=>{
	let res = await apiGetPicture();
	pictureList.value = res.data;
}
getPicture()
</script>

<style lang="scss" scoped>
	.homeLayout{
	.banner{
	width: 750rpx;
	padding: 30rpx 0;
	    swiper{
	      width: 100%;
	      height: 350rpx;
	//1 &代表父级
	swiper-item{
	height: 100%;
	width: 100%;padding:0 30rpx;
	image{
	width: 100%;height: 100%;
	border-radius: 10rpx;
	}
	        }
	    }
	}
	.notice{
		width: 690rpx;
		height:80rpx;
		line-height: 80rpx;
		background-color: #f9f9f9;
		margin: 0 auto;
		border-radius: 80rpx;
		display: flex;
		.left{
			width: 140rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			.text{
				color: #3D7D6E;
				font-weight: 600;
				font-size: 28rpx;
			}
		}
		.center{
			flex:1;
			swiper{
				height: 100%;
				&-item{
					height: 100%;
					font-size: 30rpx;
					color: #666;
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				}
			}
		}
		.right{
			width: 70rpx;
			display: flex;
			align-items: center;
			justify-content: center;
		}
		
	}
	.select{
		padding-top: 50rpx;
		.content{
			width:720rpx;
			margin-left: 30rpx;
			margin-top: 30rpx;
			scroll-view{
				white-space: nowrap;
				.box{
					width: 200rpx;
					height: 430rpx;
					display: inline-block;
					margin-right: 15rpx;
					image{
						width: 100%;
						height: 100%;
					}
				}
				.box:last-child{margin-right: 30rpx;}
			}
		}
	}
	.theme{
		padding-top: 50rpx;
		.more{
			font-size: 32rpx;
			color: #888;
		}
		.content{
			margin-top: 30rpx;
			padding: 0 30rpx;
			display: grid;
			gap:15rpx;
			grid-template-columns: repeat(3,1fr);
		}
	}
}
</style>
