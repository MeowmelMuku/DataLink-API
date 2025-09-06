package com.iwe3.hzl.service;

import com.iwe3.hzl.pojo.Customer;
import com.iwe3.hzl.util.Result;

public interface CustomerService {
    Result registerCustomer(Customer customer);

    Result recharge(int money, String openid);

    Result getBalance(String openid);

    Result getUserInfo(String openid);
}
