layui.use('element', function(){
    var element = layui.element;
});

layui.use('table', function(){
    var table = layui.table;

    //待上餐订单表格
    table.render({
        elem: '#orderOneTable',
        url: '/order/getOrders/1', //数据接口
        parseData: function (res) {
            return {
                "code": 0,
                "msg": res.message,
                "count": res.data.ordersSum,
                "data": res.data.orderList
            }
        },
        cols: [[ //表头
            {field: 'oid', title: '订单编号', width:120, sort: true, fixed: 'left'},
            {field: 'tableId', title: '餐桌编号', width:120},
            {field: 'createTime', title: '创建时间', width: 200},
            {field: 'totalPrice', title: '订单总价', width: 120},
            {field: 'nickname', title: '用户名称', width: 150},
            {field: 'eatNumber', title: '用餐人数', width: 120},
            {field: 'remark', title: '备注', width: 200},
            {field: "option", title: '操作', toolbar: '#optionCellOne'}
        ]],
        page: true,
        limit: 8,
        limits: [5,10,15]
    });

    //已取消订单表格
    table.render({
        elem: '#orderTwoTable',
        url: '/order/getOrders/2', //数据接口
        parseData: function (res) {
            return {
                "code": 0,
                "msg": res.message,
                "count": res.data.ordersSum,
                "data": res.data.orderList
            }
        },
        cols: [[ //表头
            {field: 'oid', title: '订单编号', width:120, sort: true, fixed: 'left'},
            {field: 'tableId', title: '餐桌编号', width:120},
            {field: 'createTime', title: '创建时间', width: 200},
            {field: 'totalPrice', title: '订单总价', width: 120},
            {field: 'nickname', title: '用户名称', width: 150},
            {field: 'eatNumber', title: '用餐人数', width: 120},
            {field: 'remark', title: '备注', width: 200},
            {field: "option", title: '操作', toolbar: '#optionCell'}
        ]],
        page: true,
        limit: 8,
        limits: [5,10,15]
    });

    //已完成订单表格
    table.render({
        elem: '#orderThreeTable',
        url: '/order/getOrders/3', //数据接口
        parseData: function (res) {
            return {
                "code": 0,
                "msg": res.message,
                "count": res.data.ordersSum,
                "data": res.data.orderList
            }
        },
        cols: [[ //表头
            {field: 'oid', title: '订单编号', width:120, sort: true, fixed: 'left'},
            {field: 'tableId', title: '餐桌编号', width:120},
            {field: 'createTime', title: '创建时间', width: 200},
            {field: 'totalPrice', title: '订单总价', width: 120},
            {field: 'nickname', title: '用户名称', width: 150},
            {field: 'eatNumber', title: '用餐人数', width: 120},
            {field: 'remark', title: '备注', width: 200},
            {field: "option", title: '操作', toolbar: '#optionCell'}
        ]],
        page: true,
        limit: 8,
        limits: [5,10,15]
    });

    //已评价订单表格
    table.render({
        elem: '#orderFourTable',
        url: '/order/getOrders/4', //数据接口
        parseData: function (res) {
            return {
                "code": 0,
                "msg": res.message,
                "count": res.data.ordersSum,
                "data": res.data.orderList
            }
        },
        cols: [[ //表头
            {field: 'oid', title: '订单编号', width:120, sort: true, fixed: 'left'},
            {field: 'tableId', title: '餐桌编号', width:120},
            {field: 'createTime', title: '创建时间', width: 200},
            {field: 'totalPrice', title: '订单总价', width: 120},
            {field: 'nickname', title: '用户名称', width: 150},
            {field: 'eatNumber', title: '用餐人数', width: 120},
            {field: 'remark', title: '备注', width: 200},
            {field: "option", title: '操作', toolbar: '#optionCellFour'}
        ]],
        page: true,
        limit: 8,
        limits: [5,10,15]
    });

    //监听待上餐订单表格操作行
    table.on('tool(orderOneFilter)', function(obj){
        var data = obj.data;
        if(obj.event === 'detail'){
            orderDetail(data.oid);
        } else if(obj.event === 'del'){
            var fd = new FormData();
            fd.append("orderId", data.oid);
            fd.append("status", 2);
            fd.append("tableId", data.tableId)
            layer.confirm('真的取消该订单吗', function(index){
                $.ajax({
                    type: 'put',
                    url: '/order/updateOrderStatus',
                    data: fd,
                    processData: false,//不处理发送的数据
                    contentType: false,//不设置请求头
                    success:function (data) {
                        if(data.data) {
                            layer.alert("取消订单成功");
                            setTimeout(function(){location.reload()}, 2000);
                        } else {
                            layer.alert("不存在此餐桌，请确认餐桌号！");
                        }
                    },
                    error:function () {
                        alert("取消订单失败");
                    }
                })
                layer.close(index);
            });
        } else if(obj.event === 'finish'){
            var fd = new FormData();
            fd.append("orderId", data.oid);
            fd.append("status", 3);
            fd.append("tableId", data.tableId);
            $.ajax({
                type: 'put',
                url: '/order/updateOrderStatus',
                data: fd,
                processData: false,//不处理发送的数据
                contentType: false,//不设置请求头
                success:function (data) {
                    if(data.data) {
                        layer.alert("该订单完成");
                        setTimeout(function(){location.reload()}, 2000);
                    } else {
                        layer.alert("不存在此餐桌，请确认餐桌号！");
                    }
                },
                error:function () {
                    alert("完成订单失败");
                }
            })
        }
    });

    //监听已完成和已取消订单表格操作行
    table.on('tool(orderFilter)', function(obj){
        var data = obj.data;
        if(obj.event === 'detail'){
            orderDetail(data.oid);
        }
    });

    //监听已评价订单表格操作行
    table.on('tool(orderFourFilter)', function(obj){
        var data = obj.data;
        if(obj.event === 'detail'){
            orderDetail(data.oid);
        } else if(obj.event === 'comment') {
            $.ajax({
                type: 'GET',
                url: '/comment/getComment/' + data.oid,
                contentType:'application/json',
                success:function (data) {
                    if(data.data) {
                        layer.open({
                            title: '订单评价',
                            content: data.data.comment
                        });
                    } else {
                        layer.alert("订单评价为空");
                    }
                },
                error:function () {
                    layer.alert("查看订单评价失败");
                }
            })
        }
    });
});

function orderDetail(orderId) {
    $("#orderDetailTable").empty();
    layui.use('table', function () {
        var table = layui.table;

        table.render({
            elem: '#orderDetailTable',
            url: '/order/getOrderDetail/' + orderId,
            parseData: function (res) {
                return {
                    "code": 0,
                    "msg": res.message,
                    "count": res.data.detailSum,
                    "data": res.data.detailList
                }
            },
            cols: [[ //表头
                {field: 'foodName', title: '菜品名', width:150, sort: true, fixed: 'left'},
                {field: 'foodQuantity', title: '菜品数量', width:120},
                {field: 'price', title: '菜品单价', width: 120},
            ]],
            page: true,
            limit: 10,
            limits: [5,10,15]
        })
    });
    layer.open({
        type: 1,
        title: "订单详情",
        content: $('#orderDetailDiv'),
        area: ["395px","500px"],
        btn: ["关闭"],
        btnAlign: 'c',
        yes: function(index, layero){
            layer.close(index);
        },
    });
}