layui.use(['layer'],function () {
    var layer = layui.layer;
});

layui.use('table', function(){
    var table = layui.table;

    //第一个实例
    table.render({
        elem: '#foodCategoryTable',
        url: '/food/allCategory', //数据接口
        parseData: function (res) {
            return {
                "code": 0,
                "msg": res.message,
                "count": res.data.length,
                "data": res.data
            }
        },
        cols: [[ //表头
            {field: 'cid', title: '类目id', width:160, sort: true, fixed: 'left'},
            {field: 'kindName', title: '类目名称', width:160},
            {field: "option", title: '操作', toolbar: '#optionCell'}
        ]]
    });

    //监听操作行
    table.on('tool(categoryTableFilter)', function(obj){
        var data = obj.data;
        if(obj.event === 'update'){
            updateCategory(data.cid, data.kindName);
        } else if(obj.event === 'del'){
            layer.confirm('真的删除该种类么', function(index){
                $.ajax({
                    type: 'DELETE',
                    url: '/food/delCategory/' + data.cid,
                    contentType:'application/json',
                    success:function (data) {
                        if(data.data) {
                            layer.alert("删除成功");
                            obj.del();
                        } else {
                            layer.alert("删除失败，请先删除该类目下的所有菜品！")
                        }
                    },
                    error:function () {
                        alert("删除失败");
                    }
                })
                layer.close(index);
            });
        }
    });
});

//新增菜品类目
function addNewCategory() {
    $("#categoryName").val('');
    layer.open({
        type: 1,
        title: "菜品类目",
        content: $('#newCategoryDiv'),
        area: ['400px', '250px'],
        btn: ["取消", "确认新增"],
        btnAlign: 'c',
        yes: function(index, layero){
            layer.close(index);
        },
        btn2: function(index, layero){
            var categoryName = $("#categoryName").val();
            if(categoryName != null && categoryName != '') {
                if(categoryName.match(/^[\u4e00-\u9fa5]{1,5}$/)) {
                    $.ajax({
                        type: 'GET',
                        url: '/food/addCategory/' + categoryName,
                        contentType:'application/json',
                        success:function (data) {
                            layer.alert(data.data);
                            setTimeout(function(){location.reload()}, 2000);
                        },
                        error:function () {
                            layer.alert("获取菜品所有类别失败");
                        }
                    })
                }else {
                    layer.alert("种类只能为中文，且长度只能为1到5");
                }
            }
            layer.close(index);
        }
    });
}

//修改当前菜品类目
function updateCategory(cid, kindName) {
    $("#categoryName").val(kindName);
    layer.open({
        type: 1,
        title: "菜品类目",
        content: $('#newCategoryDiv'),
        area:  ['400px', '250px'],
        btn: ["取消", "确认修改"],
        btnAlign: 'c',
        yes: function(index, layero){
            layer.close(index);
        },
        btn2: function(index, layero){
            var categoryName = $("#categoryName").val();
            if(categoryName == kindName) {
                layer.msg("类目名不变");
                layer.close(index);
            } else {
                if(categoryName != null && categoryName != '') {
                    var fd = new FormData();
                    fd.append("cid", cid);
                    fd.append("categoryName", categoryName);
                    if(categoryName.match(/^[\u4e00-\u9fa5]{1,5}$/)) {
                        $.ajax({
                            type: 'put',
                            data: fd,
                            url: '/food/updateCategory',
                            processData: false,//不处理发送的数据
                            contentType: false,//不设置请求头
                            success:function (data) {
                                layer.alert(data.data);
                                setTimeout(function(){location.reload()}, 2000);
                            },
                            error:function () {
                                layer.alert("修改菜品类目失败");
                            }
                        })
                    }else {
                        layer.alert("种类只能为中文，且长度只能为1到5");
                    }
                }
            }
        }
    });
}
