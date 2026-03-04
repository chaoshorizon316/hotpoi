// POI业务类型分类器

/**
 * 根据停留时长和POI类型判断业务行为
 * @param {Object} poi - POI对象
 * @returns {string} - 业务类型描述
 */
function classifyPOIBusiness(poi) {
  const duration = poi.stayDuration;
  const type = poi.type;

  switch (type) {
    case 'logistics':
      // 物流园、工厂、仓库
      if (duration >= DURATION_THRESHOLDS.MEDIUM && duration <= 180) {
        return '装卸货作业';
      } else if (duration < DURATION_THRESHOLDS.MEDIUM) {
        return '短暂停靠';
      } else {
        return '长时间装卸货';
      }

    case 'gas':
      // 加油站
      if (duration <= DURATION_THRESHOLDS.SHORT) {
        return '加油';
      } else {
        return '加油+休息';
      }

    case 'restaurant':
      // 餐饮
      if (duration <= 60) {
        return '用餐';
      } else {
        return '用餐+休息';
      }

    case 'hotel':
      // 住宿
      if (duration >= DURATION_THRESHOLDS.LONG) {
        return '司机休息/过夜';
      } else if (duration >= DURATION_THRESHOLDS.MEDIUM) {
        return '短暂休息';
      } else {
        return '临时停靠';
      }

    case 'service':
      // 服务区
      if (duration <= DURATION_THRESHOLDS.SHORT) {
        return '服务区休整';
      } else if (duration <= DURATION_THRESHOLDS.MEDIUM) {
        return '服务区长时间休息';
      } else {
        return '服务区过夜';
      }

    case 'traffic':
      // 道路异常停留
      if (duration >= 30 && duration <= 120) {
        return '疑似堵车';
      } else if (duration > 120) {
        return '长时间堵车/故障';
      } else {
        return '临时停车';
      }

    default:
      return '未知业务类型';
  }
}

/**
 * 获取POI类型配置
 * @param {string} type - POI类型
 * @returns {Object} - POI类型配置
 */
function getPOITypeConfig(type) {
  const typeMap = {
    'logistics': POI_TYPES.LOGISTICS,
    'gas': POI_TYPES.GAS,
    'restaurant': POI_TYPES.RESTAURANT,
    'hotel': POI_TYPES.HOTEL,
    'service': POI_TYPES.SERVICE,
    'traffic': POI_TYPES.TRAFFIC
  };
  return typeMap[type] || POI_TYPES.TRAFFIC;
}
