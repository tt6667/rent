import request from '@/utils/request'

export function login(data) {
  return request({
    url: '/host/login',
    method: 'post',
    data
  })
}
// 多个方法写到这里面
export default {
  // time = ['2024-01-01', '2024-03-01']
  getRRecordList(searchModel){
    return request({
      url: '/rentRecord/list',
      method: 'get',
      params:{
        pageNo: searchModel.pageNo,
        pageSize: searchModel.pageSize,
        startDate: searchModel.time ? searchModel.time[0] : undefined,
        endDate: searchModel.time ? searchModel.time[1] : undefined
      }
    });
  }
}