import { get, post } from '@/http/request'
//查询热门新闻

export function getHotNews(params) {
  return get('/api/index', params)
}
