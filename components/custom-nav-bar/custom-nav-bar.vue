<template>
	<view class="layout">
		<view class="navbar">
			<view class="statusBar" :style="{height:getStatusBarHeight() + 'px'}">
				
			</view>
			<view class="titleBar" :style="{height:getTitleBarHeight() + 'px'}">
				<view class="title">
					{{title}}
				</view>
				<view class="search">
					<uni-icons class="icon" type="search" color="#888" size="18"></uni-icons>
					<text class="text">搜索</text>
				</view>
			</view>
		</view>
		<view class="fill" :style="{height:getNavBarHeight() + 'px'}">
			
		</view>
	</view>
</template>

<script setup>
import {ref} from 'vue';
import { getStatusBarHeight,getTitleBarHeight,getNavBarHeight } from '../../utils/system.js';
defineProps({
	title:{
		title:String,
		default:"首页"
	}
})
</script>

<style lang="scss">
.layout{
	.navbar{
		position: fixed;
		top:0;
		left: 0;
		width:100%;
		z-index: 10;
		background:
		linear-gradient(to bottom,transparent,#fff 400rpx),
		linear-gradient(to right,#ff9999,#cc0000);
		.statusBar{
			
		}
		.titleBar{
			display: flex;
			align-items: center;
			padding: 0 30rpx;
			.title{
				font-size: 22px;
				font-weight: 700;
				color: #888;
			}
			.search{
				margin-left: 30rpx;
				width: 220rpx;
				height: 56rpx;
				border-radius: 60rpx;
				background: rgba(225, 225, 225, 0.4);
				border: 1px solid #fff;
				color: #999;
				font-size: 28rpx;
				display: flex;
				align-items: center;
				.icon{
					margin-left: 5rpx;
				}
				.text{
					padding-left: 10rpx;
				}
			}
		}
	}
}
</style>