import request from '@/utils/request'

export function login(data) {
  return request({
    url: '/host/login',
    method: 'post',
    data
  })
}

export function getInfo(token) {
  return request({
    url: '/host/info',
    method: 'get',
    params: { token }
  })
}

export function logout() {
  return request({
    url: '/host/logout',
    method: 'post'
  })
}
