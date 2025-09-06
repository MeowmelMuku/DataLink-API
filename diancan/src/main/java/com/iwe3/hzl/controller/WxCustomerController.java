package com.iwe3.hzl.controller;

import com.iwe3.hzl.pojo.Customer;
import com.iwe3.hzl.service.CustomerService;
import com.iwe3.hzl.util.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
@RequestMapping("/wx")//标记一级请求地址为微信
public class WxCustomerController {

    @Autowired
    CustomerService customerService;

    @RequestMapping("/registerCustomer")//标记一级请求地址为微信
    @ResponseBody //返回JSON格式
    public Result registerCustomer(Customer customer) {
        return customerService.registerCustomer(customer);
    }

    @RequestMapping("/recharge")//标记一级请求地址为微信
    @ResponseBody
    public Result recharge(int money, String openid) {
        System.out.println(money);
        return customerService.recharge(money, openid);
    }

    //更新余额
    @RequestMapping("/getBalance")
    @ResponseBody
    public Result getBalance(String openid) {
        return customerService.getBalance(openid);
    }

    @RequestMapping("/getUserInfo")
    @ResponseBody
    public Result getUserInfo(String openid) {
        return customerService.getUserInfo(openid);
    }
}
