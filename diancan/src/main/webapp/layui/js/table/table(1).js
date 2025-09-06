layui.use(['layer'],function () {
    var layer = layui.layer;
});

layui.use('table', function(){
    var table = layui.table;

    //第一个实例
    table.render({
        elem: '#tablesTable',
        url: '/tables/getTables', //数据接口
        parseData: function (res) {
            return {
                "code": 0,
                "msg": res.message,
                "count": res.data.tableSum,
                "data": res.data.tableList
            }
        },
        cols: [[ //表头
            {field: 'tableId', title: '餐桌编号', width:160, sort: true, fixed: 'left'},
            {field: 'useNumber', title: '使用次数', width:160},
            {field: "option", title: '操作', toolbar: '#optionCell'}
        ]],
        page: true,
        limit: 8,
        limits: [5,10,15]
    });

    //监听操作行
    table.on('tool(tablesTableFilter)', function(obj){
        var data = obj.data;
        if(obj.event === 'del'){
            layer.confirm('真的删除该餐桌么', function(index){
                $.ajax({
                    type: 'DELETE',
                    url: '/tables/delTable/' + data.tableId,
                    contentType:'application/json',
                    success:function (data) {
                        if(data.data) {
                            layer.alert("删除成功");
                            obj.del();
                        } else {
                            layer.alert("此餐桌还有未完成的订单，请先对此订单进行处理")
                        }
                    },
                    error:function () {
                        alert("删除失败");
                    }
                })
                layer.close(index);
            });
        } else if(obj.event === 'update') {
            updateTableId(data.tableId)
        }
    });
});

//新增餐桌
function addNewTable() {
    layer.confirm('确认新增餐桌么', function(index){
        $.ajax({
            type: 'post',
            url: '/tables/addNewTable',
            contentType:'application/json',
            success:function (data) {
                if(data.data) {
                    layer.alert("新增餐桌成功");
                    setTimeout(function(){location.reload();}, 2000);
                } else {
                    layer.alert("增加餐桌失败")
                }
            },
            error:function () {
                alert("新增失败");
            }
        })
        layer.close(index);
    });
}

//修改餐桌编号
function updateTableId(oldTableId) {
    $("#tableIdInput").val(oldTableId);
    layer.open({
        type: 1,
        title: "修改餐桌编号",
        content: $('#newTableIdDiv'),
        area:  ['400px', '250px'],
        btn: ["取消", "确认修改"],
        btnAlign: 'c',
        yes: function(index, layero){
            layer.close(index);
        },
        btn2: function(index, layero){
            var newTableId = $("#tableIdInput").val();
            if(newTableId == oldTableId) {
                layer.msg("餐桌编号不变");
                layer.close(index);
            } else {
                if(newTableId != null && newTableId != '') {
                    var fd = new FormData();
                    fd.append("oldTableId", oldTableId);
                    fd.append("newTableId", newTableId);
                    if(newTableId.match(/^\d{1,4}$/)) {
                        $.ajax({
                            type: 'put',
                            data: fd,
                            url: '/tables/updateTableId',
                            processData: false,//不处理发送的数据
                            contentType: false,//不设置请求头
                            success:function (data) {
                                if(data.data) {
                                    layer.alert("更新成功");
                                    setTimeout(function(){location.reload()}, 2000);
                                } else {
                                    layer.alert("更新失败，此餐桌编号已存在！");
                                }
                            },
                            error:function () {
                                layer.alert("修改餐桌编号失败");
                            }
                        })
                    }else {
                        layer.alert("餐桌编号只能为数字且只能是1到4位数");
                    }
                }
            }
        }
    });
}