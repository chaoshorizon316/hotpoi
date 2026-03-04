// Vue应用主逻辑
const { createApp } = Vue;

const app = createApp({
  data() {
    return {
      // 筛选条件
      selectedCarrier: 'carrier1',
      selectedMonth: new Date('2024-02'),
      selectedRoute: '',

      // 数据
      carriers: MOCK_CARRIERS,
      routeNames: [],
      pois: [],
      routes: [],

      // POI类型配置
      poiTypes: Object.values(POI_TYPES),

      // 地图相关
      map: null,
      markers: [],
      polylines: [],

      // POI详情
      showPoiDetail: false,
      selectedPoi: null,

      // 车辆使用率统计
      vehicleUtilization: null,

      // 侧边栏宽度
      leftSidebarWidth: 320,
      rightSidebarWidth: 320,
      leftSidebarCollapsed: false,
      rightSidebarCollapsed: false,
      isResizing: false,
      resizingSide: null,

      // POI筛选
      selectedPoiTypes: [],

      // 图表
      utilizationChart: null,
      typeChart: null,
      eventChart: null
    };
  },

  mounted() {
    // 初始化地图
    this.initMap();

    // 加载数据
    this.loadData();

    // 延迟初始化图表，确保DOM已渲染
    this.$nextTick(() => {
      setTimeout(() => {
        this.initCharts();
        this.updateCharts();
      }, 100);
    });

    // 添加鼠标事件监听
    document.addEventListener('mousemove', this.handleResize);
    document.addEventListener('mouseup', this.stopResize);
  },

  beforeUnmount() {
    // 清理事件监听
    document.removeEventListener('mousemove', this.handleResize);
    document.removeEventListener('mouseup', this.stopResize);
  },

  methods: {
    // 初始化地图
    initMap() {
      // 创建地图实例（以武汉为中心）
      this.map = L.map('map').setView([30.5728, 114.3054], 11);

      // 添加地图图层
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(this.map);
    },

    // 加载数据
    loadData() {
      // 加载POI数据
      this.pois = generateMockPOIs(this.selectedCarrier);

      // 为每个POI添加业务类型判断
      this.pois.forEach(poi => {
        poi.businessType = classifyPOIBusiness(poi);
      });

      // 加载路网数据
      this.routes = generateMockRoutes(this.selectedCarrier);

      // 提取线路名称列表
      this.extractRouteNames();

      // 计算车辆使用率
      this.vehicleUtilization = calculateVehicleUtilization(this.pois);

      // 渲染地图
      this.renderMap();

      // 更新图表
      if (this.utilizationChart && this.typeChart && this.eventChart) {
        this.updateCharts();
      }
    },

    // 提取线路名称列表
    extractRouteNames() {
      const routeSet = new Set();
      this.routes.forEach(route => {
        if (route.routeName) {
          routeSet.add(route.routeName);
        }
      });
      this.routeNames = Array.from(routeSet).sort();
    },

    // 渲染地图
    renderMap() {
      // 清除现有标记和路线
      this.markers.forEach(marker => this.map.removeLayer(marker));
      this.polylines.forEach(polyline => this.map.removeLayer(polyline));
      this.markers = [];
      this.polylines = [];

      // 绘制路网
      this.routes.forEach(route => {
        // 检查线路筛选
        if (this.selectedRoute && route.routeName !== this.selectedRoute) return;

        const polyline = L.polyline(route.path, {
          color: route.color,
          weight: 3,
          opacity: 0.7
        }).addTo(this.map);
        this.polylines.push(polyline);
      });

      // 添加POI标记
      this.pois.forEach(poi => {
        // 检查是否应该显示此POI
        if (!this.shouldShowPoi(poi)) return;

        const typeConfig = getPOITypeConfig(poi.type);

        // 创建自定义图标
        const icon = L.divIcon({
          className: 'custom-poi-marker',
          html: `<div class="poi-icon" style="background-color: ${typeConfig.color}">
                   ${typeConfig.icon}
                 </div>`,
          iconSize: [40, 40],
          iconAnchor: [20, 40]
        });

        // 创建标记
        const marker = L.marker([poi.lat, poi.lng], { icon: icon })
          .addTo(this.map);

        // 添加点击事件
        marker.on('click', () => {
          this.showPOIDetail(poi);
        });

        this.markers.push(marker);
      });
    },

    // 显示POI详情
    showPOIDetail(poi) {
      this.selectedPoi = poi;
      this.showPoiDetail = true;
    },

    // 筛选条件变化
    onFilterChange() {
      this.loadData();
    },

    // 初始化图表
    initCharts() {
      try {
        const utilizationChartDom = document.getElementById('utilizationChart');
        const typeChartDom = document.getElementById('typeChart');
        const eventChartDom = document.getElementById('eventChart');

        if (utilizationChartDom && typeChartDom && eventChartDom) {
          // 初始化车辆使用率饼图
          this.utilizationChart = echarts.init(utilizationChartDom);

          // 初始化业务类型柱状图
          this.typeChart = echarts.init(typeChartDom);

          // 初始化事件次数图表
          this.eventChart = echarts.init(eventChartDom);

          console.log('图表初始化成功');
        } else {
          console.error('图表DOM元素未找到');
        }
      } catch (error) {
        console.error('图表初始化失败:', error);
      }
    },

    // 更新图表
    updateCharts() {
      if (this.utilizationChart && this.typeChart && this.eventChart) {
        this.updateUtilizationChart();
        this.updateTypeChart();
        this.updateEventChart();
      }
    },

    // 更新车辆使用率饼图
    updateUtilizationChart() {
      if (!this.vehicleUtilization) return;

      const data = [
        { name: '业务时间', value: this.vehicleUtilization.businessTime },
        { name: '休息时间', value: this.vehicleUtilization.restTime },
        { name: '异常时间', value: this.vehicleUtilization.abnormalTime }
      ];

      const option = {
        tooltip: {
          trigger: 'item',
          formatter: '{b}: {c} 分钟 ({d}%)',
          confine: true,
          position: function(point, params, dom, rect, size) {
            // 确保tooltip不会被遮挡
            return [point[0] + 10, point[1] - size.contentSize[1] - 10];
          }
        },
        legend: {
          orient: 'horizontal',
          bottom: 0,
          left: 'center',
          textStyle: {
            fontSize: 11
          }
        },
        graphic: {
          type: 'text',
          left: 'center',
          top: '42%',
          style: {
            text: `车辆利用率\n${this.vehicleUtilization.utilizationRate}%`,
            textAlign: 'center',
            fill: '#52c41a',
            fontSize: 16,
            fontWeight: 'bold',
            lineHeight: 20
          }
        },
        series: [
          {
            name: '车辆使用率',
            type: 'pie',
            radius: ['40%', '60%'],
            center: ['50%', '45%'],
            data: data,
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            },
            label: {
              fontSize: 11,
              formatter: '{b}\n{d}%'
            },
            itemStyle: {
              color: function(params) {
                const colors = ['#52c41a', '#1890ff', '#fa8c16'];
                return colors[params.dataIndex];
              }
            }
          }
        ]
      };

      this.utilizationChart.setOption(option);
    },

    // 更新业务类型柱状图（统计时长）
    updateTypeChart() {
      // 统计各业务类型的停留时长
      const typeStats = {};
      this.pois.forEach(poi => {
        const typeConfig = getPOITypeConfig(poi.type);
        if (!typeStats[typeConfig.label]) {
          typeStats[typeConfig.label] = 0;
        }
        typeStats[typeConfig.label] += poi.stayDuration;
      });

      const xData = Object.keys(typeStats);
      const yData = Object.values(typeStats);

      const option = {
        tooltip: {
          trigger: 'axis',
          formatter: '{b}<br/>{a}: {c} 分钟',
          axisPointer: {
            type: 'shadow'
          },
          confine: true
        },
        xAxis: {
          type: 'category',
          data: xData,
          axisLabel: {
            rotate: 45,
            fontSize: 10,
            interval: 0
          }
        },
        yAxis: {
          type: 'value',
          name: '停留时长(分钟)',
          nameTextStyle: {
            fontSize: 11
          }
        },
        series: [
          {
            name: '停留时长',
            type: 'bar',
            data: yData,
            itemStyle: {
              color: '#5470C6'
            },
            barWidth: '60%',
            label: {
              show: true,
              position: 'top',
              fontSize: 10,
              formatter: '{c}'
            }
          }
        ],
        grid: {
          left: '15%',
          right: '5%',
          bottom: '25%',
          top: '15%',
          containLabel: true
        }
      };

      this.typeChart.setOption(option);
    },

    // 更新事件次数统计图表（改为雷达图）
    updateEventChart() {
      // 统计各业务类型的事件次数
      const eventStats = {};
      this.pois.forEach(poi => {
        const typeConfig = getPOITypeConfig(poi.type);
        if (!eventStats[typeConfig.label]) {
          eventStats[typeConfig.label] = 0;
        }
        eventStats[typeConfig.label]++;
      });

      const indicator = Object.keys(eventStats).map(key => ({
        name: key,
        max: Math.max(...Object.values(eventStats)) + 2
      }));

      const data = Object.values(eventStats);

      const option = {
        tooltip: {
          trigger: 'item',
          confine: true
        },
        radar: {
          indicator: indicator,
          radius: '55%',
          center: ['50%', '50%'],
          name: {
            textStyle: {
              fontSize: 10
            },
            overflow: 'breakAll',
            width: 60
          },
          splitArea: {
            areaStyle: {
              color: ['rgba(114, 172, 209, 0.1)', 'rgba(114, 172, 209, 0.2)']
            }
          }
        },
        series: [
          {
            name: '事件次数',
            type: 'radar',
            data: [
              {
                value: data,
                name: '业务事件分布',
                areaStyle: {
                  color: 'rgba(255, 120, 117, 0.3)'
                },
                itemStyle: {
                  color: '#ff7875'
                }
              }
            ]
          }
        ]
      };

      this.eventChart.setOption(option);
    },

    // 开始调整大小
    startResize(side, event) {
      this.isResizing = true;
      this.resizingSide = side;
      event.preventDefault();
    },

    // 处理调整大小
    handleResize(event) {
      if (!this.isResizing) return;

      if (this.resizingSide === 'left') {
        const newWidth = event.clientX;
        if (newWidth >= 250 && newWidth <= 500) {
          this.leftSidebarWidth = newWidth;
          this.$nextTick(() => {
            if (this.utilizationChart) this.utilizationChart.resize();
            if (this.typeChart) this.typeChart.resize();
          });
        }
      } else if (this.resizingSide === 'right') {
        const newWidth = window.innerWidth - event.clientX;
        if (newWidth >= 250 && newWidth <= 500) {
          this.rightSidebarWidth = newWidth;
          this.$nextTick(() => {
            if (this.eventChart) this.eventChart.resize();
          });
        }
      }
    },

    // 停止调整大小
    stopResize() {
      this.isResizing = false;
      this.resizingSide = null;
    },

    // 切换左侧边栏
    toggleLeftSidebar() {
      this.leftSidebarCollapsed = !this.leftSidebarCollapsed;
      this.$nextTick(() => {
        if (this.map) this.map.invalidateSize();
        if (!this.leftSidebarCollapsed) {
          setTimeout(() => {
            if (this.utilizationChart) this.utilizationChart.resize();
            if (this.typeChart) this.typeChart.resize();
          }, 300);
        }
      });
    },

    // 切换右侧边栏
    toggleRightSidebar() {
      this.rightSidebarCollapsed = !this.rightSidebarCollapsed;
      this.$nextTick(() => {
        if (this.map) this.map.invalidateSize();
        if (!this.rightSidebarCollapsed) {
          setTimeout(() => {
            if (this.eventChart) this.eventChart.resize();
          }, 300);
        }
      });
    },

    // 切换POI类型筛选
    togglePoiType(typeKey) {
      const index = this.selectedPoiTypes.indexOf(typeKey);
      if (index > -1) {
        this.selectedPoiTypes.splice(index, 1);
      } else {
        this.selectedPoiTypes.push(typeKey);
      }
      this.renderMap();
    },

    // 判断POI是否应该显示
    shouldShowPoi(poi) {
      if (this.selectedPoiTypes.length === 0) return true;
      return this.selectedPoiTypes.includes(poi.type);
    }
  }
});

// 使用Element Plus
app.use(ElementPlus);

// 挂载应用
app.mount('#app');
