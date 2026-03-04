// POI类型常量定义
const POI_TYPES = {
  LOGISTICS: {
    key: 'logistics',
    label: '装卸货',
    icon: '🏭',
    color: '#FF6B6B',
    keywords: ['物流园', '工厂', '仓库', '配送中心', '货运站']
  },
  GAS: {
    key: 'gas',
    label: '加油',
    icon: '⛽',
    color: '#4ECDC4',
    keywords: ['加油站', '中石油', '中石化', '加气站']
  },
  RESTAURANT: {
    key: 'restaurant',
    label: '餐饮休息',
    icon: '🍴',
    color: '#FFE66D',
    keywords: ['餐厅', '饭店', '食堂', '快餐', '美食城']
  },
  HOTEL: {
    key: 'hotel',
    label: '住宿休息',
    icon: '🏨',
    color: '#95E1D3',
    keywords: ['宾馆', '酒店', '旅馆', '住宿', '居民区', '小区']
  },
  SERVICE: {
    key: 'service',
    label: '服务区休整',
    icon: '🚗',
    color: '#A8E6CF',
    keywords: ['服务区', '高速服务区', '停车区', '休息区']
  },
  TRAFFIC: {
    key: 'traffic',
    label: '堵车/异常停留',
    icon: '🚦',
    color: '#FF8B94',
    keywords: ['道路', '高速', '国道', '省道']
  }
};

// 停留时长阈值（分钟）
const DURATION_THRESHOLDS = {
  SHORT: 30,      // 短暂停留
  MEDIUM: 120,    // 中等停留
  LONG: 360       // 长时间停留
};
