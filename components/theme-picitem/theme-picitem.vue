<template>
	<view class="themeItem">
		<navigator :url="'/pages/picclasslist/picclasslist?id='+item._id+'&name='+item.name" class="box" v-if="!isMore">
			<image class="pic" :src="item.picurl" mode="aspectFill"></image>
			<view class="mask">
				{{item.name}}
			</view>
			<view class="tab">
				最近上新
			</view>
		</navigator>
		
		<navigator url="/pages/classify/classify" open-type="reLaunch" class="box more" v-if="isMore">
			<image class="pic" src="/common/images/p2.jpg" mode="aspectFill"></image>
			<view class="mask">
				<uni-icons type="more-filled" size="34" color="#fff"></uni-icons>
				 <view class="text">
					 更多
				 </view>
			</view>
		</navigator>
	</view>
</template>

<script setup>
	defineProps({
		isMore:{
			type:Boolean,
			default:false
		},
		item:{
			type:Object,
			default(){
				return{
					name:"默认名称",
					picurl:"/common/images/p2.jpg"			
				}
			}
		}
	}
)
</script>

<style lang="scss">
	.themeItem{
		.box{
			height: 340rpx;
			border-radius: 10rpx;
			overflow: hidden;
			position: relative;
			.pic{
				width: 100%;
				height: 100%;
			}
			.mask{
				width: 100%;
				height: 80rpx;
				position: absolute;
				bottom: 0;
				left: 0;
				background: rgba(0, 0, 0, 0.2);
				color: #fff;
				display: flex;
				align-items: center;
				justify-content: center;
				backdrop-filter: blur(10rpx);
				font-weight: 600;				
			}
			.tab{
				position: absolute;
				left: 0;
				top: 0;
				background-color: rgba(220, 129, 90, 0.2);
				backdrop-filter: blur(10rpx);
				color: black;
				font-size: 22rpx;
				padding: 6rpx 10rpx;
				border-radius: 0 0 20rpx 0;
				transform: scale(0.8);
				transform-origin: left top; 
			}
		}
		//专属样式
		.box.more{
			.mask{
				width: 100%;
				height: 100%;
				flex-direction: column;
			}
			.text{
				font-size: 28rpx;
				
			}
			
		}
	}
	
</style>