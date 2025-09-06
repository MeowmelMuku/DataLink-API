package com.iwe3.hzl.service;

import com.iwe3.hzl.dao.CustomerDao;
import com.iwe3.hzl.dao.ShopDao;
import com.iwe3.hzl.pojo.Customer;
import com.iwe3.hzl.pojo.Shop;
import com.iwe3.hzl.util.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service //标记当前类是业务层类
public class ShopServiceImpl implements ShopService {

    @Autowired
    private ShopDao shopDao;
    @Autowired
    private CustomerDao customerDao;

    @Override
    public Result getAllShop() {
        Result result = new Result();
        result.setData(shopDao.getAllShop());
        return result;
    }

    @Override
    public Result buy(int id, String openid) {
        Result result = new Result();
        Customer customer = customerDao.findByOpenid(openid);
        try {
            Shop shop = shopDao.getShopById(id);
            if(customer.getPoints()>=shop.getPrices()) {
                if (shop.getStock() > 0) {
                    shopDao.updateStock(id);
                    customerDao.UpdateMoney(shop.getPrices(), openid);
                    customerDao.UpdatePoint(-shop.getPrices(), openid);
                    result.setCode(200);
                    result.setMessage("购买成功");
                } else {
                    result.setCode(500);
                    result.setMessage("库存不足");
                }
            } else {
                result.setCode(500);
                result.setMessage("积分不足");
            }
        } catch (Exception e) {
            result.setCode(500);
        }
        return result;
    }
}
