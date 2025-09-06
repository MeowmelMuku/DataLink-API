layui.use('table', function(){
    var table = layui.table;

    //用户评论表格
    table.render({
        elem: '#commentTable',
        url: '/comment/getAllComment', //数据接口
        parseData: function (res) {
            return {
                "code": 0,
                "msg": res.message,
                "count": res.data.commentSum,
                "data": res.data.commentList
            }
        },
        cols: [[ //表头
            {field: 'customerIcon', title: '用户头像', width:120,
                templet: '<div><img src="{{d.avatarUrl}}" class="layui-nav-img"></div>'
            },
            {field: 'nickname', title: '用户名', width:160},
            {field: 'phoneNumber', title: '用户手机号', width:160},
            {field: 'comment', title: '订单评论', width: 400},
            {field: 'orderId', title: '订单编号', width: 120},
            {field: "option", title: '操作', toolbar: '#optionCell'}
        ]],
        page: true,
        limit: 10,
        limits: [5,10,15]
    });

    //监听操作行
    table.on('tool(commentTableFilter)', function(obj){
        var data = obj.data;
        if(obj.event === 'detail'){
            orderDetail(data.orderId);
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