<template>
	<view class="preview">
		<swiper>
			<swiper-item v-for="item in 5">
				<image @click="maskChange" src="/common/images/c1.png" mode="aspectFill"></image>
			</swiper-item>
		</swiper>

	<view class="mask" v-if="maskState">
		<view class="goback" :style="{top:getStatusBarHeight() + 'px'}" @click="goBack">
			<uni-icons type="back" color="#fff" size="20"></uni-icons>
		</view>
		<view class="count">
			3/9
		</view>
		<view class="time">
			<uni-dateformat :date="new Date()" format="hh:mm"></uni-dateformat>
		</view>
		<view class="data">
			<uni-dateformat :date="new Date()" format="MM月dd日"></uni-dateformat>
		</view>
		<view class="footer">
			<view class="box" @click="clickInfo()">
				<uni-icons type="info" size="28"></uni-icons>
				<view class="text">
					信息
				</view>
			</view>
			<view class="box" @click="clickScore">
				<uni-icons type="info" size="28"></uni-icons>
				<view class="text">
					oppofindx9
				</view>
			</view>
			<view class="box">
				<uni-icons type="info" size="28"></uni-icons>
				<view class="text">
					购买
				</view>
			</view>
		</view>
	</view>
	<uni-popup ref="infoPopup" type="bottom">
	  <view class="infoPopup">
		  <view class="popHeader">
			  <view class="title">
				  手机信息
			  </view>
			  <view class="close" @click="clickInfoClose">
				  <uni-icons type="closeempty" size="18" color="#999"></uni-icons>
			  </view>
		  </view>
		  <scroll-view scroll-y>
			  <view class="content">
				  <view class="row">
					  <view class="label">
						  手机系列:
					  </view>
					  <text selectable >find系列</text>
				  </view>
				  <view class="row">
					  <view class="label">
						  手机型号:
					  </view>
					  <text selectable>X9 PRO</text>
				  </view>
				  <view class="row">
					  <view class="label">
						  运行内存:
					  </view>
					  <text selectable>32GB</text>
				  </view>
				  <view class="row">
					  <view class="label">
						  存储空间:
					  </view>
					  <text selectable>512GB/1T</text>
				  </view>
				  <view class="row">
					  <view class="label">
						  评分
					  </view>
					  <view class="value roteBox">
						  <uni-rate readonly touchable value="3.5" size="16" @change="onchange"></uni-rate>
						  <text class="score">5分</text>
					  </view>
				  </view>
				  <view class="row">
					  <view class="label">
						  标签
					  </view>
					  <view class="value tabs">
						  <view class="tab" v-for="item in 3">智能AI手机</view>
					  </view>
				  </view>
				  <view class="copyright">
					  OPPO拥有最终解释权
				  </view>
			  </view>
		  </scroll-view>
	  </view>
	</uni-popup>
	
	<uni-popup ref="scorePopup" :is-mask-click="false">
		<view class="scorePopup">
			<view class="popHeader">
				<view class="title">
					手机评分
				</view>
				<view class="close" @click="clickScoreClose">
					<uni-icons type="closeempty" size="18" color="#999"></uni-icons>
				</view>
			</view>
			<view class="content">
				<uni-rate v-model="userScore" allow-half></uni-rate>
				<text class="text">{{userScore}}分</text>
			</view>
			<view class="footer">
				<button @click="submit" :disabled="!userScore" type="default" size="mini" plain>确认评分</button>
			</view>
		</view>
	</uni-popup>
</view>
	
</template>

<script setup>
	import { getStatusBarHeight } from '../../utils/system';
	import {ref} from 'vue';
	const maskState  = ref(true);
	const infoPopup = ref(null);
	const scorePopup = ref(null);
	const userScore = ref(0);
	const maskChange =()=>{
		maskState.value = !maskState.value
	}
	const clickInfo =()=>{
		infoPopup.value.open();
	}
	
	const clickInfoClose = ()=>{
		infoPopup.value.close();
	}
	const clickScore =()=>{
		scorePopup.value.open();
	}
	const clickScoreClose = ()=>{
		scorePopup.value.close();
	}
	const submit =()=>{
		
	}
	const goBack= ()=>{
		uni.navigateBack()
	}
