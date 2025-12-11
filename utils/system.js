let SYSTEM_INFO = uni.getSystemInfoSync();
export let getStatusBarHeight =()=>SYSTEM_INFO.statusBarHeight || 15;
export let getTitleBarHeight =()=>{
	if(uni.getMenuButtonBoundingClientRect){
		let {top,height} = uni.getMenuButtonBoundingClientRect();
		return height + (top - getStatusBarHeight()) * 2;
		
	}else{
		return 60
	}
}
export const getNavBarHeight = ()=> getStatusBarHeight()+getTitleBarHeight()