layui.use('element', function(){
    var element = layui.element;
});

layui.use(['layer'],function () {
    var layer = layui.layer;
});

layui.use('form', function() {
    var form = layui.form;
    form.render();
});

layui.use('laydate', function(){
    var laydate = layui.laydate;

    var nowTime = new Date().valueOf();
    var max = null;

    var sales_start = laydate.render({
        elem: '#sales_start_time',
        type: 'datetime',
        format:'yyyy-MM-dd HH:mm:ss',
        max: nowTime,
        done: function(value, date,endDate){
            endMax = sales_end.config.max;
            sales_end.config.min = date; //最大时间为结束时间的开始值  
            sales_end.config.min.month = date.month -1;
            $("#sales_start_time").val(value);
        }
    });

    var sales_end = laydate.render({
        elem: '#sales_end_time',
        type: 'datetime',
        max:  4073558400000,
        format:'yyyy-MM-dd HH:mm:ss',
        min:nowTime,
        done: function(value, date){
            if($.trim(value) == ''){
                var curDate = new Date();
                date = {'date': curDate.getDate(), 'month': curDate.getMonth()+1, 'year': curDate.getFullYear()};
            }
            sales_start.config.max = date;//最小时间为开始时间的最大值  
            sales_start.config.max.month = date.month -1;
            $("#sales_end_time").val(value);
        }
    });

    var table_start = laydate.render({
        elem: '#table_start_time',
        type: 'datetime',
        format:'yyyy-MM-dd HH:mm:ss',
        max: nowTime,
        done: function(value, date,endDate){
            endMax = table_end.config.max;
            table_end.config.min = date; //最大时间为结束时间的开始值  
            table_end.config.min.month = date.month -1;
            $("#table_start_time").val(value);
        }
    });

    var table_end = laydate.render({
        elem: '#table_end_time',
        type: 'datetime',
        max:  4073558400000,
        format:'yyyy-MM-dd HH:mm:ss',
        min:nowTime,
        done: function(value, date){
            if($.trim(value) == ''){
                var curDate = new Date();
                date = {'date': curDate.getDate(), 'month': curDate.getMonth()+1, 'year': curDate.getFullYear()};
            }
            table_start.config.max = date;//最小时间为开始时间的最大值  
            table_start.config.max.month = date.month -1;
            $("#table_end_time").val(value);
        }
    });

    var revenue_start = laydate.render({
        elem: '#revenue_start_time',
        type: 'datetime',
        format:'yyyy-MM-dd HH:mm:ss',
        max: nowTime,
        done: function(value, date){
            endMax = revenue_end.config.max;
            revenue_end.config.min = date; //最大时间为结束时间的开始值  
            revenue_end.config.min.month = date.month -1;
            $("#table_start_time").val(value);
        }
    });

    var revenue_end = laydate.render({
        elem: '#revenue_end_time',
        type: 'datetime',
        max:  4073558400000,  //最大日期在:公元3000年1月1日
        format:'yyyy-MM-dd HH:mm:ss',
        min:nowTime,
        done: function(value, date){
            if($.trim(value) == ''){
                var curDate = new Date();
                date = {'date': curDate.getDate(), 'month': curDate.getMonth()+1, 'year': curDate.getFullYear()};
            }
            revenue_start.config.max = date;//最小时间为开始时间的最大值  
            revenue_start.config.max.month = date.month -1;
            $("#table_end_time").val(value);
        }
    });

      
});

//销售统计
function sales_searchDate() {
    var start_time = $("#sales_start_time").val();
    var end_time = $("#sales_end_time").val();
    if($.trim(start_time) == '' || $.trim(end_time) == '') {
        layer.alert("选选择时间范围");
    }else {
        $.ajax({
            type: 'GET',
            url: '/statistics/market/' + start_time + '/' + end_time,
            contentType:'application/json',
            success:function (data) {
                // 基于准备好的dom，初始化echarts实例
                var myChart = echarts.init(document.getElementById('sales_statistics'));

                // 指定图表的配置项和数据
                var option = {
                    title: {
                        text: '菜品销售统计'
                    },
                    tooltip: {},
                    legend: {
                        data:['销量']
                    },
                    xAxis: {
                        axisLabel: {interval:0, rotate:40},
                        data: data.data.foodNameList
                    },
                    yAxis: {},
                    series: [{
                        name: '销量',
                        type: 'bar',
                        data: data.data.foodSalesList
                    }]
                };

                // 使用刚指定的配置项和数据显示图表。
                myChart.setOption(option);
            },
            error:function () {
                layer.alert("统计失败");
            }
        })
    }
}