</script>

<style lang="scss" scoped>
.preview{
	width: 100%;
	height: 100vh;
	swiper{
		width: 100%;
		height: 100%;
		image{
			width: 100%;
			height: 100%;
		}
	}

.mask{
	
	&>view{
		position: absolute;
		left: 0;
		right: 0;
		width: fit-content;
		margin: auto;
	}
	.goback{
		width: 38px;
		height: 38px;
		background: rgba(0,0 , 0, 0.5);
		left: 30rpx;
		margin-left: 0;
		border-radius: 100px;
		top: 0;
		backdrop-filter: blur(10rpx);
		border: 1rpx solid rgba(255 ,255 , 255, 0.3);
		display: flex;
		justify-content: center;
		align-items: center;
	}
	.count{
		//position: absolute;
		top: 10vh;
		// left: 0;
		// right: 0;
		// margin: auto;
		// width: fit-content;
		background-color: rgba(0,0 , 0, 0.3);
		font-size: 28rpx;
		color: #fff;
		border-radius: 40rpx;
		padding: 8rpx 28rpx;
		backdrop-filter: blur(10rpx);
	}
	.time{
		font-size: 140rpx;
		top: calc(10vh + 80rpx);
		font-weight: 100;
		line-height: 1em;
		text-shadow: 0 4rpx rgba(0,0 , 0, 0.3);
	}
	.data{
		font-size: 34rpx;
		top:calc(10vh + 230rpx);
		text-shadow: 0 2rpx rgba(0,0 , 0, 0.3);
	}
	.footer{
		background: rgb(222, 222, 222,0.8);
		bottom: 10vh;
		width: 65vw;
		height: 120rpx;
		border-radius: 120rpx;
		display: flex;
		justify-content: space-around;
		align-items: center;
		box-shadow: 0 2rpx 0 rgba(0,0 , 0, 0.1);
		backdrop-filter: blur(20rpx);
	}
}
.popHeader{
		display: flex;
		align-items: center;
		.title{
			font-size: 26rpx;
			margin: 0 auto;
		}
		.close{
			padding: 6rpx;
		}
	}
.infoPopup{

		background: #fff;
		padding: 30rpx;
		border-radius: 30rpx 30rpx 0 0;
		overflow: hidden;
		
		scroll-view{
			max-height: 60vh;
			.content{
				.row{
					display: flex;
					padding: 16rpx 0;
					font-size: 25rpx;
					line-height: 1.7em;
					.label{
						color: #a7a7a7;
						width: 140rpx;
						text-align: center;
						font-size: 25rpx;
					}
					.value{
						flex: 1;
						width: 0;
					}
					.roteBox{
						display: flex;
						align-items: center;
						.score{
							font-size: 26rpx;
							color: #a7a7a7;
							padding-left: 10rpx;
						}
					}
					.tabs{
						display: flex;
						flex-wrap: wrap;
						.tab{
							color: #a7a7a7;
							font-size: 22rpx;
							border: 1px solid lightblue;
							padding: 10rpx 30rpx;
							border-radius: 40rpx;
							line-height: 1em;
							margin: 0 10rpx 10rpx 0;
						}
					}
				}
				.copyright{
					padding: 20rpx;
					font-size: 28rpx;
					background-color: #a6a6a6;
					color: #666;
					border-radius: 10rpx;
					margin: 20rpx 0;
					line-height: 1.6em;
				}
			}
		}
	}
	.scorePopup{
		background: #fff;
		padding: 30rpx;
		width: 70vw;
		border-radius: 30rpx;
		.content{
			padding: 30rpx 0;
			display: flex;
			justify-content: center;
			align-items: center;
			.text{
				color: #FFCA3E;
				padding-left: 10rpx;
				width: 80rpx;
				line-height: 1em;
				text-align: right;
			}
		}
		.footer{
			padding: 10rpx 0;
			display: flex;
			align-items: center;
			text-align: center;
		}
	}
}
</style>
