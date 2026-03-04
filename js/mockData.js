// 模拟数据生成

// 承运商列表
const MOCK_CARRIERS = [
  { id: 'carrier1', name: '顺丰速运' },
  { id: 'carrier2', name: '德邦物流' },
  { id: 'carrier3', name: '中通快递' },
  { id: 'carrier4', name: '圆通速递' }
];

// 生成模拟POI数据
function generateMockPOIs(carrierId) {
  const pois = [
    // 物流园/仓库
    {
      id: 'poi1',
      lat: 30.5728,
      lng: 114.2734,
      type: 'logistics',
      name: '武汉国际物流园',
      address: '湖北省武汉市东西湖区金银湖街道',
      stayDuration: 95,
      vehicleCount: 3,
      vehiclePlates: ['鄂A12345', '鄂A67890', '鄂A11111']
    },
    {
      id: 'poi2',
      lat: 30.4982,
      lng: 114.4053,
      type: 'logistics',
      name: '光谷物流配送中心',
      address: '湖北省武汉市洪山区光谷大道',
      stayDuration: 120,
      vehicleCount: 5,
      vehiclePlates: ['鄂A22222', '鄂A33333', '鄂A44444', '鄂A55555', '鄂A66666']
    },
    // 加油站
    {
      id: 'poi3',
      lat: 30.5928,
      lng: 114.3054,
      type: 'gas',
      name: '中石化加油站',
      address: '湖北省武汉市江汉区解放大道',
      stayDuration: 15,
      vehicleCount: 2,
      vehiclePlates: ['鄂A12345', '鄂A67890']
    },
    {
      id: 'poi4',
      lat: 30.6328,
      lng: 114.2154,
      type: 'gas',
      name: '中石油加油站',
      address: '湖北省武汉市黄陂区盘龙大道',
      stayDuration: 20,
      vehicleCount: 1,
      vehiclePlates: ['鄂A22222']
    },
    // 餐饮休息
    {
      id: 'poi5',
      lat: 30.5428,
      lng: 114.3554,
      type: 'restaurant',
      name: '高速服务区餐厅',
      address: '湖北省武汉市江岸区京珠高速服务区',
      stayDuration: 45,
      vehicleCount: 4,
      vehiclePlates: ['鄂A12345', '鄂A33333', '鄂A44444', '鄂A55555']
    },
    // 住宿休息
    {
      id: 'poi6',
      lat: 30.5128,
      lng: 114.3854,
      type: 'hotel',
      name: '如家快捷酒店',
      address: '湖北省武汉市武昌区中南路',
      stayDuration: 480,
      vehicleCount: 2,
      vehiclePlates: ['鄂A12345', '鄂A67890']
    },
    {
      id: 'poi7',
      lat: 30.4728,
      lng: 114.4254,
      type: 'hotel',
      name: '司机之家',
      address: '湖北省武汉市洪山区珞喻路',
      stayDuration: 540,
      vehicleCount: 3,
      vehiclePlates: ['鄂A22222', '鄂A33333', '鄂A44444']
    },
    // 服务区
    {
      id: 'poi8',
      lat: 30.6528,
      lng: 114.1854,
      type: 'service',
      name: '武汉北服务区',
      address: '湖北省武汉市黄陂区京港澳高速',
      stayDuration: 30,
      vehicleCount: 6,
      vehiclePlates: ['鄂A12345', '鄂A22222', '鄂A33333', '鄂A44444', '鄂A55555', '鄂A66666']
    },
    // 堵车/异常停留
    {
      id: 'poi9',
      lat: 30.5628,
      lng: 114.3254,
      type: 'traffic',
      name: '二环线路段',
      address: '湖北省武汉市江汉区二环线',
      stayDuration: 65,
      vehicleCount: 8,
      vehiclePlates: ['鄂A12345', '鄂A22222', '鄂A33333', '鄂A44444', '鄂A55555', '鄂A66666', '鄂A77777', '鄂A88888']
    }
  ];

  return pois;
}

