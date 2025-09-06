package com.iwe3.hzl.controller;

import com.iwe3.hzl.service.ShopService;
import com.iwe3.hzl.util.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
@RequestMapping("/wx")
public class WxShopController {
    @Autowired
    private ShopService shopService;

    @RequestMapping("/getAllShop")
    @ResponseBody
    public Result getAllShop() {
        return shopService.getAllShop();
    }

    @RequestMapping("/buy")
    @ResponseBody
    public Result buy(int id, String openid) {
        return shopService.buy(id, openid);
    }

}
