<template>
	<view class="classlist">
		<view class="content">
			<navigator url="/pages/preview/preview" v-for="(item,index) in 10" class="item">
				<image src="@/common/images/c1.png" mode="aspectFill"></image>
			</navigator>
		</view>
	</view>
</template>

<script setup>
	const goPreview = ()=>{
		uni.navigateTo({
			url:"/pages/preview/preview"
		})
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