// 生成模拟路网数据
function generateMockRoutes(carrierId) {
  // 武汉市中心点
  const center = [30.5728, 114.3054];

  const routes = [
    // 向东：武汉-黄冈
    {
      id: 'route1',
      carrierId: carrierId,
      date: '2024-02',
      routeName: '武汉市-黄冈市',
      color: '#4CAF50',
      path: [
        [30.5728, 114.3054],
        [30.5750, 114.3200],
        [30.5780, 114.3350],
        [30.5820, 114.3500],
        [30.5850, 114.3650],
        [30.5880, 114.3800],
        [30.5900, 114.3950],
        [30.5850, 114.4100],
        [30.5800, 114.4250],
        [30.5750, 114.4400],
        [30.5700, 114.4550],
        [30.5650, 114.4700],
        [30.5600, 114.4850],
        [30.5550, 114.5000]
      ]
    },
    // 向北：武汉-孝感
    {
      id: 'route2',
      carrierId: carrierId,
      date: '2024-02',
      routeName: '武汉市-孝感市',
      color: '#2196F3',
      path: [
        [30.5728, 114.3054],
        [30.5900, 114.3100],
        [30.6100, 114.3150],
        [30.6300, 114.3200],
        [30.6500, 114.3250],
        [30.6700, 114.3300],
        [30.6900, 114.3350],
        [30.7100, 114.3400],
        [30.7300, 114.3450],
        [30.7500, 114.3500]
      ]
    },
    // 向西：武汉-荆州
    {
      id: 'route3',
      carrierId: carrierId,
      date: '2024-02',
      routeName: '武汉市-荆州市',
      color: '#FF5722',
      path: [
        [30.5728, 114.3054],
        [30.5700, 114.2800],
        [30.5650, 114.2550],
        [30.5600, 114.2300],
        [30.5550, 114.2050],
        [30.5500, 114.1800],
        [30.5450, 114.1550],
        [30.5400, 114.1300],
        [30.5350, 114.1050],
        [30.5300, 114.0800]
      ]
    },
    // 向南：武汉-咸宁
    {
      id: 'route4',
      carrierId: carrierId,
      date: '2024-02',
      routeName: '武汉市-咸宁市',
      color: '#9C27B0',
      path: [
        [30.5728, 114.3054],
        [30.5500, 114.3100],
        [30.5300, 114.3150],
        [30.5100, 114.3200],
        [30.4900, 114.3250],
        [30.4700, 114.3300],
        [30.4500, 114.3350],
        [30.4300, 114.3400],
        [30.4100, 114.3450],
        [30.3900, 114.3500]
      ]
    },
    // 向东北：武汉-黄陂
    {
      id: 'route5',
      carrierId: carrierId,
      date: '2024-02',
      routeName: '武汉市-黄陂区',
      color: '#FF9800',
      path: [
        [30.5728, 114.3054],
        [30.5900, 114.3200],
        [30.6050, 114.3300],
        [30.6200, 114.3400],
        [30.6350, 114.3500],
        [30.6500, 114.3600],
        [30.6650, 114.3700],
        [30.6800, 114.3800],
        [30.6950, 114.3900]
      ]
    },
    // 向东南：武汉-鄂州
    {
      id: 'route6',
      carrierId: carrierId,
      date: '2024-02',
      routeName: '武汉市-鄂州市',
      color: '#00BCD4',
      path: [
        [30.5728, 114.3054],
        [30.5600, 114.3250],
        [30.5500, 114.3450],
        [30.5400, 114.3650],
        [30.5300, 114.3850],
        [30.5200, 114.4050],
        [30.5100, 114.4250],
        [30.5000, 114.4450],
        [30.4900, 114.4650]
      ]
    },
    // 向西北：武汉-天门
    {
      id: 'route7',
      carrierId: carrierId,
      date: '2024-02',
      routeName: '武汉市-天门市',
      color: '#E91E63',
      path: [
        [30.5728, 114.3054],
        [30.5900, 114.2850],
        [30.6050, 114.2650],
        [30.6200, 114.2450],
        [30.6350, 114.2250],
        [30.6500, 114.2050],
        [30.6650, 114.1850],
        [30.6800, 114.1650],
        [30.6950, 114.1450]
      ]
    },
    // 向西南：武汉-仙桃
    {
      id: 'route8',
      carrierId: carrierId,
      date: '2024-02',
      routeName: '武汉市-仙桃市',
      color: '#3F51B5',
      path: [
        [30.5728, 114.3054],
        [30.5550, 114.2850],
        [30.5400, 114.2650],
        [30.5250, 114.2450],
        [30.5100, 114.2250],
        [30.4950, 114.2050],
        [30.4800, 114.1850],
        [30.4650, 114.1650],
        [30.4500, 114.1450]
      ]
    },
    // 市内线路：江汉区-洪山区
    {
      id: 'route9',
      carrierId: carrierId,
      date: '2024-02',
      routeName: '江汉区-洪山区',
      color: '#795548',
      path: [
        [30.5928, 114.2754],
        [30.5850, 114.2850],
        [30.5780, 114.2950],
        [30.5700, 114.3050],
        [30.5620, 114.3150],
        [30.5540, 114.3250],
        [30.5460, 114.3350],
        [30.5380, 114.3450],
        [30.5300, 114.3550],
        [30.5220, 114.3650],
        [30.5140, 114.3750],
        [30.5060, 114.3850],
        [30.4980, 114.3950],
        [30.4900, 114.4050]
      ]
    },
    // 市内线路：武昌区-汉阳区
    {
      id: 'route10',
      carrierId: carrierId,
      date: '2024-02',
      routeName: '武昌区-汉阳区',
      color: '#607D8B',
      path: [
        [30.5428, 114.3554],
        [30.5450, 114.3450],
        [30.5480, 114.3350],
        [30.5510, 114.3250],
        [30.5540, 114.3150],
        [30.5570, 114.3050],
        [30.5600, 114.2950],
        [30.5630, 114.2850],
        [30.5660, 114.2750],
        [30.5690, 114.2650]
      ]
    }
  ];

  return routes;
}

// 计算车辆使用率
function calculateVehicleUtilization(pois) {
  const totalTime = pois.reduce((sum, poi) => sum + poi.stayDuration, 0);
  const businessTime = pois
    .filter(poi => poi.type === 'logistics')
    .reduce((sum, poi) => sum + poi.stayDuration, 0);
  const restTime = pois
    .filter(poi => ['hotel', 'restaurant', 'service'].includes(poi.type))
    .reduce((sum, poi) => sum + poi.stayDuration, 0);
  const abnormalTime = pois
    .filter(poi => poi.type === 'traffic')
    .reduce((sum, poi) => sum + poi.stayDuration, 0);

  return {
    totalTime,
    businessTime,
    restTime,
    abnormalTime,
    utilizationRate: totalTime > 0 ? ((businessTime / totalTime) * 100).toFixed(2) : 0,
    businessRate: totalTime > 0 ? ((businessTime / totalTime) * 100).toFixed(2) : 0,
    restRate: totalTime > 0 ? ((restTime / totalTime) * 100).toFixed(2) : 0,
    abnormalRate: totalTime > 0 ? ((abnormalTime / totalTime) * 100).toFixed(2) : 0
  };
}