//餐桌使用功能情况统计
function table_searchDate() {
    var start_time = $("#table_start_time").val();
    var end_time = $("#table_end_time").val();
    if($.trim(start_time) == '' || $.trim(end_time) == '') {
        layer.alert("选选择时间范围");
    }else {
        $.ajax({
            type: 'GET',
            url: '/statistics/table/' + start_time + '/' + end_time,
            contentType:'application/json',
            success:function (data) {
                // 基于准备好的dom，初始化echarts实例
                var myChart = echarts.init(document.getElementById('table_statistics'));

                // 指定图表的配置项和数据
                var option = {
                    title: {
                        text: '餐桌使用情况统计'
                    },
                    tooltip: {},
                    legend: {
                        data:['使用次数']
                    },
                    xAxis: {
                        data: data.data.tableIdList
                    },
                    yAxis: {},
                    series: [{
                        name: '使用次数',
                        type: 'bar',
                        data: data.data.tableCountList
                    }]
                };

                // 使用刚指定的配置项和数据显示图表。
                myChart.setOption(option);
            },
            error:function () {
                layer.alert("统计失败");
            }
        })
    }
}

//营收统计
function revenue_searchDate() {
    var start_time = $("#revenue_start_time").val();
    var end_time = $("#revenue_end_time").val();
    var dataUnit = $('#dateUnitDiv input[name="dateUnit"]:checked ').val();
    if($.trim(start_time) == '' || $.trim(end_time) == '') {
        layer.alert("选选择时间范围");
    }else {
        var days = 30;
        if(dataUnit == '日') {
            var b = completeDate(start_time, end_time, days);
        }else {
            days = 365;
            var b = completeDate(start_time, end_time, days);
        }
        if(b) {
            $.ajax({
                type: 'GET',
                url: '/statistics/revenue/' + start_time + '/' + end_time + '/' + dataUnit,
                contentType:'application/json',
                success:function (data) {
                    if(data.data) {
                        // 基于准备营收统计的dom，初始化echarts实例
                        var myChart = echarts.init(document.getElementById('revenue_statistics'));

                        // 指定图表的配置项和数据
                        var option = {
                            title: {
                                text: '营收统计'
                            },
                            tooltip: {},
                            legend: {
                                data:['总金额']
                            },
                            xAxis: {
                                axisLabel: {interval:0, rotate:40},
                                data: data.data.dateList
                            },
                            yAxis: {},
                            series: [{
                                name: '总金额',
                                type: 'bar',
                                data: data.data.revenueList
                            }]
                        };

                        // 使用刚指定的配置项和数据显示图表。
                        myChart.setOption(option);
                    }else {
                        layer.alert("统计时间单位有误");
                    }
                },
                error:function () {
                    layer.alert("统计失败");
                }
            })
        }else {
            layer.alert("日统计长度不可以超过30天月统计长度不能超过365天，请重新选择时间范围");
        }
    }
}

//判断时间间隔是否大于指定天数
function completeDate (start_time, end_time, days) {

    var dateBegin = new Date(start_time);//将-转化为/，使用new Date
    var dateEnd = new Date(end_time);//将-转化为/，使用new Date

    var timeDiff = dateEnd.getTime() - dateBegin.getTime();//时间差的毫秒数
    var beginDayDiff = Math.floor(timeDiff / (24 * 3600 * 1000));//计算出相差天数

    if(beginDayDiff > days) {
        return false;
    }else {
        return true;
    }
}