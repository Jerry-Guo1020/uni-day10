import {request} from "../utils/request.js"

export function apiGetPicture(){
	return request({
		url:"/homeBanner",
		header:{
			"access-key":""
		},
		method:"POST"
	})
}
export function apiGetPicClassify(data={}){
	return request({
		url:"/classify",
		data
	})
}
export function getPicClassify(data={}){
	return request({
		url:"/wallList",
		data
	})
}
export function apiGetClassList(data={}){
	return request({
		url:"/wallList",
		data
	})
}