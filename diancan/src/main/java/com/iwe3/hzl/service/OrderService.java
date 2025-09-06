package com.iwe3.hzl.service;

import com.iwe3.hzl.api.OrderVo;
import com.iwe3.hzl.util.Result;

public interface OrderService {
    //查询不同状态下的订单
    Result getOrderByStatus(String openid, int status);

    Result cancelOrder(String oid);

    Result createOrder(int couid, OrderVo orderVo);

    Result payOrder(String openid, double money, String oid);
}
