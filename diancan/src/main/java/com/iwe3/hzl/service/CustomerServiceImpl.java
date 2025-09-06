package com.iwe3.hzl.service;

import com.iwe3.hzl.dao.CustomerDao;
import com.iwe3.hzl.pojo.Customer;
import com.iwe3.hzl.util.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

//接口规范实现
//标记当前类是业务层类
@Service
public class CustomerServiceImpl implements CustomerService {

    //注入对象
    @Autowired
    private CustomerDao customerDao;

    @Override
    public Result registerCustomer(Customer customer) {
        //构架一个Result对象
        Result res = new Result();
        //检查是否存在
        Customer cus = customerDao.findByOpenid(customer.getOpenid());
        if (cus == null) {
            //插入数据库
            customerDao.registerCustomer(customer);
            res.setCode(100);
            res.setMessage("注册成功");
        } else {
            res.setData(cus);
            res.setCode(200);
            res.setMessage("登陆成功");
        }
        //
        return res;
    }

    @Override
    public Result recharge(int money, String openid) {
        Result res = new Result();
        try {
            customerDao.recharge(money, openid);
            res.setCode(200);
            res.setMessage("充值成功");
        } catch (Exception e) {
            res.setCode(500);
            res.setMessage("充值失败");
        }

        return res;
    }

    @Override
    public Result getBalance(String openid) {
        Result res = new Result();
        Customer cus = customerDao.findByOpenid(openid);
        res.setData(cus);
        return res;
    }

    @Override
    public Result getUserInfo(String openid) {
        Result res = new Result();
        Customer cus = customerDao.findByOpenid(openid);
        res.setData(cus);
        return res;
    }

}
