layui.use('table', function(){
    var table = layui.table;

    //菜品表格
    table.render({
        elem: '#foodsTable',
        url: '/food/getFoods',
        parseData: function (res) {
            return {
                "code": 0,
                "msg": res.message,
                "count": res.data.foodsSum,
                "data": res.data.foodList
            }
        },
        cols: [[ //表头
            {field: 'fid', title: '菜品编号', width:120, sort: true, fixed: 'left'},
            {field: 'fname', title: '菜品名', width:160},
            {field: 'fkind', title: '菜品种类', width:120},
            {field: 'foodIcon', title: '图片展示', width:150,
                templet: '<div><img src="{{d.imgPath}}" style="width: 50px; height: 50px"></div>'
            },
            {field: 'intro', title: '菜品介绍', width:200},
            {field: 'storage', title: '存储量', width:120},
            {field: 'price', title: '单价', width: 120},
            {field: "option", title: '操作', toolbar: '#optionCell'}
        ]],
        page: true,
        limit: 5,
        limits: [5,10,15]
    });

    //监听菜品操作行
    table.on('tool(foodsFilter)', function(obj){
        var data = obj.data;
        if(obj.event === 'update'){
            location.href = "/food/updateFood.html?fid=" + data.fid;
        } else if(obj.event === 'del'){
            layer.confirm('真的删除该菜品么', function(index){
                $.ajax({
                    type: 'DELETE',
                    url: '/food/delFood/' + data.fname,
                    contentType:'application/json',
                    success:function (data) {
                        if(data.data) {
                            layer.alert("删除成功");
                            obj.del();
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

$(function () {
    window.onload = getAllCategory();
});

//获取所有的菜品种类
function getAllCategory() {
    $.ajax({
        type: 'GET',
        url: '/food/allCategory',
        contentType:'application/json',
        success:function (data) {
            category = data.data;
            for(var i in category){
                var opt=$('<option value='+category[i].cid+'>'+category[i].kindName+'</option>');
                $('#fKindSelect').append(opt);
            }
            console.log(category);
        },
        error:function () {
            layer.alert("获取菜品所有类别失败");
        }
    })
}

//搜索菜品
function searchFoods() {
    $("#foodsTable").empty();
    var foodKind = $('#fKindSelect option:selected').text();
    var foodName = $('#searchInput').val();
    layui.use('table', function () {
        var table = layui.table;

        //菜品表格
        table.render({
            elem: '#foodsTable',
            url: '/food/getSearchFood',
            parseData: function (res) {
                return {
                    "code": 0,
                    "msg": res.message,
                    "count": res.data.foodsSum,
                    "data": res.data.foodList
                }
            },
            cols: [[ //表头
                {field: 'fid', title: '菜品编号', width:120, sort: true, fixed: 'left'},
                {field: 'fname', title: '菜品名', width:160},
                {field: 'fkind', title: '菜品种类', width:120},
                {field: 'foodIcon', title: '图片展示', width:150,
                    templet: '<div><img src="{{d.imgPath}}" style="width: 50px; height: 50px"></div>'
                },
                {field: 'intro', title: '菜品介绍', width:200},
                {field: 'storage', title: '存储量', width:120},
                {field: 'price', title: '单价', width: 120},
                {field: "option", title: '操作', toolbar: '#optionCell'}
            ]],
            page: true,
            limit: 5,
            limits: [5,10,15],
            where: {foodKind: foodKind, foodName: foodName}
        });

        //监听菜品操作行
        table.on('tool(foodsFilter)', function(obj){
            var data = obj.data;
            if(obj.event === 'update'){
                location.href = "/food/updateFood.html?fid=" + data.fid;
            } else if(obj.event === 'del'){
                layer.confirm('真的删除该菜品么', function(index){
                    $.ajax({
                        type: 'DELETE',
                        url: '/food/delFood/' + data.fname,
                        contentType:'application/json',
                        success:function (data) {
                            if(data.data) {
                                layer.alert("删除成功");
                                obj.del();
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
}


