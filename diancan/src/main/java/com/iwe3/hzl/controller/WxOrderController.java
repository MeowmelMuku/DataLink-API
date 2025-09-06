package com.iwe3.hzl.controller;

import com.iwe3.hzl.api.OrderVo;
import com.iwe3.hzl.service.OrderService;
import com.iwe3.hzl.util.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
@RequestMapping("/wx")
public class WxOrderController {

    @Autowired
    private OrderService orderService;

    @RequestMapping("/getOrderByStatus")
    @ResponseBody
    public Result getOrderByStatus(String openid, int status) {
        return orderService.getOrderByStatus(openid, status);
    }

    //取消订单
    @RequestMapping("/cancelOrder")
    @ResponseBody
    public Result cancelOrder(String oid) {
        return orderService.cancelOrder(oid);
    }

    @RequestMapping("/createOrder")
    @ResponseBody
    public Result createOrder(int couid, OrderVo orderVo) {
        System.out.println(orderVo);
        return orderService.createOrder(couid, orderVo);
    }

    @RequestMapping("/payOrder")
    @ResponseBody
    public Result payOrder(String openid, double money, String oid) {
        return orderService.payOrder(openid, money, oid);
    }
}
