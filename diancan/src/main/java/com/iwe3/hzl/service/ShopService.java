package com.iwe3.hzl.service;

import com.iwe3.hzl.util.Result;

public interface ShopService {
    Result getAllShop();

    Result buy(int id, String openid);
}
